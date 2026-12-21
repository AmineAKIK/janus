import { readdir, readFile } from 'node:fs/promises'
import { nouvelId, Reglages } from '@janus/contrats'
import { catalogueGraine, MANIFESTES_GRAINE, PLAN_GRAINE } from '@janus/contrats/demo'
import { instantEnMs } from '@janus/moteur'
import { eq } from 'drizzle-orm'
import type { Base } from '../base/base.ts'
import * as t from '../base/schema/index.ts'
import { DOSSIER_CONTENU } from '../contenu.ts'
import { creerHacheur } from '../domaines/auth/composition.ts'
import { extraireManifeste, monterImportation } from '../domaines/catalogue/composition.ts'
import { lireLesFiches } from '../fiches.ts'
import type { Horloge } from '../horloge.ts'

/** Le compte de la démo : la suite de contrat s'y connecte comme elle le fait sur le faux serveur. */
const UTILISATEUR_BANC = 'amine'
const MOT_DE_PASSE_BANC = 'demo-janus'

const FICHE_MODELE = new URL('../../../web/public/fiches/demo/fiche-demo.html', import.meta.url)
/** La bibliothèque de la fiche (`pnpm --filter @janus/pont build`) : le navigateur en a besoin pour parler à l'appli. */
const PONT = new URL('../../../../packages/pont/dist/pont.js', import.meta.url)
const BALISE_PONT = '<script id="pont"></script>'

/** La fiche de démonstration, avec le manifeste d'un autre bloc. */
function ficheDuBloc(modele: string, manifeste: unknown, pont: string): string {
  const json = JSON.stringify(manifeste).replaceAll('<', '\\u003c')
  const avecPont = modele.replace(
    BALISE_PONT,
    () => `<script id="pont">${pont.replaceAll('</script', '<\\/script')}</script>`,
  )
  return avecPont.replace(
    /(<script\b[^>]*\bid="manifeste"[^>]*>)[\s\S]*?(<\/script>)/,
    (_, ouverture: string, fermeture: string) => `${ouverture}${json}${fermeture}`,
  )
}

/** Le code du bloc d'une fiche du dépôt, lu dans son manifeste ; `undefined` si elle n'en a pas. */
function codeDuBloc(html: string): string | undefined {
  const texte = extraireManifeste(html)
  if (texte === undefined) return undefined
  const manifeste: unknown = JSON.parse(texte)
  return typeof manifeste === 'object' && manifeste !== null && 'bloc' in manifeste
    ? String(manifeste.bloc)
    : undefined
}

/**
 * Remplit une base neuve comme la graine de la démo : la formation et ses 20 blocs, une fiche par
 * bloc, et le compte `amine`. Puis importe les fiches du dépôt (`contenu/<formation>/fiches/`) : pour un
 * bloc de la graine, leur version, plus haute, devient celle que l'appli sert ; un bloc hors de la
 * graine est rangé dans un module de plus. Les parcours de la CI jouent ainsi les vraies fiches. Sans effet si le compte
 * existe déjà.
 */
export async function planterLaGraine(base: Base, horloge: Horloge, dossierFiches: string) {
  const existant = await base.db
    .select({ id: t.users.id })
    .from(t.users)
    .where(eq(t.users.nomUtilisateur, UTILISATEUR_BANC))
  if (existant.length > 0) return
  const maintenant = horloge.maintenant()
  await base.db.insert(t.users).values({
    id: nouvelId(instantEnMs(maintenant)),
    nomUtilisateur: UTILISATEUR_BANC,
    motDePasseHash: await creerHacheur(4).hacher(MOT_DE_PASSE_BANC),
    reglages: Reglages.parse({}),
    creeLe: maintenant,
  })
  const importation = monterImportation(base, horloge, dossierFiches)
  const formations = (await readdir(DOSSIER_CONTENU, { withFileTypes: true }))
    .filter((entree) => entree.isDirectory())
    .map((entree) => entree.name)
    .sort()
  const fichesDuDepot: { code: string; html: string }[] = []
  for (const formation of formations) {
    for (const fiche of await lireLesFiches(DOSSIER_CONTENU, formation)) {
      const code = codeDuBloc(fiche.html)
      if (code !== undefined) fichesDuDepot.push({ code, html: fiche.html })
    }
  }
  // Une fiche du dépôt dont le bloc n'est pas dans la graine (le module 2 et les suivants) est rangée
  // dans un module de plus, pour que les parcours de la CI la jouent comme les autres.
  const codes = new Set(PLAN_GRAINE.map(({ code }) => code))
  const horsGraine = fichesDuDepot.map(({ code }) => code).filter((code) => !codes.has(code))
  const catalogue = catalogueGraine()
  if (horsGraine.length > 0) {
    catalogue.modules.push({
      code: 'M5',
      titre: 'Blocs du dépôt hors de la graine',
      description: 'Les fiches du dépôt dont le bloc n’est pas dans la graine de la démo.',
      ordre: 5,
      importe: true,
      taches_reservees: [],
      parties: [{ code: 'P1', titre: 'Blocs du dépôt', blocs: horsGraine }],
    })
  }
  await importation.importerCatalogue(catalogue)
  const modele = await readFile(FICHE_MODELE, 'utf8')
  const pont = await readFile(PONT, 'utf8')
  for (const { code } of PLAN_GRAINE) {
    await importation.importerFiche(ficheDuBloc(modele, MANIFESTES_GRAINE[code], pont))
  }
  for (const fiche of fichesDuDepot) await importation.importerFiche(fiche.html)
}
