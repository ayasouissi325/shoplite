# ShopLite — Boutique en ligne (TP React & Redux Toolkit)

Application e-commerce front-end développée avec **React**, **Vite**, **React Router**, **Redux Toolkit** et **json-server** pour le TP **ShopLite** (coopérative d'artisans marocains : maroquinerie, céramique, textile, cosmétiques naturels).

---

## Installation et lancement

```bash
npm install
```

Lancer l'API simulée et l'application dans **deux terminaux** :

```bash
# Terminal 1 : API json-server sur http://localhost:3001 (délai 500 ms)
npm run api

# Terminal 2 : serveur de développement Vite
npm run dev
```

Pour tester l'annulation des requêtes rapides (`SL-104`) avec un délai de 2 secondes :

```bash
npm run api:slow
```

Tests unitaires (Vitest) et build de production :

```bash
npm test
npm run build
```

---

## Comptes de test et code promo

| Rôle | Email | Mot de passe |
| --- | --- | --- |
| **Admin** | `admin@shoplite.ma` | `admin1234` |
| **Client** | `salma@exemple.ma` | `client1234` |

- **Code promo actif** : `ETUDIANT10` (−10 %)
- **Code promo inactif** (pour tester l'erreur) : `SOLDES30`
- **Numéro de carte test valide (Luhn)** : `4532015112830366`

---

## Base de données (`db.json`)

- **4 catégories** : Maroquinerie, Céramique, Textile, Cosmétiques
- **42 produits** artisanaux (prix en centimes entiers, dont **4 en rupture de stock**)
- **2 utilisateurs** (client + admin) et **2 codes promo**

---

## Tickets réalisés

### Sprint 1 — Fondations et catalogue
- **SL-101** : Routage React Router complet (`Layout`, `Header`, `Footer`, `Outlet`, `NavLink` actif, titre d'onglet dynamique, scroll en haut, page 404).
- **SL-102** : Bibliothèque UI générique (`components/ui`, sans Redux ni routeur) + page `/dev/ui`.
- **SL-103** : Store Redux Toolkit, `productsSlice`, thunk `fetchProduits`, 12 `Skeleton` au chargement, `ErrorMessage` avec « Réessayer », grille responsive 1/2/3/4 colonnes, pagination via `X-Total-Count`.
- **SL-104** : `SearchBar` dans le header, filtres complets (catégorie, prix min/max, note min, en stock), tri, synchronisation URL (`useSearchParams`), retour page 1 au changement de filtre, annulation des requêtes (`promesse.abort()`), état vide + bouton « Réinitialiser les filtres ».

### Sprint 2 — Fiche produit et panier
- **SL-201** : Fiche produit avec galerie miniatures, fil d'Ariane cliquable, `QuantitySelector` borné par le stock restant, messages de stock, 4 produits similaires, page « Produit introuvable » sur `/produits/9999`.
- **SL-202** : `cartSlice`, sélecteurs mémorisés `createSelector` (`cartSelectors.js`), livraison gratuite dès 500,00 MAD sinon 35,00 MAD (gratuite si vide), **tests unitaires Vitest** (`cartSlice.test.js` : 9 tests reducer + 5 tests sélecteurs + 2 tests utilitaires).
- **SL-203** : Page panier fidèle à la maquette 3, `ConfirmDialog` à la suppression ou `−` à 1, `EmptyState`, thunk `verifierCodePromo`, message « Plus que X MAD pour la livraison gratuite ».
- **SL-204** : Badge `CartIcon` (masqué à 0, `99+` au-delà), `ToastContainer` empilable (3 s, `nanoid`), `CartDrawer` latéral (Échap + clic fond), état dans `uiSlice`.
- **SL-205** : Persistance `localStorage` (`preloadedState` + `store.subscribe`, résistant au JSON corrompu) + `favoritesSlice` et page `/favoris` avec « Tout ajouter au panier ».

### Sprint 3 — Compte client et commande
- **SL-301** : Inscription et connexion (`authSlice`, validation champ par champ, refus email dupliqué, `UserMenu`, déconnexion conservant le panier, **mot de passe jamais stocké dans Redux ni `localStorage`**).
- **SL-302** : `ProtectedRoute` (mémorisation de `state.from`), `AdminRoute` (toast « Accès réservé »), redirection `/commande` → `/panier` si panier vide.
- **SL-303** : Tunnel de commande 3 étapes avec `Stepper` (livraison avec villes marocaines / CP 5 chiffres / tél `0[5-7]XXXXXXXX`, paiement à la livraison ou carte validée par **Luhn** sans jamais envoyer ni stocker les données bancaires).
- **SL-304** : Thunk `passerCommande` (revérification du stock serveur, ajustement automatique en cas de rupture, `POST /orders` avec copie titre/prix, `PATCH /products/:id`, vidage panier, redirection confirmation).
- **SL-305** : Page `/compte` et historique `/compte/commandes` (`OrderCard` dépliable, `OrderStatusBadge`, « Commander à nouveau »).

### Sprint 4 — Administration et finitions
- **SL-401** : CRUD produits admin (`ProductTable` recherchable/triable/stock `< 5` en rouge, `ProductForm` réutilisable avec conversion MAD ↔ centimes, suppression avec `ConfirmDialog`).
- **SL-402** : Gestion des commandes (filtre statut, transition de statut, remise en stock automatique lors d'une annulation) + tableau de bord `/admin` avec 4 `StatCard` calculées par sélecteurs (`selectAdminStats`).
- **SL-403** : Responsive 375 px (menu burger, panneau latéral filtres sur mobile) et accessibilité (liens d'évitement, `alt`, labels ARIA, focus visible, navigation clavier).

---

## Flux Redux à expliquer en soutenance (« Ajouter au panier »)

1. **Composant** (`src/features/products/ProductCard.jsx`) : l'utilisateur clique sur « Ajouter », appelant `dispatch(ajouterAuPanier({ produit, quantite: 1 }))`.
2. **Action** (`cartSlice.js`) : `createSlice` génère l'objet `{ type: "cart/ajouterAuPanier", payload: { produit, quantite: 1 } }`.
3. **Reducer** (`cartSlice.js`) : via Immer, il vérifie le stock et soit incrémente la ligne existante, soit ajoute une nouvelle ligne bornée au stock.
4. **Store** (`src/app/store.js`) : enregistre le nouvel état immuable et déclenche `store.subscribe` pour persister `{ cart, auth, favorites }` dans `localStorage`.
5. **Sélecteur** (`cartSelectors.js`) : `selectNombreArticles` (mémorisé avec `createSelector`) recalcule la somme des quantités.
6. **Nouveau rendu** (`CartIcon.jsx`) : `useSelector(selectNombreArticles)` détecte le changement de valeur et met à jour le badge instantanément.

---

## Choix techniques principaux

- **Prix en centimes (entiers)** : tous les calculs monétaires évitent les flottants ; le formatage `Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" })` n'a lieu qu'à l'affichage (`src/utils/formatPrix.js`).
- **Séparation des responsabilités** : `components/ui` ne dépend ni de Redux ni du routeur ; `pages` assemble les composants ; les appels API passent uniquement par des thunks `createAsyncThunk` et `src/app/api.js`.
- **Aucune valeur dérivée stockée** : sous-total, livraison, remise, total, nombre d'articles et stats admin sont calculés par sélecteurs mémorisés.
- **Variables CSS & CSS Modules** : toutes les couleurs et espacements respectent la charte graphique dans `src/styles/variables.css`.
