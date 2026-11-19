import { createId } from '../utils/id.js'
import { buildIngredients } from './ingredientsSlice.js'

// recettes planifiées
export const createPlannedRecipesSlice = (set) => ({
  plannedRecipes: [],  
  // Validation modale : recette + ingr en 1 seul set (1 re-render, 1 entrée DevTools)
  planRecipe: ({ mealId, name, date, meal, ingredients }) => {
    const planningId = createId() // id partagé : relie les ingr à leur repas planifié

    set((state) => ({
      plannedRecipes: [...state.plannedRecipes, { id: planningId, mealId, name, date, meal }],
      ingredients: [...state.ingredients, ...buildIngredients(planningId, date, ingredients)],
    }), false, 'plannedRecipes/planRecipe')

    return planningId
  },

  // Déplacement d'un repas dans le calendrier (+ date des ingr liés (planningId), qtés gardées)
  updatePlannedRecipeDate: (id, date) =>
    set((state) => ({
      plannedRecipes: state.plannedRecipes.map((recipe) => (recipe.id === id ? { ...recipe, date } : recipe)),
      ingredients: state.ingredients.map((item) => (item.planningId === id ? { ...item, date } : item)),
    }), false, 'plannedRecipes/updatePlannedRecipeDate'),

  // Del planification.
  // + del ingr liés (planningId)
  removePlannedRecipe: (id) =>
    set((state) => ({
      plannedRecipes: state.plannedRecipes.filter((recipe) => recipe.id !== id),
      ingredients: state.ingredients.filter((item) => item.planningId !== id),
    }), false, 'plannedRecipes/removePlannedRecipe'),
})
