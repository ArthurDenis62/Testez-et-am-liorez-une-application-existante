# Synthèse projet – Présentation & livrables

Date : 06/03/2026

## 1) Ce qu’il fallait faire et statut

| Exigence | Statut | Détail |
|---|---|---|
| 1. Analyser les tests existants | ✅ Fait | Audit backend + frontend réalisé |
| 2. Rédiger un plan de tests | ✅ Fait | Document `TEST_PLAN.md` créé |
| 3. Implémenter tests backend (unitaires/intégration) | ✅ Fait | Tests service + controller ajoutés/mis à jour |
| 4. Implémenter tests frontend (Jest) | ✅ Fait | Tests services, composants, guard, interceptor |
| 5. Mettre en place tests E2E (Cypress) | ✅ Fait | Config Cypress + scénario auth/students |
| 6. Exécuter tests et couverture | ✅ Fait | Résultats backend/frontend/E2E validés |

## 2) Preuves de validation

- Backend : tests passés (24/24), couverture agrégée ~ **86.52% instructions** / **84.47% lignes**.
- Frontend (Jest) : **10 suites passées**, **31 tests passés**.
- Frontend couverture : ~ **93.54% statements**, **81.39% functions**, **92.96% lines**.
- E2E Cypress : **2/2 tests passés**.

## 3) Commandes à utiliser pour une présentation (démo)

> Ouvrir **2 terminaux** minimum (backend + frontend).

### Terminal 1 – Backend
```powershell
Set-Location "E:\Formation\Architect Logiciel\Projet 2\Exercice\EtuBibliotheque\backend"
.\mvnw.cmd spring-boot:run
```

### Terminal 2 – Frontend
```powershell
Set-Location "E:\Formation\Architect Logiciel\Projet 2\Exercice\EtuBibliotheque\frontend"
npm install
npm start
```

### URLs de démo
- Frontend : http://localhost:4200
- Backend API : http://localhost:8080

## 4) Commandes de tests à relancer avant soutenance

### Backend
```powershell
Set-Location "E:\Formation\Architect Logiciel\Projet 2\Exercice\EtuBibliotheque\backend"
.\mvnw.cmd test
```

### Backend + couverture JaCoCo
```powershell
Set-Location "E:\Formation\Architect Logiciel\Projet 2\Exercice\EtuBibliotheque\backend"
.\mvnw.cmd clean verify jacoco:report
```

### Frontend tests (Jest)
```powershell
Set-Location "E:\Formation\Architect Logiciel\Projet 2\Exercice\EtuBibliotheque\frontend"
npm test
```

### Frontend tests + couverture
```powershell
Set-Location "E:\Formation\Architect Logiciel\Projet 2\Exercice\EtuBibliotheque\frontend"
npm test -- --coverage
```

### E2E Cypress
```powershell
Set-Location "E:\Formation\Architect Logiciel\Projet 2\Exercice\EtuBibliotheque\frontend"
npm run e2e
```

## 5) Où récupérer les rapports

- Plan de test : `TEST_PLAN.md`
- Rapport couverture backend : `backend/target/site/jacoco/index.html`
- Rapport couverture frontend : `frontend/coverage/index.html`

## 6) Checklist livrables (avant envoi)

- [ ] Le projet compile et démarre (backend + frontend).
- [ ] Tous les tests passent sans erreur.
- [ ] Les 2 rapports de couverture sont générés et ouvrables en HTML.
- [ ] Le fichier `TEST_PLAN.md` est présent.
- [ ] Le fichier `LIVRABLES_PRESENTATION.md` (ce document) est présent.
- [ ] Le dépôt est propre (pas de fichiers temporaires inutiles).

## 7) Script “contrôle final”

```powershell
Set-Location "E:\Formation\Architect Logiciel\Projet 2\Exercice\EtuBibliotheque\backend"
.\mvnw.cmd clean verify jacoco:report

Set-Location "E:\Formation\Architect Logiciel\Projet 2\Exercice\EtuBibliotheque\frontend"
npm install
npm test -- --coverage
npm run e2e
```

---

Si tu suis ce document juste avant la soutenance, tu as tout le nécessaire : statut des exigences, commandes de démonstration, exécution des tests et génération des preuves pour les livrables.


Le projet est structuré en deux parties : un back-end Spring Boot qui expose les API d’authentification et de gestion des étudiants, et un front-end Angular qui consomme ces API via des services, protège les routes avec un guard et ajoute automatiquement le token JWT avec un interceptor. Le fonctionnement suit un flux simple : l’utilisateur s’inscrit ou se connecte, le token est stocké côté front, puis les écrans CRUD des étudiants appellent les endpoints sécurisés du back-end. Enfin, l’ensemble a été validé par des tests unitaires, d’intégration et E2E pour vérifier à la fois la logique métier, les API et les parcours utilisateur.