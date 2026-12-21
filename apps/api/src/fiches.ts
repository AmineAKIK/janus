import { execFileSync } from 'node:child_process'
import { readdir, readFile } from 'node:fs/promises'
import { join, relative } from 'node:path'
import { Script } from 'node:vm'
import { Catalogue, validerAlignement, validerManifeste } from '@janus/contrats'
import type { Alignement, Manifeste, TypeEtape } from '@janus/contrats'
import {
  BLOCS_FIXES,
  blocsFixes,
  contenuDuBloc,
  enTeteDuPont,
  pontEmbarque,
  remplacerLeContenuDuBloc,
} from './assemblage.ts'
import type { BlocFixe, EnTetePont } from './assemblage.ts'
import { extraireManifeste } from './domaines/catalogue/composition.ts'
import { CHEMIN_REGLES, lireLesRegles, nomDeLaGrille, verifierGrille } from './grille.ts'
import type { RegleDeLaMethode } from './grille.ts'

/** Le dossier des fiches d'une formation, à côté de son catalogue : `contenu/<formation>/fiches/`. */
export const DOSSIER_FICHES = 'fiches'

/**
 * Le poids maximal d'une fiche, images et sons en `data:` compris (décision du 14 octobre 2026) :
 * au-delà, une fiche se charge mal sur un téléphone et se réduit après coup, au prix du contenu.
 */
export const TAILLE_MAX_FICHE = 5_000_000

export interface FicheDuDepot {
  /** Le chemin lisible : `dwwm/fiches/B01.html`. */
  readonly nom: string
  readonly chemin: string
  readonly html: string
}

/** Les fiches d'une formation, triées par nom, ou rien si le dossier n'existe pas. */
export async function lireLesFiches(
  dossierContenu: string,
  formation: string,
): Promise<readonly FicheDuDepot[]> {
  const dossier = join(dossierContenu, formation, DOSSIER_FICHES)
  let noms: string[]
  try {
    noms = (await readdir(dossier)).filter((nom) => nom.endsWith('.html')).sort()
  } catch (cause) {
    if ((cause as NodeJS.ErrnoException).code === 'ENOENT') return []
    throw cause
  }
  return Promise.all(
    noms.map(async (nom) => {
      const chemin = join(dossier, nom)
      return {
        nom: relative(dossierContenu, chemin),
        chemin,
        html: await readFile(chemin, 'utf8'),
      }
    }),
  )
}

/** Les codes de blocs que déclare un catalogue, toutes parties confondues. */
function codesDuCatalogue(json: unknown): ReadonlySet<string> {
  const catalogue = Catalogue.parse(json)
  return new Set(
    catalogue.modules.flatMap((leModule) =>
      leModule.importe ? leModule.parties.flatMap(({ blocs }) => blocs) : [],
    ),
  )
}

/** Les étapes dont le contenu vient d'un `<template data-etape="…">` de la page (gabarit : `afficherLibre`). */
const ETAPES_A_TEMPLATE: ReadonlySet<TypeEtape> = new Set<TypeEtape>([
  'perception',
  'pretest',
  'explication',
  'ensemble',
  'atelier',
  'aisance',
])

/** Le HTML sans ses scripts ni ses commentaires : ce que la page affiche, où les templates se cherchent. */
function sansScriptsNiCommentaires(html: string): string {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<!--[\s\S]*?-->/g, '')
}

/** Le HTML sans la bibliothèque du pont (`<script id="pont">`), qui appartient à l'appli, ni ses commentaires. */
function sansPontNiCommentaires(html: string): string {
  return html
    .replace(/<script\s+id=["']pont["'][^>]*>[\s\S]*?<\/script>/i, '')
    .replace(/<!--[\s\S]*?-->/g, '')
}

/** Les `<template data-etape="…">` et `<template data-item="…">` que la page affiche. */
function templatesDeLaPage(html: string): {
  etapes: ReadonlySet<string>
  items: ReadonlySet<string>
} {
  const etapes = new Set<string>()
  const items = new Set<string>()
  for (const [, attributs] of sansScriptsNiCommentaires(html).matchAll(/<template\b([^>]*)>/gi)) {
    const etape = /\bdata-etape\s*=\s*["']([^"']*)["']/i.exec(attributs ?? '')?.[1]
    const item = /\bdata-item\s*=\s*["']([^"']*)["']/i.exec(attributs ?? '')?.[1]
    if (etape !== undefined) etapes.add(etape)
    if (item !== undefined) items.add(item)
  }
  return { etapes, items }
}

/**
 * Une étape à lire sans son template s'afficherait « Rien à lire dans cette étape », un item de
 * pratique sans son énoncé n'aurait pas de consigne : la page le tait, la vérification le dit.
 */
function verifierTemplates(
  manifeste: Manifeste,
  html: string,
  signaler: (message: string) => void,
): void {
  const { etapes, items } = templatesDeLaPage(html)
  for (const etape of manifeste.etapes) {
    if (ETAPES_A_TEMPLATE.has(etape.type) && !etapes.has(etape.id)) {
      signaler(
        `l’étape ${etape.id} (${etape.type}) n’a pas de <template data-etape="${etape.id}"> : la page afficherait « Rien à lire dans cette étape ».`,
      )
    }
  }
  for (const exercice of manifeste.pratique) {
    for (const item of exercice.items) {
      if (!items.has(item.id)) {
        signaler(
          `l’item ${item.id} n’a pas de <template data-item="${item.id}"> : l’apprenant n’aurait pas d’énoncé.`,
        )
      }
    }
  }
}

/**
 * Faire hors de la page (Amine, 13 et 29 octobre 2026) : ce que la page ne voit pas (une manipulation
 * sur sa machine, dans un autre logiciel) ne sort pas de l'objectif, il se fait dans l'atelier. Son
 * template guide le geste, et son constat liste d'avance ce que l'apprenant coche. B03 avait retiré ses
 * travaux pratiques parce que l'atelier du gabarit n'affichait rien et ne demandait aucun critère.
 */
function verifierAtelier(manifeste: Manifeste, signaler: (message: string) => void): void {
  const etapes = manifeste.etapes.filter(({ type }) => type === 'atelier')
  if (etapes.length > 1) {
    signaler('la fiche a plusieurs étapes atelier : une seule porte le constat du manifeste.')
  }
  if (etapes.length > 0 && manifeste.atelier === undefined) {
    signaler(
      'l’étape atelier n’a pas de constat : ajoute au manifeste `atelier` avec ses `criteres`, ce que l’apprenant coche.',
    )
  }
  if (etapes.length === 0 && manifeste.atelier !== undefined) {
    signaler('le manifeste déclare un atelier, mais aucune étape de type atelier ne le montre.')
  }
  if (manifeste.atelier !== undefined && manifeste.atelier.criteres === undefined) {
    signaler(
      'l’atelier n’a pas de `criteres` : chaque geste fait hors de la page se constate sur un critère fixé d’avance.',
    )
  }
}

const ETATS_D_ESSAI: ReadonlySet<string> = new Set(['juste', 'faux', 'passe', 'absent'])

/**
 * Une explication qui part des essais (règle C03) renvoie à un essai de la fiche : `data-si-essai`
 * (« c2:faux|passe ») et `data-essai-rappel` (« c2 »). Un renvoi à un essai absent, ou à un état
 * que la page ne connaît pas, cacherait le paragraphe pour toujours : la vérification le dit.
 */
function verifierRenvoisAuxEssais(html: string, signaler: (message: string) => void): void {
  const page = sansScriptsNiCommentaires(html)
  const essais = new Set<string>()
  for (const [, attributs] of page.matchAll(
    /<[a-z][\w-]*\b([^>]*\bdata-essai\b(?![-=])[^>]*)>/gi,
  )) {
    const id = /\bdata-id\s*=\s*["']([^"']*)["']/i.exec(attributs ?? '')?.[1]
    if (id !== undefined) essais.add(id)
  }
  for (const [, nom = '', valeur = ''] of page.matchAll(
    /\b(data-si-essai|data-essai-rappel)\s*=\s*["']([^"']*)["']/gi,
  )) {
    const [cle = '', etats] = nom === 'data-si-essai' ? valeur.split(':') : [valeur]
    if (!essais.has(cle)) {
      signaler(`${nom}="${valeur}" renvoie à l’essai ${cle}, qui n’est pas dans la fiche.`)
      continue
    }
    if (etats === undefined) {
      if (nom === 'data-si-essai')
        signaler(`${nom}="${valeur}" : l’état manque (juste, faux, passe ou absent après « : »).`)
      continue
    }
    for (const inconnu of etats.split('|').filter((e) => !ETATS_D_ESSAI.has(e)))
      signaler(
        `${nom}="${valeur}" : l’état « ${inconnu} » n’existe pas (juste, faux, passe ou absent).`,
      )
  }
}

/** Le texte de chaque `<template data-item="…">`, hors scripts et commentaires, par identifiant. */
function templatesDesItems(html: string): ReadonlyMap<string, string> {
  const items = new Map<string, string>()
  for (const [, id, corps] of sansScriptsNiCommentaires(html).matchAll(
    /<template\b[^>]*\bdata-item\s*=\s*["']([^"']*)["'][^>]*>([\s\S]*?)<\/template\s*>/gi,
  )) {
    if (id !== undefined) items.set(id, corps ?? '')
  }
  return items
}

/**
 * L'échelle d'un choix (règle F03) : après la première réponse fausse, une question qui oriente (le
 * retour de l'option), puis un indice et l'étape détaillée, que le gabarit ouvre l'un après l'autre
 * (`enchaine`), puis la solution. Chaque choix du cours et de la pratique écrit donc ses deux crans,
 * `data-aide1` et `data-aide2` ; la tentative de l'étape 3 (`data-essai`) n'aide pas, elle note.
 */
function verifierCoupsDePouce(html: string, signaler: (message: string) => void): void {
  for (const [, attributs, corps] of sansScriptsNiCommentaires(html).matchAll(
    /<template\b([^>]*)>([\s\S]*?)<\/template\s*>/gi,
  )) {
    const etape = /\bdata-etape\s*=\s*["']([^"']*)["']/i.exec(attributs ?? '')?.[1]
    const item = /\bdata-item\s*=\s*["']([^"']*)["']/i.exec(attributs ?? '')?.[1]
    const variante = /\bdata-variante\s*=\s*["']([^"']*)["']/i.exec(attributs ?? '')?.[1]
    const ou =
      etape !== undefined
        ? `l’étape ${etape}`
        : item !== undefined
          ? `l’item ${item}`
          : variante !== undefined
            ? `la variante de ${variante}`
            : undefined
    if (ou === undefined) continue
    for (const [balise] of (corps ?? '').matchAll(
      /<[a-z][^>]*\bdata-widget\s*=\s*["']choix["'][^>]*>/gi,
    )) {
      if (/\bdata-essai\b/i.test(balise)) continue
      const manquent = ['data-aide1', 'data-aide2'].filter(
        (nom) => !new RegExp(`\\b${nom}\\s*=\\s*["'][^"']`, 'i').test(balise),
      )
      if (manquent.length === 0) continue
      const nom = /\bdata-id\s*=\s*["']([^"']*)["']/i.exec(balise)?.[1]
      signaler(
        `${ou} a un choix${nom === undefined ? '' : ` (${nom})`} sans ses coups de pouce (${manquent.join(', ')} ${manquent.length > 1 ? 'manquent' : 'manque'}) : après une réponse fausse, l’indice puis l’étape détaillée viennent avant la solution (règle F03).`,
      )
    }
  }
}

/**
 * Un retour ou un coup de pouce ne redonne pas la réponse (ticket #315 : B01 hx16, i1, i2, B03 r41) :
 * le retour d'une option fausse ou un indice (`data-aide1`, `data-aide2`) qui recopie une suite de mots
 * de la bonne option, de la réponse attendue (`data-reponse`, `data-accepte`) ou de la solution
 * (`data-solution`) la désigne au lieu d'orienter (règle F03 : une question qui oriente, un indice sur
 * la notion). Un encadré « Pour lire » qui recopie la bonne option, la solution ou l'attendu de
 * l'explication de son item donne la règle que l'exercice vérifie (B03 : « Le vendeur », Enzo, Jade).
 * L'étape détaillée (`data-aide3`) et ce que l'outil montre après la réponse (`data-explication`,
 * `data-succes`) restent libres : ils viennent quand la solution est due ou acquise. Les textes se
 * comparent par suites de MOTS_REDONNES mots, après `pourComparer`.
 */
const MOTS_REDONNES = 5

/** Les suites de MOTS_REDONNES mots d'un texte, en minuscules ; « d'écrire » est un mot. */
function suitesDeMots(texte: string): ReadonlySet<string> {
  const mots =
    pourComparer(texte.replace(/<[^>]+>/g, ' ')).match(/[\p{L}\p{N}]+(?:'[\p{L}\p{N}]+)*/gu) ?? []
  const suites = new Set<string>()
  for (let debut = 0; debut + MOTS_REDONNES <= mots.length; debut += 1) {
    suites.add(mots.slice(debut, debut + MOTS_REDONNES).join(' '))
  }
  return suites
}

/** La première suite de MOTS_REDONNES mots que les deux textes partagent, s'il y en a une. */
function suiteCommune(texte: string, cible: string): string | undefined {
  const suites = suitesDeMots(cible)
  for (const suite of suitesDeMots(texte)) if (suites.has(suite)) return suite
  return undefined
}

/** La valeur d'un attribut d'une balise ouvrante, telle qu'elle est écrite. */
function attributDe(balise: string, nom: string): string | undefined {
  return new RegExp(`\\b${nom}\\s*=\\s*"([^"]*)"`, 'i').exec(balise)?.[1]
}

/** Un outil de la page : sa balise ouvrante, son texte (jusqu'à l'outil suivant) et de quoi le nommer. */
type Outil = { readonly balise: string; readonly corps: string; readonly nom: string }

/** Les outils (`data-widget`) d'un morceau de page, dans l'ordre. */
function outilsDe(html: string): readonly Outil[] {
  const debuts = Array.from(
    html.matchAll(/<[a-z][^>]*\bdata-widget\s*=\s*["'][^"']*["'][^>]*>/gi),
    (trouve) => ({ index: trouve.index, balise: trouve[0] }),
  )
  return debuts.map(({ index, balise }, rang) => {
    const corps = html.slice(index + balise.length, debuts[rang + 1]?.index ?? html.length)
    const identifiant = attributDe(balise, 'data-id')
    const question = /<p\b[^>]*\bclass\s*=\s*["']q["'][^>]*>([\s\S]*?)<\/p>/i.exec(corps)?.[1]
    const nom =
      identifiant !== undefined
        ? `le choix ${identifiant}`
        : question !== undefined
          ? `l’exercice « ${pourComparer(question.replace(/<[^>]+>/g, ' '))
              .split(' ')
              .slice(0, 6)
              .join(' ')}… »`
          : `l’outil ${attributDe(balise, 'data-widget') ?? ''}`
    return { balise, corps, nom }
  })
}

/** Les options d'un choix : `data-option`, le texte affiché, le retour de l'option fausse. */
function optionsDe(outil: Outil): readonly { cle: string; texte: string; retour?: string }[] {
  return Array.from(
    outil.corps.matchAll(/<li\b([^>]*)>([\s\S]*?)<\/li>/gi),
    ([, attributs = '', texte = '']) => {
      const retour = attributDe(attributs, 'data-retour')
      return {
        cle: attributDe(attributs, 'data-option') ?? '',
        texte,
        ...(retour === undefined ? {} : { retour }),
      }
    },
  ).filter(({ cle }) => cle !== '')
}

/** Ce qu'un outil attend : la bonne option d'un choix, la réponse ou la solution écrite en attribut. */
function reponsesDe(outil: Outil): readonly { quoi: string; texte: string }[] {
  const reponses: { quoi: string; texte: string }[] = []
  const attendue = attributDe(outil.balise, 'data-reponse')
  if (attendue !== undefined) {
    const option = optionsDe(outil).find(({ cle }) => cle === attendue)
    if (option !== undefined) reponses.push({ quoi: 'la bonne option', texte: option.texte })
    else reponses.push({ quoi: 'la réponse attendue', texte: attendue })
  }
  const acceptees = attributDe(outil.balise, 'data-accepte')
  if (acceptees !== undefined) reponses.push({ quoi: 'la réponse attendue', texte: acceptees })
  const solution = attributDe(outil.balise, 'data-solution')
  if (solution !== undefined) reponses.push({ quoi: 'la solution', texte: solution })
  return reponses
}

function verifierCeQuiRedonneLaReponse(
  manifeste: Manifeste,
  html: string,
  signaler: (message: string) => void,
): void {
  const attendusDesItems = new Map<string, string[]>()
  for (const { item, attendu } of manifeste.explication) {
    attendusDesItems.set(item, [...(attendusDesItems.get(item) ?? []), attendu])
  }
  for (const [, attributs, corps] of sansScriptsNiCommentaires(html).matchAll(
    /<template\b([^>]*)>([\s\S]*?)<\/template\s*>/gi,
  )) {
    const etape = /\bdata-etape\s*=\s*["']([^"']*)["']/i.exec(attributs ?? '')?.[1]
    const item = /\bdata-item\s*=\s*["']([^"']*)["']/i.exec(attributs ?? '')?.[1]
    const variante = /\bdata-variante\s*=\s*["']([^"']*)["']/i.exec(attributs ?? '')?.[1]
    const ou =
      etape !== undefined
        ? `l’étape ${etape}`
        : item !== undefined
          ? `l’item ${item}`
          : variante !== undefined
            ? `la variante de ${variante}`
            : undefined
    if (ou === undefined) continue
    // Un écran à la fois (`data-ecran`), quand l'étape en a plusieurs : un « Pour lire » ne regarde
    // que les exercices de son écran.
    const ecrans = (corps ?? '').split(/(?=<div\b[^>]*\bdata-ecran\s*=)/i)
    for (const ecran of ecrans) {
      const outils = outilsDe(ecran)
      const reponsesDeLEcran = outils.flatMap((outil) => reponsesDe(outil))
      if (item !== undefined) {
        for (const attendu of attendusDesItems.get(item) ?? [])
          reponsesDeLEcran.push({ quoi: 'l’attendu de son explication', texte: attendu })
      }
      for (const [, pourLire = ''] of ecran.matchAll(
        /<div\b[^>]*\bclass\s*=\s*["'][^"']*\bpour-lire\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/gi,
      )) {
        for (const { quoi, texte } of reponsesDeLEcran) {
          const commun = suiteCommune(pourLire, texte)
          if (commun === undefined) continue
          signaler(
            `${ou} : l’encadré « Pour lire » redonne ${quoi} (« ${commun} ») : il redit une convention, pas la règle que l’exercice vérifie.`,
          )
        }
      }
      for (const outil of outils) {
        const reponses = reponsesDe(outil)
        if (reponses.length === 0) continue
        const bonne = attributDe(outil.balise, 'data-reponse')
        const textes: { source: string; texte: string }[] = []
        for (const cran of ['data-aide1', 'data-aide2']) {
          const texte = attributDe(outil.balise, cran)
          if (texte !== undefined) textes.push({ source: `le coup de pouce ${cran}`, texte })
        }
        for (const { cle, retour } of optionsDe(outil)) {
          if (retour !== undefined && cle !== bonne)
            textes.push({ source: `le retour de l’option « ${cle} »`, texte: retour })
        }
        for (const { source, texte } of textes) {
          for (const { quoi, texte: reponse } of reponses) {
            const commun = suiteCommune(texte, reponse)
            if (commun === undefined) continue
            signaler(
              `${ou}, ${outil.nom} : ${source} redonne ${quoi} (« ${commun} ») : oriente par une question ou un indice sur la notion, sans recopier la réponse (règle F03).`,
            )
          }
        }
      }
    }
  }
}

/**
 * Leçons du B01 (AGENTS.md) : on n'explique que ce que l'écran ne montre pas, au plus un tiers des
 * items demandent une explication en prose (`data-justifier`) ; et chaque erreur critique a un item
 * de pratique qui la révèle (`data-erreur="E…"` sur l'option ou l'outil qui la repère), sinon elle
 * n'est vue qu'aux questions, trop tard pour la corriger en s'entraînant. Une explication demandée
 * se déclare au manifeste (`explication`, par sa clé : l'item, ou l'item suivi de `:variante`) : l'IA
 * la juge sur la question et l'attendu qu'elle y lit, et l'item n'est réussi qu'avec elle.
 */
function verifierPratique(
  manifeste: Manifeste,
  html: string,
  signaler: (message: string) => void,
): void {
  const templates = templatesDesItems(html)
  const ids = manifeste.pratique.flatMap((exercice) => exercice.items.map((item) => item.id))
  const avecExplication = ids.filter((id) => /\bdata-justifier\s*=/i.test(templates.get(id) ?? ''))
  const plafond = Math.floor(ids.length / 3)
  const declarees = new Set(manifeste.explication.map(({ id }) => id))
  const demandees = new Set<string>()
  if (avecExplication.length > plafond) {
    signaler(
      `pratique : ${String(avecExplication.length)} items sur ${String(ids.length)} demandent une explication (data-justifier : ${avecExplication.join(', ')}), au plus un tiers (${String(plafond)}) : ce que l’écran montre déjà ne se demande pas.`,
    )
  }
  for (const [, genre, id, corps] of sansScriptsNiCommentaires(html).matchAll(
    /<template\b[^>]*\bdata-(item|variante)\s*=\s*["']([^"']*)["'][^>]*>([\s\S]*?)<\/template\s*>/gi,
  )) {
    const qui = `${genre === 'variante' ? 'la variante de ' : 'l’item '}${String(id)}`
    for (const [balise] of (corps ?? '').matchAll(/<[a-z][^>]*\bdata-justifier\s*=[^>]*>/gi)) {
      const cle = `${String(id)}${genre === 'variante' ? ':variante' : ''}`
      demandees.add(cle)
      if (!declarees.has(cle)) {
        signaler(
          `pratique : ${qui} demande une explication (data-justifier) que le manifeste ne déclare pas : ajoute à explication la clé « ${cle} », sa question et son attendu, que l’IA lit pour la juger.`,
        )
      }
      if (/\bdata-fiche\s*=/i.test(balise)) {
        signaler(
          `pratique : ${qui} porte data-fiche : l’attendu d’une explication est dans le manifeste (explication), que l’IA lit pour la juger.`,
        )
      }
    }
  }
  for (const explication of manifeste.explication) {
    if (!demandees.has(explication.id)) {
      signaler(
        `explication « ${explication.id} » : ni l’item ${explication.item} ni sa variante ne la demandent (data-justifier) : l’IA jugerait une explication que la page ne pose pas.`,
      )
    }
  }
  for (const erreur of manifeste.erreurs_critiques) {
    const motif = new RegExp(`\\bdata-erreur\\s*=\\s*["']${erreur.id}["']`, 'i')
    if (!ids.some((id) => motif.test(templates.get(id) ?? ''))) {
      signaler(
        `l’erreur critique ${erreur.id} n’a aucun item de pratique qui la révèle (data-erreur="${erreur.id}" dans un <template data-item>) : elle ne serait repérée qu’aux questions.`,
      )
    }
  }
}

/** Une erreur critique se rattache à l'étape d'explication qui la montre : c'est là que le bilan renvoie. */
function verifierErreursCritiques(manifeste: Manifeste, signaler: (message: string) => void): void {
  for (const erreur of manifeste.erreurs_critiques) {
    const etape = manifeste.etapes.find((e) => e.id === erreur.etape)
    if (etape !== undefined && etape.type !== 'explication') {
      signaler(
        `l’erreur critique ${erreur.id} est rattachée à ${etape.id} (${etape.type}) : elle se rattache à l’étape d’explication qui la montre, celle où l’apprenant retourne depuis le bilan.`,
      )
    }
  }
}

/** Une phrase qui demande quelque chose : une question, ou un ordre (« Écris… », « Puis explique… »). */
const DEMANDE =
  /^(?:puis\s+)?(?:écris|dis|explique|donne|calcule|traduis|trace|transcris|corrige|trouve|compare|décris|nomme|cite|justifie|montre|convertis|lis|relis|complète|adapte|remets|remplis|propose|indique|précise|réponds|choisis|range|fais|décode|encode|dessine|retrouve|vérifie)\b/i

/**
 * Un mot interrogatif qui ouvre une demande de plus dans la même phrase : « …, et pourquoi ? ». Il
 * compte en tête de phrase ou après une virgule, « et », « ou », « puis » ; pas au milieu d'une
 * proposition (« à quel ordinateur la remettre »).
 */
const INTERROGATIF =
  /(?:^|[,;:]\s*(?:et\s+|ou\s+|puis\s+)?|\s(?:et|ou|puis)\s+)(?:pourquoi|comment|combien|quel(?:le)?s?|lequel|laquelle|lesquel(?:le)?s|qu[’']est-(?:ce|il|elle)|que\s+(?:devient|fait|font|se\s+passe|affiche|montre|vaut))(?!\p{L})/giu

/**
 * Combien de choses une question demande : ses phrases interrogatives et ses ordres, et dans une
 * phrase, chaque mot interrogatif (« Qu'est-il arrivé, et pourquoi ? » demande deux choses, pas une :
 * leçons du B06, on compte les demandes, pas les « ? »).
 */
function sousQuestions(question: string): number {
  return question
    .split(/(?<=[.?!])\s+/)
    .map((phrase) => {
      const demande = phrase.endsWith('?') || DEMANDE.test(phrase) ? 1 : 0
      const interrogatifs = (phrase.match(INTERROGATIF) ?? []).length
      return Math.max(demande, phrase.endsWith('?') ? interrogatifs : 0)
    })
    .reduce((somme, n) => somme + n, 0)
}

/**
 * Une question de restitution, une tâche, deux sous-questions au plus (leçons du B01) : au-delà,
 * l'apprenant répond à la première et oublie les autres, et le correcteur note un manque qui n'en
 * est pas un.
 */
/**
 * Le cycle commence par percevoir (règles C01 et C02) : une carte placée avant la perception dit ce
 * que le pari demande de deviner (son objectif, ce que l'apprenant saura faire). B01 et B02 l'ont
 * fait sans que rien ne le refuse, alors qu'AGENTS.md donnait déjà l'ordre.
 */
function verifierOrdreDuCycle(manifeste: Manifeste, signaler: (message: string) => void): void {
  const perception = manifeste.etapes.findIndex((etape) => etape.type === 'perception')
  if (perception === -1) return
  for (const etape of manifeste.etapes.slice(0, perception)) {
    if (etape.type === 'carte') {
      signaler(
        `la carte ${etape.id} vient avant la perception ${manifeste.etapes[perception]?.id ?? ''} : le bloc s’ouvre sur la perception et son pari, la carte vient après (règles C01 et C02).`,
      )
    }
  }
}

function verifierDemandes(manifeste: Manifeste, signaler: (message: string) => void): void {
  for (const question of manifeste.restitution) {
    const n = sousQuestions(question.question)
    if (n > 2) {
      signaler(
        `restitution ${question.id} : la question demande ${String(n)} choses ; une question de restitution, une tâche, deux sous-questions au plus.`,
      )
    }
  }
  // Le rappel, les différées et les explications ont la même limite (leçons du B06 : PR1-6 et Q3
  // demandaient trois choses, et l'apprenant répond à la première).
  const autres: readonly { serie: string; id: string; texte: string }[] = [
    ...manifeste.rappel.map((q) => ({ serie: 'rappel', id: q.id, texte: q.question })),
    ...manifeste.differees.map((d) => ({ serie: 'différée', id: d.id, texte: d.consigne })),
    ...manifeste.explication.map((e) => ({ serie: 'explication', id: e.id, texte: e.question })),
  ]
  for (const { serie, id, texte } of autres) {
    const n = sousQuestions(texte)
    if (n > 2) {
      signaler(
        `${serie} ${id} : la question demande ${String(n)} choses ; une tâche, deux sous-questions au plus.`,
      )
    }
  }
}

/**
 * L'explication d'une variante pose une autre question que celle de son item (leçons du B06, PR1-6) :
 * la même question et le même attendu feraient rejuger la même réponse après la solution vue.
 */
function verifierExplicationsDesVariantes(
  manifeste: Manifeste,
  signaler: (message: string) => void,
): void {
  for (const explication of manifeste.explication) {
    if (!explication.id.endsWith(':variante')) continue
    const base = manifeste.explication.find((e) => e.id === explication.item)
    if (base === undefined) continue
    if (
      normaliserTexte(base.question) === normaliserTexte(explication.question) &&
      normaliserTexte(base.attendu) === normaliserTexte(explication.attendu)
    ) {
      signaler(
        `explication « ${explication.id} » : la variante repose la question de l’item ${explication.item} avec le même attendu ; après une solution vue, la variante change le cas, et son explication aussi.`,
      )
    }
  }
}

/**
 * Chaque attendu d'explication dit d'où il vient (règle P05 : « D'après l'étape 7. », « Déduit des
 * étapes 5 et 7. »), comme ceux de la restitution, du rappel et des différées : le correcteur affiche
 * cette origine avec sa correction, et un attendu sans origine ne se relit pas. B01 était seule à
 * ne pas le faire (manche 1 des épreuves, 7 novembre 2026).
 */
const ORIGINE = /\bD[’']après\b|\bDéduit\b/u

function verifierOriginesDesExplications(
  manifeste: Manifeste,
  signaler: (message: string) => void,
): void {
  for (const explication of manifeste.explication) {
    if (!ORIGINE.test(explication.attendu)) {
      signaler(
        `explication « ${explication.id} » : l’attendu ne dit pas d’où il vient (« D’après l’étape… » ou « Déduit de… », règle P05) : le correcteur n’aurait rien à afficher.`,
      )
    }
  }
}

/**
 * L'écran n'écrit pas la réponse avant de la demander (leçons du B06, R3 et R6 : « Qu'est-il arrivé à
 * l'adresse… » après un paragraphe qui le disait). La prose d'un écran qui précède un outil ne partage
 * aucune suite de MOTS_REDONNES mots avec la bonne option, la réponse attendue ou la solution de cet
 * outil. Les retours, coups de pouce et « Pour lire » ont leur propre contrôle (verifierCeQuiRedonneLaReponse).
 */
const MOTS_REPONSE_ECRITE = 8

function verifierReponseAvantLaQuestion(html: string, signaler: (message: string) => void): void {
  for (const [, attributs, corps] of sansScriptsNiCommentaires(html).matchAll(
    /<template\b([^>]*)>([\s\S]*?)<\/template\s*>/gi,
  )) {
    const etape = /\bdata-etape\s*=\s*["']([^"']*)["']/i.exec(attributs ?? '')?.[1]
    const item = /\bdata-item\s*=\s*["']([^"']*)["']/i.exec(attributs ?? '')?.[1]
    const variante = /\bdata-variante\s*=\s*["']([^"']*)["']/i.exec(attributs ?? '')?.[1]
    const ou =
      etape !== undefined
        ? `l’étape ${etape}`
        : item !== undefined
          ? `l’item ${item}`
          : variante !== undefined
            ? `la variante de ${variante}`
            : undefined
    if (ou === undefined) continue
    for (const ecran of (corps ?? '').split(/(?=<div\b[^>]*\bdata-ecran\s*=)/i)) {
      const outils = outilsDe(ecran)
      for (const [rang, outil] of outils.entries()) {
        const reponses = reponsesDe(outil)
        if (reponses.length === 0) continue
        const debut =
          rang === 0
            ? 0
            : ecran.indexOf(outils[rang - 1]?.balise ?? '') +
              (outils[rang - 1]?.balise.length ?? 0) +
              (outils[rang - 1]?.corps.length ?? 0)
        const avant = ecran.slice(debut, ecran.indexOf(outil.balise, debut))
        // La prose seulement : sans les encadrés « Pour lire », déjà contrôlés, ni ce que l'écran
        // montre et que l'option peut citer (code, tables, touches). Une réponse courte est une
        // étiquette que l'écran a le droit d'afficher (« Mise à jour de logiciels ») : seule une
        // réponse d'au moins MOTS_REPONSE_ECRITE mots peut avoir été écrite avant la question.
        const prose = avant
          .replace(
            /<div\b[^>]*\bclass\s*=\s*["'][^"']*\bpour-lire\b[^"']*["'][^>]*>[\s\S]*?<\/div>/gi,
            ' ',
          )
          .replace(/<(pre|code|table|kbd|samp)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
        for (const { quoi, texte } of reponses) {
          if (
            (pourComparer(texte.replace(/<[^>]+>/g, ' ')).match(/[\p{L}\p{N}]+/gu) ?? []).length <
            MOTS_REPONSE_ECRITE
          )
            continue
          const commun = suiteCommune(prose, texte)
          if (commun === undefined) continue
          signaler(
            `${ou}, ${outil.nom} : l’écran écrit ${quoi} avant de la demander (« ${commun} ») : on montre un autre cas, ou on demande autre chose que ce que l’écran vient de dire.`,
          )
          break
        }
      }
    }
  }
}

/** Une question qui fait remplir une table de vérité (« Remplis la table de vérité de… »). */
const DEMANDE_UNE_TABLE =
  /(?<!\p{L})(?:remplis|écris|complète|dresse|construis|donne)(?!\p{L})[^.?!]*\btables? de vérité(?!\p{L})/iu

/**
 * Une question qui demande une table de vérité se déclare en grille (`saisie`, type `table`) : en
 * texte libre, l'apprenant inventait un format pour quatre lignes et deux colonnes, et le correcteur
 * le devinait (B02-R40, version 39). Seule la restitution a cette grille : le rappel et les
 * différées, que pose l'appli, ne savent pas la dessiner.
 */
function verifierTablesEnGrille(manifeste: Manifeste, signaler: (message: string) => void): void {
  for (const question of manifeste.restitution) {
    if (DEMANDE_UNE_TABLE.test(question.question) && question.saisie === undefined)
      signaler(
        `restitution ${question.id} : la question fait remplir une table de vérité ; déclare-la en grille (\`saisie: { type: "table", entrees, colonnes }\`), pour que la page dessine les cas et que la réponse parte sans format à inventer.`,
      )
  }
  const posees = [
    ...manifeste.rappel.map(({ id, question }) => ({ id, texte: question, liste: 'rappel' })),
    ...manifeste.differees.map(({ id, consigne }) => ({ id, texte: consigne, liste: 'differees' })),
  ]
  for (const { id, texte, liste } of posees) {
    if (DEMANDE_UNE_TABLE.test(texte))
      signaler(
        `${liste} ${id} : la question fait remplir une table de vérité, mais l’appli ne pose le rappel et les différées qu’en texte libre ; pose-la en restitution, avec sa grille.`,
      )
  }
}

/**
 * Une adresse qui sort de la page (`http(s)://…` ou `//…`) là où le navigateur la chargerait ou la
 * suivrait : un attribut `src`, `href`, `srcset`, `poster`, `action`, `formaction`, `data` ou `ping`,
 * un `url()` de CSS, un `@import`. `data-lien` n'en fait pas partie : c'est l'appli qui ouvre ces liens.
 */
const ADRESSE_EXTERNE =
  /(?:(?<![\w-])(?:src|href|srcset|poster|action|formaction|data|ping)\s*=\s*["']?\s*|\burl\(\s*["']?\s*|@import\s+(?:url\(\s*)?["']?\s*)((?:https?:)?\/\/[^\s"')>]+)/gi

/** La fiche n'a aucun accès réseau (section « Pont » du cadrage, et la CSP de son origine coupe tout) : rien d'externe. */
function verifierAdressesExternes(html: string, signaler: (message: string) => void): void {
  const vues = new Set<string>()
  for (const [, adresse] of sansPontNiCommentaires(html).matchAll(ADRESSE_EXTERNE)) {
    if (adresse === undefined || vues.has(adresse)) continue
    vues.add(adresse)
    signaler(
      `une adresse externe est chargée ou liée (${adresse}) : la fiche n’a aucun accès réseau, embarque le fichier en data: ; un lien vers un site s’écrit <a data-lien="https://…">.`,
    )
  }
}

/**
 * Une fiche se suffit à elle-même (Amine, 14 octobre 2026) : un cours sert à tracer le chemin et à fixer
 * l'objectif, jamais de lecture obligée. Ni la page ni le manifeste (que lit le correcteur) ne renvoient
 * donc à un support extérieur. La liste reprend les renvois déjà trouvés dans une fiche et s'allonge à
 * chaque nouveau ; elle ne remplace pas l'épreuve de l'apprenant neuf (LISEZ-MOI du gabarit).
 */
const RENVOIS_A_UN_COURS: readonly RegExp[] = [
  /\bStudi\b/gi,
  /\bcorrigé officiel\b/gi,
  /\bsolution\s+n[°o]\s*\d+/gi,
  /\bpages\s+\d+/gi,
  /\bp\.\s?\d+/gi,
  /\bP\d+\.\d+\b/g,
]

/** Chaque texte du manifeste, avec son chemin (`sources[0].titre`), dans l'ordre du fichier. */
function textesDuManifeste(
  valeur: unknown,
  chemin: string,
  rendre: (chemin: string, texte: string) => void,
): void {
  if (typeof valeur === 'string') rendre(chemin, valeur)
  else if (Array.isArray(valeur))
    valeur.forEach((element, index) => {
      textesDuManifeste(element, `${chemin}[${String(index)}]`, rendre)
    })
  else if (typeof valeur === 'object' && valeur !== null)
    for (const [cle, element] of Object.entries(valeur))
      textesDuManifeste(element, chemin === '' ? cle : `${chemin}.${cle}`, rendre)
}

function verifierRenvoisAuxCours(
  manifeste: Manifeste,
  html: string,
  codes: ReadonlySet<string>,
  signaler: (message: string) => void,
): void {
  const chercher = (texte: string, ou: string) => {
    const vus = new Set<string>()
    for (const motif of RENVOIS_A_UN_COURS) {
      for (const [trouve] of texte.matchAll(motif)) {
        if (vus.has(trouve)) continue
        vus.add(trouve)
        signaler(
          `la fiche renvoie à un support extérieur (« ${trouve} » dans ${ou}) : une fiche se suffit à elle-même, un cours ne sert qu’à fixer l’objectif et à vérifier les faits.`,
        )
      }
    }
  }
  // B02 v33 : « comme la table hexadécimale en B01 » dans `contexte_ia`. Le code d'un autre bloc du
  // catalogue est un code du plan ; le manifeste ne nomme que son bloc et ses prérequis (`bloc`, `prerequis`).
  const autreBloc = (texte: string, ou: string) => {
    for (const [code] of texte.matchAll(/(?<![\w-])[A-Z]\d{2}(?![\w-])/g)) {
      if (code === manifeste.bloc || !codes.has(code)) continue
      signaler(
        `la fiche nomme un autre bloc par son code (« ${code} » dans ${ou}) : redonne ce qu’il faut sur place, sans renvoi au plan.`,
      )
    }
  }
  const page = sansScriptsNiCommentaires(html).replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
  chercher(page, 'le texte affiché')
  autreBloc(page, 'le texte affiché')
  textesDuManifeste(manifeste, '', (chemin, texte) => {
    chercher(texte, chemin)
    if (chemin !== 'bloc' && !chemin.startsWith('prerequis')) autreBloc(texte, chemin)
  })
}

/**
 * Ce que l'apprenant lit ne laisse pas passer la conception (Amine, 25 octobre 2026) : les onglets n'ont
 * pas de numéro, donc « l'étape 3 » ne mène nulle part (on nomme l'onglet : « À l'intuition ») ; et
 * « Avant de lire la suite : » était une étiquette de conception, pas une question. Le contexte du
 * correcteur (`contexte_ia`) et les notes de conception (`<template data-conception>`) restent libres.
 * Les attendus aussi : leur texte est haché dans l'identifiant de la question, et tout ce qui les montre
 * ou les lit (correcteur IA, correction affichée, mode autonome de la fiche) passe par `etapesEnMots`.
 */
const COULISSES: readonly { motif: RegExp; pourquoi: string }[] = [
  {
    motif: /(?<![\p{L}\p{N}])étapes?\s+\d+/giu,
    pourquoi: 'les onglets n’ont pas de numéro : nomme l’onglet par son titre',
  },
  {
    // B02 v34 : « Les interrupteurs d'ET5 ne montraient pas… », l'identifiant d'un onglet.
    motif:
      /(?:(?<=\b[dl][’'])|(?<=\b(?:en|de|à|dans|depuis|qu[’']en)\s))ET\d{1,2}(?![\p{L}\p{N}])/gu,
    pourquoi: 'les onglets n’ont pas d’identifiant pour l’apprenant : nomme l’onglet par son titre',
  },
  {
    motif: /\bAvant de lire\b[^:?.]*/gu,
    pourquoi: 'c’est une étiquette de conception : pose directement la question',
  },
  {
    // B02 v33 (25 octobre 2026) : « Image : … », « Sa limite : … », « Les limites de l'image »
    // recopiaient le patron de la méthode (image, mécanisme, terme, limite de l'image, règle C05).
    // Une étiquette en tête de bloc, pas « la hauteur de l’image : … » au fil d'une phrase ; puis
    // « L’image a sa limite : » (B02) et « La chaîne a sa limite : » (B01), la même étiquette en phrase.
    motif:
      /(?<=(?:>|[.!?])\s*)(?:image|sa limite)\s*:|limites? de l[’']image|\ba\s+(?:sa|ses)\s+limites?\s*:/giu,
    pourquoi:
      'c’est le vocabulaire de la méthode : dis l’image et sa limite en langue naturelle (« Pour te le représenter : », « Ce que les interrupteurs ne montrent pas »)',
  },
  {
    // B02 v33 : un script d'édition a laissé deux fois « RAW: » devant un paragraphe affiché.
    motif: /\bRAW:/gu,
    pourquoi: 'c’est un reste d’un script d’édition : retire-le',
  },
  {
    // B03 (ticket #315) : « temps 2 à 4 » renvoyait aux temps numérotés de la méthode, que l'écran
    // ne montre pas ; l'apprenant ne sait pas de quoi on parle.
    motif: /(?<![\p{L}\p{N}])temps\s+\d+(?:\s+(?:à|et)\s+\d+)?(?![\p{L}\p{N}])/giu,
    pourquoi:
      'les temps de la méthode ne sont pas numérotés à l’écran : redis ce que l’apprenant a fait (« quand tu as relevé les chiffres »)',
  },
  {
    // B03 (ticket #315) : « l'accroche » est le nom d'une classe du gabarit, pas un mot pour l'apprenant.
    // La classe du gabarit (`class="accroche"`) n'est pas visible : le mot l'est.
    motif: /(?<![\p{L}\p{N}-]|\bclass\s*=\s*"[^"]*)accroches?(?![\p{L}\p{N}-])/giu,
    pourquoi:
      'c’est un mot de la conception (une classe du gabarit) : dis la situation ou l’histoire',
  },
  {
    // Revue de B01 à B20 (Amine, 21 décembre 2026) : « je veux le produit fini, pas son idée ». Une
    // phrase qui parle de la note, de la méthode ou de la raison d'être d'un écran n'apprend rien du sujet.
    motif:
      /personne ne te note|ne compte pas dans ta note|n[’']est pas noté|rien à retenir|avec ton bon sens|jusqu[’']ici, tu as|tu as vu toutes les pièces|les coups de pouce viennent après/giu,
    pourquoi:
      'la phrase parle de l’exercice, pas du sujet : garde la consigne seule (« Réponds, ou choisis « Je ne sais pas ». ») ou retire-la',
  },
  {
    // Même revue : un titre nomme ce dont parle l'écran, pas le dispositif de la méthode.
    motif: /\b(?:ton|son|le) pari\b|à l[’']intuition|l[’']idée d(?:u|e ce) bloc/giu,
    pourquoi:
      'c’est le nom d’un dispositif de la méthode : nomme l’écran par son sujet (« Combien de valeurs avec 8 bits ? »)',
  },
]

function verifierCoulisses(
  manifeste: Manifeste,
  html: string,
  signaler: (message: string) => void,
): void {
  const chercher = (texte: string, ou: string) => {
    for (const { motif, pourquoi } of COULISSES) {
      const vus = new Set<string>()
      for (const [trouve] of texte.matchAll(motif)) {
        const net = trouve.replace(/\s+/g, ' ').trim()
        if (vus.has(net)) continue
        vus.add(net)
        signaler(
          `le texte de l’apprenant laisse voir la conception (« ${net} » dans ${ou}) : ${pourquoi}.`,
        )
      }
    }
  }
  chercher(
    sansScriptsNiCommentaires(html)
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<template\b[^>]*\bdata-conception\b[^>]*>[\s\S]*?<\/template>/gi, ''),
    'le texte affiché',
  )
  textesDuManifeste(manifeste, '', (chemin, texte) => {
    if (chemin !== 'contexte_ia' && !/(^|\.)attendu$/.test(chemin)) chercher(texte, chemin)
  })
}

/**
 * Une question ne dit pas la règle qu'elle vérifie ni le résultat qu'elle attend (B02 v33, passes 11
 * à 13) : « explique ce qui les fait différer », « pourquoi sa réponse change-t-elle ? », « n'a pas
 * besoin de dire », « qu'est-ce qu'il confond ? » donnaient la réponse à celui qui a l'erreur qu'on
 * cherche. « Quelle branche s'exécute ? » suppose qu'une seule le fait (carte K6, passe 17). La liste reprend les tournures trouvées et s'allonge à chaque nouvelle.
 */
const PRESUPPOSES: readonly RegExp[] = [
  /\bdiffèrent\b/giu,
  /\bdifférer\b/giu,
  /\bchange-t-(?:il|elle)\b/giu,
  /\bn[’']a pas besoin de\b/giu,
  /\bqu[’']est-ce qu[’'](?:il|elle) confond\b/giu,
  /\bpourquoi une seule\b/giu,
  /\bquelle (?:seule )?(?:branche|ligne) s[’']exécute\b/giu,
  /\bmais pas les deux\b/giu,
  /\ble bon\s«/giu,
  /\bbien ordonnée?s?\b/giu,
  /\bla bonne (?:condition|chaîne)\b/giu,
  /(?<!\p{L})à tort\b/giu,
]

function verifierPresupposes(
  manifeste: Manifeste,
  html: string,
  signaler: (message: string) => void,
): void {
  const chercher = (texte: string, ou: string) => {
    for (const motif of PRESUPPOSES)
      for (const [trouve] of texte.matchAll(motif))
        signaler(
          `la question souffle sa réponse (« ${trouve} » dans ${ou}) : demande le résultat sans le dire, par exemple « sans les parenthèses, cette condition donnerait-elle le même résultat ? Pourquoi ? ».`,
        )
  }
  textesDuManifeste(manifeste, '', (chemin, texte) => {
    if (/\.(?:question|consigne|recto)$/.test(chemin)) chercher(texte, chemin)
  })
  for (const [, texte = ''] of html.matchAll(/\bdata-justifier="([^"]*)"/g)) {
    chercher(texte, 'data-justifier')
    // L'option fausse choisie disparaît de l'écran : « Donnent-elles… ? » ne renvoie plus à rien (B02 v34).
    const pronom = /^\s*\p{L}+-(?:t-)?(?:ils?|elles?)\b/u.exec(texte)
    if (pronom)
      signaler(
        `la demande d’explication « ${texte.slice(0, 60)}… » s’ouvre sur « ${pronom[0].trim()} » : nomme ce dont elle parle, l’option que l’apprenant a écartée peut avoir disparu de l’écran.`,
      )
  }
}

/**
 * Les rappels vont dans un encadré, pas dans la question (B02 v33, avis d'Amine du 25 octobre 2026 :
 * « dense, abstrait ») : « taille compte les centimètres, accompagné vaut VRAI pour…, et ≥ veut dire
 * « plus grand ou égal à ». Calcule… Ordre de calcul : … » noyait la question. Une consigne de la page
 * redonne au plus une convention et tient en 45 mots ; le reste va dans l'encadré « Pour lire » de
 * l'écran (B01 n'avait qu'une consigne au-delà, B02 v33 en avait 25).
 */
const MOTS_PAR_CONSIGNE = 45
const MOTS_PAR_QUESTION = 70
const RAPPELS = /\bveut dire\b|\bOrdre de calcul\b|\bse lit\b|\bsignifie\b|\bs[’']écrit\b/giu

function verifierConsignesChargees(
  manifeste: Manifeste,
  html: string,
  signaler: (message: string) => void,
): void {
  const page = sansScriptsNiCommentaires(html)
  const consignes = [
    ...Array.from(page.matchAll(/<p class="q"[^>]*>([\s\S]*?)<\/p>/g), ([, q = '']) => q),
    ...Array.from(
      page.matchAll(
        /\bdata-(?:autre-enonce|justifier|variante-enonce|variante-consigne)="([^"]*)"/g,
      ),
      ([, q = '']) => q,
    ),
  ]
  // Une question de restitution ou une carte s'affiche sans encadré et sans le cours : elle redonne
  // la chaîne ou le code qu'elle interroge, d'où plus de mots, mais pas plus d'un rappel.
  const questions: string[] = []
  textesDuManifeste(manifeste, '', (chemin, texte) => {
    if (/\.(?:question|consigne|recto)$/.test(chemin)) questions.push(texte)
  })
  for (const consigne of [...consignes, ...questions]) {
    const texte = consigne
      .replace(/<[^>]+>/g, ' ')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ')
      .trim()
    const mots = texte.split(' ').length
    const plafond = questions.includes(consigne) ? MOTS_PAR_QUESTION : MOTS_PAR_CONSIGNE
    if ((texte.match(RAPPELS) ?? []).length < 2 && mots <= plafond) continue
    signaler(
      `la consigne « ${texte.slice(0, 60)}… » empile les rappels (${String(mots)} mots) : garde la situation et la question, et mets les conventions dans l’encadré « Pour lire » de l’écran.`,
    )
  }
}

/**
 * Un signe de JavaScript employé par une question s'y redonne (R01, B02 v34, passe 4) : B02-R42 faisait
 * corriger if (batterie && 100 && !enCharge) sans dire que && est le ET ni ! le NON, et le cours est
 * masqué pendant la restitution. Le signe compte s'il est dans la question ou dans l'attendu.
 */
const SIGNES_JS: readonly { signe: RegExp; sens: RegExp; nom: string }[] = [
  {
    nom: 'if',
    signe: /\bif\s*\(/u,
    sens: /\bif\s*(?:\([^)]*\)\s*)?(?:\{[^}]*\}\s*)?(?:veut dire|est|signifie|:)|\bSI\s*(?:s[’']écrit|:|→)\s*if\b/u,
  },
  {
    nom: '===',
    signe: /===/u,
    sens: /===\s*(?:compare|est|veut dire|signifie|teste)\b|\bcompare(?:r)? avec ===/u,
  },
  {
    nom: '&&',
    signe: /&&/u,
    sens: /&&\s*(?:est|veut dire|signifie|le ET)\b|(?:ET|le ET)\s*(?:s[’']écrit|est|:)\s*&&/u,
  },
  {
    nom: '||',
    signe: /\|\|/u,
    sens: /\|\|\s*(?:est|veut dire|signifie|le OU)\b|(?:OU|le OU)\s*(?:s[’']écrit|est|:)\s*\|\|/u,
  },
  {
    nom: '!',
    signe: /![\p{L}(]/u,
    sens: /!\s*(?:est|veut dire|signifie|le NON)\b|(?:NON|le NON)\s*(?:s[’']écrit|est|:)\s*!/u,
  },
]

function verifierSignesRedonnes(
  manifeste: Manifeste,
  html: string,
  signaler: (message: string) => void,
): void {
  const controler = (question: string, attendu: string, ou: string) => {
    for (const { signe, sens, nom } of SIGNES_JS)
      if (signe.test(`${question}\n${attendu}`) && !sens.test(question))
        signaler(
          `${ou} emploie ${nom} sans en redonner le sens : la question s’affiche sans le cours, ajoute-le à sa légende (« En JavaScript : && est le ET, ! le NON, === compare. »).`,
        )
  }
  for (const q of manifeste.restitution) controler(q.question, q.attendu, `restitution ${q.id}`)
  for (const q of manifeste.rappel) controler(q.question, q.attendu, `rappel ${q.id}`)
  for (const d of manifeste.differees) controler(d.consigne, d.attendu, `differees ${d.id}`)
  for (const e of manifeste.explication) controler(e.question, e.attendu, `explication ${e.id}`)
  for (const [, texte = ''] of html.matchAll(/\bdata-justifier="([^"]*)"/g))
    controler(
      texte.replace(/&amp;/g, '&'),
      '',
      'la demande d’explication « ' + texte.slice(0, 40) + '… »',
    )
}

/**
 * Les données d'un cas s'écrivent en mots, et en pseudo-code = ne fait que comparer (B02 v34) :
 * « pour âge = 8 et résident = FAUX » obligeait à préciser ailleurs « ici, = compare ».
 */
function verifierDonneesEnMots(
  manifeste: Manifeste,
  html: string,
  signaler: (message: string) => void,
): void {
  const chercher = (texte: string, ou: string) => {
    for (const [trouve] of texte.matchAll(/\b(?:pour|avec)\s+[\p{L}’']+\s*=\s*(?:VRAI|FAUX|\d+)/gu))
      signaler(
        `« ${trouve.replace(/\s+/g, ' ')} » (${ou}) écrit une donnée avec = : dis le cas en mots (« un enfant de 8 ans qui n’habite pas la ville »), = ne fait que comparer.`,
      )
  }
  chercher(
    sansScriptsNiCommentaires(html)
      .replace(/<(style|pre|code)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<template\b[^>]*\bdata-conception\b[^>]*>[\s\S]*?<\/template>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
    'le texte affiché',
  )
  textesDuManifeste(manifeste, '', (chemin, texte) => {
    if (chemin !== 'contexte_ia') chercher(texte, chemin)
  })
}

/**
 * Un prénom, c'est un client, avec les mêmes données partout (B02 v34) : Nina avait 26 ans dans une
 * étape et 30 ans dans la suivante, et le débutant qui suit l'histoire ne savait plus de qui on parlait.
 */
function verifierPrenoms(html: string, signaler: (message: string) => void): void {
  const texte = sansScriptsNiCommentaires(html)
    .replace(/<template\b[^>]*\bdata-conception\b[^>]*>[\s\S]*?<\/template>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
  const ages = new Map<string, Set<string>>()
  for (const [, prenom = '', age = ''] of texte.matchAll(/\b(\p{Lu}\p{Ll}+), (\d+) ans\b/gu))
    ages.set(prenom, (ages.get(prenom) ?? new Set()).add(age))
  for (const [prenom, lesAges] of ages)
    if (lesAges.size > 1)
      signaler(
        `${prenom} a plusieurs âges dans la fiche (${[...lesAges].join(', ')} ans) : un prénom garde les mêmes données partout, prends un autre prénom pour un autre client.`,
      )
}

/**
 * Un texte nu entre deux blocs n'a été écrit pour personne : « RAW: » restait affiché entre deux
 * paragraphes de B02 version 33, et « Écouter » le lisait. Le texte de l'apprenant est dans un bloc.
 */
const BLOC = 'p|div|pre|ul|ol|table|h[1-6]|figure|details|section|blockquote'

function verifierTexteNu(html: string, signaler: (message: string) => void): void {
  const page = sansScriptsNiCommentaires(html).replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
  const nu = new RegExp(
    `</(?:${BLOC})>\\s*([^<\\s][^<]*?)\\s*<(?:/?(?:${BLOC})|/template)\\b`,
    'gi',
  )
  for (const [, texte = ''] of page.matchAll(nu)) {
    signaler(
      `le texte « ${texte.replace(/\s+/g, ' ').slice(0, 60)} » est posé entre deux blocs, hors de tout paragraphe : retire-le, ou mets-le dans le paragraphe qu’il complète.`,
    )
  }
}

/**
 * Un écran se résout avec ce qu'il montre (Amine, 25 octobre 2026) : « Pour la chaîne des médailles,
 * bien rangée, quelles sont les valeurs limites ? » demandait de se souvenir des seuils d'un autre
 * écran. Pour un exercice qui calcule sur des données (`data-chaine`, `data-expr`, `data-variable`),
 * chaque nombre et chaque variable se lit dans le texte de son écran (ou de son item), hors attributs.
 */
function verifierDonneesALEcran(html: string, signaler: (message: string) => void): void {
  const texte = (morceau: string) =>
    morceau
      .replace(/<[^>]+>/g, ' ')
      .replace(/&gt;/g, '>')
      .replace(/&lt;/g, '<')
      .replace(/&amp;/g, '&')
  const modeles = sansScriptsNiCommentaires(html).matchAll(
    /<template\b[^>]*\bdata-(etape|item)\s*=\s*"([^"]+)"[^>]*>([\s\S]*?)<\/template>/gi,
  )
  for (const [, sorte = '', id = '', contenu = ''] of modeles) {
    // Les écrans sont frères : chacun va de son ouverture à celle du suivant.
    const debuts = [...contenu.matchAll(/<div\b[^>]*\bdata-ecran\s*=/gi)].map(({ index }) => index)
    const ecrans =
      debuts.length === 0
        ? [contenu]
        : debuts.map((debut, k) => contenu.slice(debut, debuts[k + 1] ?? contenu.length))
    for (const ecran of ecrans) {
      const titre = /\bdata-ecran\s*=\s*"([^"]*)"/.exec(ecran)?.[1]
      const ou = sorte === 'item' ? `l’item ${id}` : `${id}${titre ? `, écran « ${titre} »` : ''}`
      const visible = texte(ecran)
      for (const [balise] of ecran.matchAll(/<div\b(?=[^>]*\bclass\s*=\s*"ex")[^>]*>/gi)) {
        const attribut = (nom: string) =>
          new RegExp(`\\b${nom}\\s*=\\s*"([^"]*)"`).exec(balise)?.[1]
        const exercice = attribut('data-id') ?? attribut('data-widget') ?? 'un exercice'
        const manque = new Set<string>()
        for (const nom of ['data-chaine', 'data-expr']) {
          for (const [nombre] of texte(attribut(nom) ?? '').matchAll(/\d+(?:[.,]\d+)?/g)) {
            if (!new RegExp(`(?<![\\d.,])${nombre.replace(/[.,]/g, '[.,]')}(?!\\d)`).test(visible))
              manque.add(nombre)
          }
        }
        const variable = attribut('data-variable')
        if (
          variable &&
          !new RegExp(`(?<![\\p{L}\\p{N}_])${variable}(?![\\p{L}\\p{N}_])`, 'u').test(visible)
        )
          manque.add(variable)
        if (manque.size > 0) {
          signaler(
            `${ou} : l’exercice ${exercice} calcule sur ${[...manque].join(', ')}, que son écran ne montre pas : redonne la donnée sur l’écran (la chaîne, la règle en mots), l’apprenant ne la cherche pas ailleurs.`,
          )
        }
      }
    }
  }
}

/** Un texte ramené à ce qui se compare : casse, espaces (insécables compris) et apostrophes mises à part. */
function pourComparer(texte: string): string {
  return texte
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\\u00a0/g, ' ')
    .replace(/[’‘]/g, "'")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (chiffre) => String('⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(chiffre)))
    .replace(/[\s\u00a0\u202f]+/g, ' ')
    .trim()
    .toLowerCase()
}

/**
 * La grille décrit vrai (25 octobre 2026) : ce qu'une ligne « appliquée » cite entre « » se lit dans la
 * page, outils et gabarit compris. Une citation périmée (la page a changé, la grille non) laisse croire
 * qu'une règle est tenue. Une coupure se marque « … » ou « […] » : chaque morceau doit s'y lire.
 */
export function verifierCitationsDeLaGrille(
  grille: string,
  html: string,
  signaler: (message: string) => void,
): void {
  // Le texte entre les balises (un exposant <sup> collé à son nombre), et les attributs tels quels :
  // coups de pouce, retours, titres d'écran, textes des outils.
  const page = [html.replace(/<[^>]+>/g, ' '), html.replace(/<[^>]+>/g, ''), html]
    .map(pourComparer)
    .join('\n')
  grille.split(/\r?\n/).forEach((ligne, index) => {
    if (!ligne.trim().startsWith('|') || !/\|\s*appliquée\s*\|/i.test(ligne)) return
    for (const [, cite = ''] of ligne.matchAll(/«\s*([^«»]+?)\s*»/g)) {
      const morceaux = cite
        .split(/\[…\]|…|\.\.\./)
        .map((morceau) => pourComparer(morceau))
        .filter((morceau) => morceau.length > 0)
      if (morceaux.every((morceau) => page.includes(morceau))) continue
      signaler(
        `grille : la ligne ${String(index + 1)} cite « ${cite.trim()} », qui ne se lit plus dans la page : une citation dit ce que l’apprenant voit, recopie-la de la page ou coupe-la par « … ».`,
      )
    }
  })
}

/**
 * La grille compte vrai (ticket #315) : « 16 cartes », « 15 rappels » dans une ligne appliquée se
 * confrontent au manifeste. Un compte plus grand que la liste est périmé (la fiche a changé, la grille
 * non) ; un compte plus petit peut en citer une partie (« 8 items sur 13 »), on ne le juge pas.
 */
const NOMBRES_EN_MOTS: Readonly<Record<string, number>> = {
  zéro: 0,
  un: 1,
  une: 1,
  deux: 2,
  trois: 3,
  quatre: 4,
  cinq: 5,
  six: 6,
  sept: 7,
  huit: 8,
  neuf: 9,
  dix: 10,
  onze: 11,
  douze: 12,
  treize: 13,
  quatorze: 14,
  quinze: 15,
  seize: 16,
  'dix-sept': 17,
  'dix-huit': 18,
  'dix-neuf': 19,
  vingt: 20,
}
const COMPTES_DE_LA_GRILLE: readonly {
  motif: RegExp
  total: (manifeste: Manifeste) => number
}[] = [
  { motif: /^cartes?$/i, total: (m) => m.cartes.length },
  {
    motif: /^questions?$/i,
    total: (m) => m.restitution.length + m.rappel.length + m.differees.length,
  },
  { motif: /^rappels?$/i, total: (m) => m.rappel.length },
  { motif: /^différées?$/i, total: (m) => m.differees.length },
  { motif: /^étapes?$/i, total: (m) => m.etapes.length },
  { motif: /^erreurs?\s+critiques?$/i, total: (m) => m.erreurs_critiques.length },
  { motif: /^sources?$/i, total: (m) => m.sources.length },
  {
    motif: /^items?$/i,
    total: (m) => m.pratique.reduce((somme, exercice) => somme + exercice.items.length, 0),
  },
]

export function verifierComptesDeLaGrille(
  grille: string,
  manifeste: Manifeste,
  signaler: (message: string) => void,
): void {
  const compte =
    /(?<![\p{L}\p{N}-])(\d+|zéro|une?|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|dix-sept|dix-huit|dix-neuf|vingt)\s+(cartes?|questions?|rappels?|différées?|étapes?|erreurs?\s+critiques?|sources?|items?)(?![\p{L}\p{N}-])/giu
  grille.split(/\r?\n/).forEach((ligne, index) => {
    if (!ligne.trim().startsWith('|') || !/\|\s*appliquée\s*\|/i.test(ligne)) return
    for (const [trouve, nombre = '', quoi = ''] of ligne.matchAll(compte)) {
      const valeur = /^\d+$/.test(nombre) ? Number(nombre) : NOMBRES_EN_MOTS[nombre.toLowerCase()]
      if (valeur === undefined) continue
      const liste = COMPTES_DE_LA_GRILLE.find(({ motif }) => motif.test(quoi.replace(/\s+/g, ' ')))
      if (liste === undefined) continue
      const total = liste.total(manifeste)
      if (valeur <= total) continue
      signaler(
        `grille : la ligne ${String(index + 1)} compte « ${trouve.replace(/\s+/g, ' ')} », mais le manifeste en a ${String(total)} : la grille décrit la fiche telle qu’elle est, recompte.`,
      )
    }
  })
}

/** Le texte JSON d'un `<script type="application/json" id="…">` de la page. */
export function blocJson(html: string, id: string): string | undefined {
  for (const [, attributs, contenu] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const type = /\btype\s*=\s*["']([^"']*)["']/i.exec(attributs ?? '')?.[1]
    const identifiant = /\bid\s*=\s*["']([^"']*)["']/i.exec(attributs ?? '')?.[1]
    if (type === 'application/json' && identifiant === id) return contenu
  }
  return undefined
}

/** Le tableau d'alignement (`<script id="alignement">`) confronté au manifeste : voir `validerAlignement`. */
function verifierAlignement(
  manifeste: Manifeste,
  html: string,
  signaler: (message: string) => void,
): void {
  const texte = blocJson(html, 'alignement')
  if (texte === undefined) {
    signaler(
      'pas de tableau d’alignement (<script type="application/json" id="alignement">) : il se remplit avant la fiche, voir « Créer la fiche d’un bloc » dans le LISEZ-MOI du gabarit.',
    )
    return
  }
  let brut: unknown
  try {
    brut = JSON.parse(texte)
  } catch {
    signaler('le tableau d’alignement n’est pas du JSON valide.')
    return
  }
  const problemes = validerAlignement(brut, manifeste)
  for (const { chemin, message } of problemes) {
    signaler(chemin === '' ? `alignement : ${message}` : `alignement.${chemin} : ${message}`)
  }
  if (problemes.length === 0) verifierOrdreDeLAlignement(brut as Alignement, manifeste, signaler)
}

/**
 * On n'interroge pas une règle avant de l'avoir écrite (« Dans quel ordre on l'écrit », AGENTS.md ;
 * ticket #315) : une notion entraînée dans une étape du cours (`pratiquee`) vient après l'étape qui la
 * montre (`montree`), et le tout se refait de mémoire (`ensemble.rappelee`) après avoir été montré.
 * L'ordre est celui des étapes du manifeste. Les exercices de pratique (PR…) viennent après le cours :
 * rien à vérifier.
 */
function verifierOrdreDeLAlignement(
  alignement: Alignement,
  manifeste: Manifeste,
  signaler: (message: string) => void,
): void {
  const rang = new Map(manifeste.etapes.map(({ id }, index) => [id, index]))
  for (const notion of alignement.notions) {
    const montree = Math.min(...notion.montree.map((etape) => rang.get(etape) ?? Infinity))
    for (const ou of notion.pratiquee) {
      const place = rang.get(ou)
      if (place === undefined || place >= montree) continue
      signaler(
        `alignement : la notion ${notion.id} est entraînée en ${ou}, avant l’étape qui la montre (${notion.montree.join(', ')}) : on n’interroge pas une règle avant de l’avoir écrite.`,
      )
    }
  }
  const ensemble = alignement.ensemble
  if (ensemble === undefined) return
  const montre = rang.get(ensemble.montree)
  const rappele = rang.get(ensemble.rappelee)
  if (montre !== undefined && rappele !== undefined && rappele < montre) {
    signaler(
      `alignement : le tout se refait de mémoire en ${ensemble.rappelee}, avant l’étape qui le montre (${ensemble.montree}) : on le montre d’abord.`,
    )
  }
}

/** Texte comparé sans tenir compte de la casse ni des espaces en trop, comme dans le validateur. */
function normaliserTexte(texte: string): string {
  return texte.trim().replace(/\s+/g, ' ').toLowerCase()
}

/** Les textes qui font le sens d'une question, par liste et identifiant : la question (ou la consigne) et l'attendu. */
function textesDesQuestions(manifeste: Manifeste): ReadonlyMap<string, string> {
  const textes = new Map<string, string>()
  const poser = <T extends { readonly id: string; readonly attendu: string }>(
    liste: readonly T[],
    nom: string,
    enonce: (element: T) => string,
  ) => {
    for (const element of liste) {
      textes.set(
        `${nom} ${element.id}`,
        `${normaliserTexte(enonce(element))}\n${normaliserTexte(element.attendu)}`,
      )
    }
  }
  poser(manifeste.restitution, 'restitution', (q) => q.question)
  poser(manifeste.rappel, 'rappel', (q) => q.question)
  poser(manifeste.differees, 'differees', (d) => d.consigne)
  return textes
}

/**
 * Les identifiants sont stables (cadrage) : les réponses déjà données s'y rattachent. Une question dont
 * le texte change sous le même identifiant est refusée ; elle reçoit un nouvel identifiant, l'ancien
 * reste en base pour l'historique. Ajouter ou retirer une question ne change rien aux autres.
 */
function verifierIdentifiantsStables(
  avant: Manifeste,
  apres: Manifeste,
  signaler: (message: string) => void,
): void {
  const anciens = textesDesQuestions(avant)
  for (const [cle, texte] of textesDesQuestions(apres)) {
    const ancien = anciens.get(cle)
    if (ancien === undefined || ancien === texte) continue
    const [nom, id] = cle.split(' ')
    signaler(
      `la question ${id ?? ''} (${nom ?? ''}) a changé de texte sous le même identifiant : une question dont le sens change reçoit un nouvel identifiant, l’ancien reste en base pour l’historique.`,
    )
  }
}

/**
 * Le pont embarqué doit être celui du dépôt : même version du contrat que le manifeste (`pont`) et
 * même empreinte que le pont construit. Sinon la fiche parlerait à l'appli dans une langue d'hier.
 */
function verifierLePont(
  embarque: string,
  pontDuManifeste: number,
  attendu: EnTetePont,
  signaler: (message: string) => void,
): void {
  const enTete = enTeteDuPont(embarque)
  if (enTete === undefined) {
    signaler(
      'le pont embarqué n’a pas d’en-tête « /*! janus-pont … */ » : relance `pnpm fiches:assembler --forcer`, puis augmente la version du manifeste.',
    )
    return
  }
  if (enTete.version !== pontDuManifeste) {
    signaler(
      `le manifeste déclare pont ${String(pontDuManifeste)} mais le pont embarqué est en version ${String(enTete.version)} : mets pont à ${String(enTete.version)} dans le manifeste.`,
    )
  }
  if (enTete.empreinte !== attendu.empreinte) {
    signaler(
      `le pont embarqué (${enTete.empreinte.slice(0, 8)}…) n’est pas celui du dépôt (${attendu.empreinte.slice(0, 8)}…) : relance \`pnpm fiches:assembler --forcer\`, puis augmente la version du manifeste.`,
    )
  }
}

/**
 * Les blocs fixes (polices, feuille de style, plomberie) sont ceux du gabarit, octet pour octet : une
 * fiche n'y touche pas, ce qui lui est propre va dans `<style id="styles-bloc">` et `<script id="outils-bloc">`.
 */
function verifierBlocsFixes(
  html: string,
  attendus: ReadonlyMap<BlocFixe, string>,
  signaler: (message: string) => void,
): void {
  for (const [id, attendu] of attendus) {
    const contenu = contenuDuBloc(html, id)
    if (contenu === undefined) {
      signaler(
        `le bloc fixe id="${id}" du gabarit manque : reprends ses balises, relance \`pnpm fiches:assembler --forcer\`, puis augmente la version du manifeste.`,
      )
    } else if (contenu !== attendu) {
      signaler(
        `le bloc fixe id="${id}" n’est pas celui du gabarit : ce qui est propre à la fiche va dans <style id="styles-bloc"> ou <script id="outils-bloc"> ; relance \`pnpm fiches:assembler --forcer\`, puis augmente la version du manifeste.`,
      )
    }
  }
}

/** Les types de `<script>` que le navigateur exécute comme un script classique ; tout autre type est une donnée (JSON, texte). */
const TYPES_DE_SCRIPT_EXECUTES = /^(|(text|application)\/(javascript|ecmascript))$/i

/**
 * Chaque `<script>` que la page exécute doit s'analyser : une seule erreur de syntaxe et le navigateur
 * jette le script entier, sans rien monter. B11 à B18 ont été livrées avec `const $` déclaré deux fois
 * dans `outils-bloc` (`$$` écrit `$` par un remplacement de texte) : aucun outil ne se montait, et
 * rien ne le disait. Le script est seulement analysé, jamais exécuté. Un `type="module"` n'est pas
 * analysé : le gabarit n'en a pas.
 */
function verifierSyntaxeDesScripts(html: string, signaler: (message: string) => void): void {
  let rang = 0
  for (const [, attributs = '', source = ''] of html.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
  )) {
    rang += 1
    const type = attributDe(`<script${attributs}>`, 'type') ?? ''
    if (!TYPES_DE_SCRIPT_EXECUTES.test(type.trim()) || source.trim() === '') continue
    try {
      new Script(source)
    } catch (erreur) {
      if (!(erreur instanceof SyntaxError)) throw erreur
      const id = attributDe(`<script${attributs}>`, 'id')
      const nom =
        id === undefined ? `le ${String(rang)}e <script> de la page` : `<script id="${id}">`
      signaler(
        `${nom} ne s’analyse pas (« ${erreur.message} ») : le navigateur ne l’exécute pas du tout, rien de ce qu’il porte ne se monte. Corrige l’erreur de syntaxe.`,
      )
    }
  }
}

/** Ce que `fiches:assembler --forcer` réécrit dans une fiche : les blocs fixes du gabarit et le pont. */
const BLOCS_REECRITS_A_L_ASSEMBLAGE: readonly string[] = [...BLOCS_FIXES, 'pont']

/**
 * La fiche sans ce qu'un réassemblage change : les blocs fixes et le pont vidés, la version du manifeste
 * ramenée à zéro. Deux fiches égales ainsi n'ont rien de différent à montrer à l'apprenant : la grille
 * de la méthode n'a pas à se refaire entre elles.
 */
function sansCeQueLAssemblageReecrit(html: string): string {
  let resultat = html
  for (const id of BLOCS_REECRITS_A_L_ASSEMBLAGE) {
    resultat = remplacerLeContenuDuBloc(resultat, id, () => '')
  }
  return remplacerLeContenuDuBloc(resultat, 'bloc-manifest', (texte) => {
    try {
      const manifeste: unknown = JSON.parse(texte)
      if (typeof manifeste !== 'object' || manifeste === null) return texte
      return JSON.stringify({ ...manifeste, version: 0 })
    } catch {
      return texte
    }
  })
}

/** Le contenu d'un fichier facultatif, ou `undefined` s'il n'existe pas ; toute autre erreur remonte. */
async function lireSiPresent(chemin: string): Promise<string | undefined> {
  try {
    return await readFile(chemin, 'utf8')
  } catch (cause) {
    if ((cause as NodeJS.ErrnoException).code === 'ENOENT') return undefined
    throw cause
  }
}

/** Le gabarit d'une formation (`contenu/<formation>/gabarit/fiche.html`), ou `undefined` si elle n'en a pas. */
export function lireLeGabarit(
  dossierContenu: string,
  formation: string,
): Promise<string | undefined> {
  return lireSiPresent(join(dossierContenu, formation, 'gabarit', 'fiche.html'))
}

/**
 * Les règles de la méthode d'une formation (`methode/regles.json`), par identifiant. Sans ce fichier,
 * la formation n'exige pas de grille ; s'il ne se lit pas, un seul problème le dit pour la formation et
 * aucune grille n'est contrôlée : on ne juge pas les fiches à l'aune de règles qu'on ne lit pas.
 */
async function reglesDeLaMethode(
  dossierContenu: string,
  formation: string,
  signaler: (message: string) => void,
): Promise<ReadonlyMap<string, RegleDeLaMethode> | undefined> {
  const texte = await lireSiPresent(join(dossierContenu, formation, CHEMIN_REGLES))
  if (texte === undefined) return undefined
  const lecture = lireLesRegles(texte)
  if (!lecture.ok) {
    signaler(lecture.probleme)
    return undefined
  }
  return lecture.regles
}

export interface OptionsVerification {
  /** Le dossier `contenu/` du dépôt. */
  readonly dossierContenu: string
  /** Le code du pont construit (`packages/pont/dist/pont.js`), avec son en-tête ; absent, le pont embarqué n'est pas comparé. */
  readonly pont?: string
  /**
   * Le contenu d'une fiche à une révision de référence (la branche de base), ou `undefined` si elle
   * n'y existait pas. Sert à refuser un contenu modifié sans que la version du manifeste change, et
   * à exiger la grille de la méthode d'une fiche nouvelle ou modifiée.
   */
  readonly contenuDeReference?: (nom: string) => string | undefined
}

/**
 * Vérifie les fiches du dépôt comme l'API le fera au démarrage, mais avant la fusion :
 * une fiche refusée au démarrage arrêterait l'API en production.
 * Rend tous les problèmes d'un coup, un par ligne.
 */
export async function verifierLesFiches({
  dossierContenu,
  pont,
  contenuDeReference,
}: OptionsVerification): Promise<string[]> {
  const problemes: string[] = []
  const pontAttendu = pont === undefined ? undefined : enTeteDuPont(pont)
  if (pont !== undefined && pontAttendu === undefined) {
    throw new Error(
      'Le pont construit n’a pas d’en-tête « /*! janus-pont … */ » : reconstruis-le (`pnpm --filter @janus/pont build`).',
    )
  }
  const formations = (await readdir(dossierContenu, { withFileTypes: true }))
    .filter((entree) => entree.isDirectory())
    .map((entree) => entree.name)
    .sort()

  for (const formation of formations) {
    const fiches = await lireLesFiches(dossierContenu, formation)
    if (fiches.length === 0) continue
    const codes = codesDuCatalogue(
      JSON.parse(await readFile(join(dossierContenu, formation, 'catalogue.json'), 'utf8')),
    )
    const gabarit = await lireLeGabarit(dossierContenu, formation)
    const fixes = gabarit === undefined ? undefined : blocsFixes(gabarit)
    const regles = await reglesDeLaMethode(dossierContenu, formation, (message) =>
      problemes.push(`${formation}/${CHEMIN_REGLES} : ${message}`),
    )
    const vues = new Map<string, string>()
    for (const fiche of fiches) {
      const signaler = (message: string) => problemes.push(`${fiche.nom} : ${message}`)
      const taille = Buffer.byteLength(fiche.html, 'utf8')
      if (taille > TAILLE_MAX_FICHE) {
        signaler(
          `la fiche pèse ${(taille / 1_000_000).toFixed(1)} Mo, plus que les ${String(TAILLE_MAX_FICHE / 1_000_000)} Mo autorisés : allège les images et les sons embarqués en data:.`,
        )
      }
      if (fixes !== undefined) verifierBlocsFixes(fiche.html, fixes, signaler)
      verifierSyntaxeDesScripts(fiche.html, signaler)
      const embarque = pontEmbarque(fiche.html)
      if (embarque === undefined) {
        signaler('le pont de l’appli n’est pas dans la fiche : lance `pnpm fiches:assembler`.')
      }
      const texte = extraireManifeste(fiche.html)
      if (texte === undefined) {
        signaler('aucun manifeste (<script type="application/json" id="bloc-manifest">).')
        continue
      }
      let brut: unknown
      try {
        brut = JSON.parse(texte)
      } catch {
        signaler('le manifeste n’est pas du JSON valide.')
        continue
      }
      const resultat = validerManifeste(brut)
      if (!resultat.ok) {
        for (const { chemin, message } of resultat.problemes)
          signaler(chemin === '' ? message : `${chemin} : ${message}`)
        continue
      }
      const { bloc, version } = resultat.manifeste
      if (!fiche.nom.endsWith(`/${bloc}.html`)) {
        signaler(`le fichier doit s’appeler ${bloc}.html (le manifeste est celui de ${bloc}).`)
      }
      if (!codes.has(bloc)) {
        signaler(`le bloc ${bloc} n’est pas dans le catalogue de ${formation}.`)
      }
      const autre = vues.get(bloc)
      if (autre !== undefined) signaler(`le bloc ${bloc} a déjà sa fiche : ${autre}.`)
      vues.set(bloc, fiche.nom)
      if (embarque !== undefined && pontAttendu !== undefined) {
        verifierLePont(embarque, resultat.manifeste.pont, pontAttendu, signaler)
      }
      verifierTemplates(resultat.manifeste, fiche.html, signaler)
      verifierPratique(resultat.manifeste, fiche.html, signaler)
      verifierCoupsDePouce(fiche.html, signaler)
      verifierCeQuiRedonneLaReponse(resultat.manifeste, fiche.html, signaler)
      verifierErreursCritiques(resultat.manifeste, signaler)
      verifierAtelier(resultat.manifeste, signaler)
      // Les contrôles écrits après les leçons du B06 (7 novembre 2026) valent pour toute fiche nouvelle
      // ou reprise ; une fiche inchangée depuis la révision de référence attend sa prochaine PR, qui la
      // corrigera. Sans référence, tout est contrôlé (B01 et B03 ont été reprises pour les passer).
      const avant = contenuDeReference?.(fiche.nom)
      if (contenuDeReference === undefined || avant !== fiche.html) {
        verifierDemandes(resultat.manifeste, signaler)
        verifierExplicationsDesVariantes(resultat.manifeste, signaler)
        verifierOriginesDesExplications(resultat.manifeste, signaler)
        verifierReponseAvantLaQuestion(fiche.html, signaler)
      }
      verifierTablesEnGrille(resultat.manifeste, signaler)
      verifierOrdreDuCycle(resultat.manifeste, signaler)
      verifierAdressesExternes(fiche.html, signaler)
      verifierRenvoisAuxEssais(fiche.html, signaler)
      verifierRenvoisAuxCours(resultat.manifeste, fiche.html, codes, signaler)
      verifierCoulisses(resultat.manifeste, fiche.html, signaler)
      verifierTexteNu(fiche.html, signaler)
      verifierPresupposes(resultat.manifeste, fiche.html, signaler)
      verifierConsignesChargees(resultat.manifeste, fiche.html, signaler)
      verifierDonneesEnMots(resultat.manifeste, fiche.html, signaler)
      verifierSignesRedonnes(resultat.manifeste, fiche.html, signaler)
      verifierPrenoms(fiche.html, signaler)
      verifierDonneesALEcran(fiche.html, signaler)
      verifierAlignement(resultat.manifeste, fiche.html, signaler)

      if (regles !== undefined) {
        const grille = await lireSiPresent(
          join(dossierContenu, formation, DOSSIER_FICHES, nomDeLaGrille(bloc)),
        )
        if (grille !== undefined) {
          verifierGrille(grille, regles, resultat.manifeste, signaler)
          verifierCitationsDeLaGrille(grille, fiche.html, signaler)
          verifierComptesDeLaGrille(grille, resultat.manifeste, signaler)
        } else if (
          contenuDeReference !== undefined &&
          (avant === undefined ||
            sansCeQueLAssemblageReecrit(avant) !== sansCeQueLAssemblageReecrit(fiche.html))
        ) {
          // Nouvelle (pas de référence) ou modifiée : la grille se refait avec la fiche. Un simple
          // réassemblage (blocs fixes, pont, version) ne montre rien de neuf à l'apprenant : rien à
          // refaire. Sans référence (lancement local sans `--base`), on ne sait pas si la fiche a
          // changé : rien.
          signaler(
            `pas de grille de la méthode (${nomDeLaGrille(bloc)}) : une fiche nouvelle ou modifiée ne se fusionne pas sans sa grille, une ligne par règle de ${CHEMIN_REGLES} (« Concevoir une fiche » dans AGENTS.md).`,
          )
        }
      }
      if (avant !== undefined && avant !== fiche.html) {
        const ancienne = validerManifeste(JSON.parse(extraireManifeste(avant) ?? 'null'))
        if (ancienne.ok && ancienne.manifeste.version === version) {
          signaler(
            `le contenu a changé mais la version ${String(version)} du manifeste est la même : incrémente-la, sinon l’API refuse la fiche au démarrage.`,
          )
        }
        if (ancienne.ok)
          verifierIdentifiantsStables(ancienne.manifeste, resultat.manifeste, signaler)
      }
    }
  }
  return problemes
}

/** Le contenu d'un fichier du dépôt à une révision git, ou `undefined` s'il n'y existait pas. */
export function contenuGit(
  racineDepot: string,
  revision: string,
  chemin: string,
): string | undefined {
  try {
    return execFileSync('git', ['show', `${revision}:${chemin}`], {
      cwd: racineDepot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      maxBuffer: 64 * 1024 * 1024,
    })
  } catch {
    return undefined
  }
}
