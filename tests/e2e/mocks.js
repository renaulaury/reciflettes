// Fichier importé de plan-recipe
// intercepte tous les appels à l'API TheMealDB pendant les tests e2e 
// renvoie de fausses recettes connues à l'avance (Tartiflette et Tarte flambée)

export const tartiflette = {
  idMeal: '123',
  strMeal: 'Tartiflette',
  strCategory: 'Pork',
  strArea: 'French',
  strMealThumb: '/logo.svg', // img locale, pas d'appel ext
  strInstructions: 'Cuire les pommes de terre, ajouter lardons et oignons, recouvrir de reblochon.',
  strYoutube: '',
  strIngredient1: 'Potatoes', strMeasure1: '1kg',
  strIngredient2: 'Lardons', strMeasure2: '200g',
  strIngredient3: 'Onion', strMeasure3: '½',
  strIngredient4: 'Reblochon', strMeasure4: '1',
}

// 2e recette : en 1re position de la rech pour obliger à choisir dans le select
export const tarteFlambee = {
  ...tartiflette,
  idMeal: '456',
  strMeal: 'Tarte flambée',
}

// Intercepte tous les appels à l'API (page.route) selon le endpoint
export async function mockMealDb(page) {
  await page.route('https://www.themealdb.com/api/json/v1/1/**', (route) => {
    const { pathname } = new URL(route.request().url())

    if (pathname.endsWith('/lookup.php')) return route.fulfill({ json: { meals: [tartiflette] } })
    if (pathname.endsWith('/search.php')) return route.fulfill({ json: { meals: [tarteFlambee, tartiflette] } })
    if (pathname.endsWith('/categories.php')) return route.fulfill({ json: { categories: [] } })
    return route.fulfill({ json: { meals: [] } }) // filter.php (accueil) : grille vide
  })
}
