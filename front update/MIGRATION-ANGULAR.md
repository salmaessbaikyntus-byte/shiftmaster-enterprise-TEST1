# Migration React/Vite → Angular 19+

## Structure générée

- **`src/app/`** – Application Angular
  - `app.component.*` – Shell (sidebar, header, footer, router-outlet)
  - `app.config.ts` – Config (Router, HttpClient)
  - `app.routes.ts` – Routes (analytics, reporting)
  - `components/` – Composants métier
    - `shared/kpi-card/` – Carte KPI réutilisable
    - `analytics-view/` – Vue Analytics (KPIs, heatmap, what-if)
    - `reporting-view/` – Vue Reporting (génération, historique)
  - `core/utils/utils.ts` – `formatCurrency`, `formatPercent`
  - `models/report.types.ts` – Enums et interfaces Reporting
- **`src/assets/`** – Fichiers statiques
- **`src/styles.css`** – Styles globaux (Tailwind)
- **`src/index.html`** – Point d’entrée HTML
- **`src/main.ts`** – Bootstrap Angular
- **`angular.json`** – Config projet Angular
- **`tsconfig.json`** / **`tsconfig.app.json`** – TypeScript

## Lancer le projet

1. **Installer les dépendances** (depuis le dossier `front update`) :
   ```bash
   cd "front update"
   npm install
   ```

2. **Démarrer le serveur de développement** :
   ```bash
   ng serve
   ```
   ou, pour exposer sur le réseau et port 3000 :
   ```bash
   npm run dev
   ```
   (équivalent à `ng serve --port=3000 --host=0.0.0.0`)

3. **Ouvrir l’app** : http://localhost:4200 (ou http://localhost:3000 avec `npm run dev`)

## Commandes utiles

- **Build production** : `ng build` ou `npm run build`
- **Tests** : `ng test` ou `npm run test`
- **Lint** : `ng lint` ou `npm run lint`

## Correspondances React → Angular

| React | Angular |
|-------|---------|
| `useState` | `signal()` ou propriétés de classe |
| `useEffect` | `effect()` ou `ngOnInit()` |
| `*ngIf` / `*ngFor` | `@if` / `@for` (control flow) |
| `(click)` | `(click)` |
| `[prop]` | `[prop]` |
| Axios / fetch | `HttpClient` (injecté, déjà fourni dans `app.config`) |
| Composants .tsx | .ts + .html + .css (standalone) |

Les icônes Lucide ont été remplacées par des emojis/texte pour éviter une dépendance supplémentaire ; tu peux ajouter `ng-icons` ou Angular Material Icons plus tard.
