# README pas vide

**Reciflettes** : une appli React pour chercher des recettes, planifier ses repas et générer la liste de courses de la semaine.

Les recettes viennent de l'API gratuite [TheMealDB](https://www.themealdb.com/api.php).

## Fonctionnalités

- **Accueil** (`/`) : recherche de recettes par nom (avec debounce) ou navigation par catégorie.
- **Fiche recette** (`/recette/:id`) : ingrédients, instructions, et bouton pour planifier le repas.
- **Planning** (`/planning`) : calendrier mensuel/hebdo (FullCalendar).
  - clic sur un jour → planifier un repas
  - clic sur un repas → détail + suppression
  - glisser-déposer → changement de date
- **Liste de courses** (`/courses`) : ingrédients des repas de la semaine en cours, groupés par jour.
  - quantité, unité et date modifiables, suppression ligne par ligne
  - les mesures TheMealDB (« 1 1/2 cups », « 200g », « ½ »…) sont découpées en quantité + unité
- **Synchro planning ↔ courses** : déplacer un repas déplace ses ingrédients, le supprimer les retire de la liste.
- Données sauvegardées dans le `localStorage` (rien à configurer, pas de compte).

## Stack

| Rôle | Outil |
| --- | --- |
| UI | React 19 |
| Build / dev server | Vite |
| Routing | React Router |
| Appels API + cache | TanStack Query (+ devtools en dev) |
| État global persistant | Zustand (`persist` + `devtools`, pattern slices) |
| Calendrier | FullCalendar v7 (chargé en lazy) |
| Dates | Temporal (polyfill) |
| Lint | Oxlint |

## Installation

Prérequis : Node.js récent (Vite 8).

```bash
npm install
npm run dev       # serveur de dev
npm run build     # build de prod dans dist/
npm run preview   # sert le build
npm run lint      # oxlint
```

## Structure

```
src/
├── api/mealdb.js     # URLs TheMealDB, clés de cache et queryOptions TanStack
├── components/       # Header, cartes/grille de recettes, recherche, modale, formulaire de planning
├── hooks/            # useDebounce, useToggle
├── pages/            # Home, RecipeDetail, Planning, ShoppingList, NotFound
├── store/            # store Zustand : slices plannedRecipes + ingredients
├── utils/            # dates, ids, parsing des mesures
├── constants.js      # types de repas
├── App.jsx           # routes
└── main.jsx          # BrowserRouter + QueryClientProvider
```

