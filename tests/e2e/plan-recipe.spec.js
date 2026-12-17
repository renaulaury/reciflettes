import { test, expect } from '@playwright/test'
import { mockMealDb } from './mocks.js'

// Vérifie dans un vrai navigateur 
// planifier une recette depuis sa fiche ajoute ses ingrédients à la liste de courses avec les bonnes qté, 
// planifier un repas depuis l'accueil via la rech le fait apparaître dans le planning.

// Avant chaque test : API mockée (navigateur vierge → localStorage vide)
test.beforeEach(async ({ page }) => {
  await mockMealDb(page)
})

// fiche recette > planif (date du jour) > liste de courses
test('planifier depuis la fiche recette ajoute les ingr à la liste de courses', async ({ page }) => {
  await page.goto('/recette/123')
  await expect(page.getByRole('heading', { name: 'Tartiflette', level: 1 })).toBeVisible()

  await page.getByRole('button', { name: 'Planifier cette recette' }).click()

  // on cible la modale pour ne pas confondre avec les boutons de la page
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('button', { name: 'Planifier', exact: true }).click()
  await expect(dialog).toBeHidden() // modale fermée après valid

  // nav via le header (pas page.goto) : garde le state sans recharger
  await page.getByRole('link', { name: 'Liste de courses' }).click()

  // 4 ingr, chacun avec le nom de la recette
  await expect(page.locator('.shopping__item')).toHaveCount(4)
  await expect(page.getByText('Tartiflette')).toHaveCount(4)

  // mesure découpée par parseMeasure : '200g' → 200 + 'g', '½' → 0.5
  await expect(page.getByLabel('Quantité de Lardons')).toHaveValue('200')
  await expect(page.getByLabel('Unité de Lardons')).toHaveValue('g')
  await expect(page.getByLabel('Quantité de Onion')).toHaveValue('0.5')
})

// accueil > modale + rech > choix recette + soir > planning
test('planifier depuis l\'accueil via la rech affiche le repas dans le planning', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Planifier un repas' }).click()

  const dialog = page.getByRole('dialog')
  await dialog.getByRole('searchbox').fill('tarti')

  // le select apparaît après debounce + réponse API (expect attend tout seul)
  // getByRole('combobox') = <select> (getByLabel exact échoue : le texte du label inclut les options)
  const recipeSelect = dialog.getByRole('combobox', { name: 'Recette', exact: true })
  await expect(recipeSelect).toBeVisible()
  await recipeSelect.selectOption({ label: 'Tartiflette' }) // pas la 1re de la liste
  await dialog.getByRole('combobox', { name: 'Repas' }).selectOption('Soir')

  await dialog.getByRole('button', { name: 'Planifier', exact: true }).click()
  await expect(dialog).toBeHidden()

  await page.getByRole('link', { name: 'Planning' }).click()

  // titre de l'event FullCalendar : `${meal} · ${name}`
  await expect(page.getByText('Soir · Tartiflette')).toBeVisible()
})
