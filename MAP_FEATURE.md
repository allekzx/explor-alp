# Explor'Alp - Ajout de la Carte Interactive

## 🗺️ Fonctionnalité ajoutée

### Carte interactive avec Leaflet

L'écran d'accueil dispose maintenant d'une **carte interactive** affichant toutes les activités avec leurs localisations géographiques.

## ✨ Caractéristiques

### 1. Toggle Vue Liste / Vue Carte
- Boutons de bascule élégants en haut de la section activités
- Icône liste (☰) et icône carte (🗺️)
- Transition fluide entre les deux vues
- État actif visuellement distinct (fond blanc + couleur verte)

### 2. Carte Interactive (Leaflet)
- **Tuiles OpenStreetMap** - Pas besoin d'API key
- **Marqueurs personnalisés** par catégorie :
  - 🥾 Randonnée : Vert forêt
  - 🍽️ Gastronomie : Orange
  - 🏛️ Patrimoine : Violet
  - 🧗 Aventure : Rouge
  - 🧘 Détente : Bleu cyan
  - 🎭 Culture : Rose
  - ⛷️ Ski : Bleu

### 3. Popups Interactives
Chaque marqueur affiche une popup avec :
- **Nom de l'activité**
- **Localisation** (📍)
- **Note** (⭐)
- **Prix** (ou "Gratuit")
- **Bouton "Voir plus"** (pour navigation future)

### 4. Fonctionnalités de la carte
- ✅ Zoom in/out
- ✅ Déplacement (pan)
- ✅ Scroll wheel zoom
- ✅ Marqueurs cliquables
- ✅ Popups avec informations
- ✅ Centrage sur Modane, Savoie (45.2, 6.7)

## 📦 Dépendances ajoutées

```json
{
  "leaflet": "^1.9.x",
  "react-leaflet": "^4.2.x",
  "@types/leaflet": "^1.9.x" (dev)
}
```

## 🎨 Composants créés

### MapView.tsx
```tsx
interface MapViewProps {
  activities: Activity[];
  center?: [number, number];
  zoom?: number;
}
```

**Fonctionnalités :**
- Affichage de la carte avec tuiles OSM
- Création de marqueurs personnalisés par catégorie
- Gestion des popups avec informations d'activité
- Responsive (400px desktop, 300px mobile)

### MapView.css
- Styles pour le conteneur de carte
- Styles pour les popups
- Override des styles Leaflet par défaut
- Responsive design

## 🔧 Modifications

### App.tsx
- Ajout de l'état `viewMode` ('list' | 'map')
- Boutons de toggle entre les vues
- Rendu conditionnel de MapView ou ActivityGrid
- Import de MapView

### App.css
- Styles pour `.view-toggle`
- Styles pour `.toggle-btn`
- Mise à jour de `.activities-header` (flexbox)
- Correction du bouton catégorie actif (couleur solide)

## 🎯 Utilisation

```tsx
// Vue liste par défaut
const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

// Basculer vers la carte
<button onClick={() => setViewMode('map')}>
  Vue carte
</button>

// Afficher la carte
{viewMode === 'map' && (
  <MapView activities={filteredActivities} />
)}
```

## 📍 Données géographiques

Toutes les activités dans `mockData.ts` ont des coordonnées GPS :

```typescript
coordinates: {
  lat: 45.2833,  // Latitude
  lng: 6.7167    // Longitude
}
```

**Zone couverte :** Vallée de la Maurienne (Modane, Savoie)

## 🎨 Design

### Marqueurs personnalisés
- SVG généré dynamiquement
- Couleur selon la catégorie
- Forme de pin avec cercle blanc au centre
- Taille : 32x40px
- Anchor point : bas du pin

### Popups
- Fond blanc
- Border radius arrondi
- Ombre portée
- Bouton vert "Voir plus"
- Informations essentielles

## ✅ Tests effectués

- [x] Affichage de la carte
- [x] Marqueurs visibles pour toutes les activités
- [x] Popups cliquables
- [x] Toggle entre liste et carte
- [x] Filtrage par catégorie (carte mise à jour)
- [x] Responsive mobile
- [x] Zoom et déplacement

## 🔄 Prochaines améliorations

1. **Clustering des marqueurs** - Grouper les marqueurs proches
2. **Itinéraire sur la carte** - Afficher le parcours
3. **Géolocalisation** - Centrer sur la position de l'utilisateur
4. **Directions** - Calculer l'itinéraire vers une activité
5. **Filtres sur la carte** - Afficher/masquer par catégorie
6. **Marqueur personnalisé** - Position de l'utilisateur

## 📱 Responsive

### Mobile (< 768px)
- Hauteur de carte : 300px
- Boutons de toggle plus petits
- Popups adaptées

### Desktop (> 768px)
- Hauteur de carte : 400px
- Contrôles de zoom visibles
- Popups plus grandes

## 🎉 Résultat

L'écran d'accueil est maintenant **complet** avec :
- ✅ Météo du jour
- ✅ Filtres de catégories
- ✅ Vue liste des activités
- ✅ **Vue carte interactive** 🗺️
- ✅ Toggle entre les vues
- ✅ CTA pour générer un itinéraire
- ✅ Navigation mobile

---

**Ajouté le** : 25 novembre 2025
