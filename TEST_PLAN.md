# Plan de tests

## 1) Back-end

### 1.1 Tests unitaires (services)

- **UserService.register**
  - Entrée: utilisateur `null` → Sortie attendue: `IllegalArgumentException`.
  - Entrée: login déjà existant (casse différente) → Sortie attendue: `IllegalArgumentException`.
  - Entrée: utilisateur valide → Sortie attendue: `password` encodé, utilisateur sauvegardé.
- **UserService.login**
  - Entrée: login/password valides → Sortie attendue: JWT non vide.
  - Entrée: login inconnu → Sortie attendue: `IllegalArgumentException`.
  - Entrée: mot de passe invalide → Sortie attendue: `IllegalArgumentException`.
- **StudentService**
  - `create`: DTO valide → étudiant sauvegardé + DTO de réponse.
  - `findById`: id inexistant → `IllegalArgumentException`.
  - `update`: id inexistant → `IllegalArgumentException`.
  - `delete`: id inexistant → `IllegalArgumentException`.

### 1.2 Tests d’intégration (controllers)

- **UserController**
  - `POST /api/register` sans champs obligatoires → `400`.
  - `POST /api/register` avec login déjà existant → `400`.
  - `POST /api/register` valide → `201`.
  - `POST /api/login` valide → `200` + token en texte.
- **StudentController**
  - Accès sans token (`GET /api/students`) → `401`.
  - Flux authentifié :
    - `POST /api/students` valide → `201`.
    - `GET /api/students` → `200` + liste.
    - `GET /api/students/{id}` → `200`.
    - `PUT /api/students/{id}` valide → `200`.
    - `DELETE /api/students/{id}` → `204`.

## 2) Front-end

### 2.1 Tests unitaires/integration Jest (services + composants)

- **Services**
  - `UserService.register` appelle `POST /api/register`.
  - `UserService.login` appelle `POST /api/login` et retourne une réponse texte.
  - `StudentService.getAll/getById/create/update/delete` appelle les endpoints attendus.
- **Composants**
  - `RegisterComponent`:
    - formulaire invalide → aucun appel API.
    - succès register → pas d’erreur affichée.
    - erreur `status=0` → message backend indisponible affiché.
  - `LoginComponent`:
    - succès login → token stocké + navigation `/students`.
    - erreur login → message d’erreur affiché.
  - `StudentListComponent`:
    - chargement initial → étudiants affichés.
    - suppression → appel delete puis rechargement.

## 3) E2E Front-end (Cypress)

- **Auth**
  - Register + Login (API mockée avec `cy.intercept`) → navigation vers écrans protégés.
- **CRUD étudiants**
  - Liste chargée (mock GET).
  - Création depuis formulaire (mock POST).
  - Détail affiché (mock GET by id).
  - Modification (mock PUT).
  - Suppression (mock DELETE).

## 4) Seuils de couverture cibles

- Back-end: **>= 80 %**.
- Front-end (Jest): **>= 80 %**.
- E2E: couverture fonctionnelle des écrans CRUD + auth.
