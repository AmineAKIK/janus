import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Catalogue } from '@janus/contrats'
import { describe, expect, it } from 'vitest'
import { verifierLesFiches } from './fiches.ts'

const racine = join(dirname(fileURLToPath(import.meta.url)), '../../../contenu')
const lire = (chemin: string): unknown => JSON.parse(readFileSync(join(racine, chemin), 'utf8'))

describe('catalogues de contenu', () => {
  it('DWWM : la formation et ses modules sont valides', () => {
    const catalogue = Catalogue.parse(lire('dwwm/catalogue.json'))

    expect(catalogue.formation.code).toBe('DWWM')
    expect(catalogue.modules.map((m) => [m.code, m.titre])).toEqual([
      ['M1', 'Écosystème et outils du développeur'],
      ['M2', 'Introduction à la programmation'],
    ])
  })

  it('DWWM : le module 1 est importé, avec ses 18 blocs B01 à B18 en 4 parties dans l’ordre, sans doublon', () => {
    const catalogue = Catalogue.parse(lire('dwwm/catalogue.json'))
    const [premier] = catalogue.modules

    expect(premier?.importe).toBe(true)
    if (premier?.importe !== true) return
    const blocs = premier.parties.flatMap((partie) => partie.blocs)
    expect(blocs).toEqual(
      Array.from({ length: 18 }, (_, i) => `B${String(i + 1).padStart(2, '0')}`),
    )
    expect(premier.parties.map((partie) => partie.code)).toEqual(['P1', 'P2', 'P3', 'P4'])
    expect(premier.taches_reservees).toHaveLength(6)
  })

  it('DWWM : le module 2 est importé, avec ses 19 blocs B19 à B37 en 5 parties dans l’ordre, sans doublon', () => {
    const catalogue = Catalogue.parse(lire('dwwm/catalogue.json'))
    const second = catalogue.modules[1]

    expect(second?.importe).toBe(true)
    if (second?.importe !== true) return
    const blocs = second.parties.flatMap((partie) => partie.blocs)
    expect(blocs).toEqual(Array.from({ length: 19 }, (_, i) => `B${String(i + 19)}`))
    expect(second.parties.map((partie) => partie.code)).toEqual(['P1', 'P2', 'P3', 'P4', 'P5'])
    expect(second.taches_reservees).toEqual([])
  })

  it('les fiches du dépôt passent la vérification', async () => {
    expect(await verifierLesFiches({ dossierContenu: racine })).toEqual([])
  }, 30_000)
})
