# 🏔️ Explor'Alp

Application mobile-first (PWA) pour générer des itinéraires touristiques personnalisés dans la région de Modane/Savoie.

![Explor'Alp](https://img.shields.io/badge/Version-1.0.0-green)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Vite](https://img.shields.io/badge/Vite-7-purple)

## 🎯 Objectif

Explor'Alp aide les touristes à découvrir les Alpes en générant des itinéraires personnalisés basés sur :
- 🌤️ La météo en temps réel
- 📍 La localisation (Modane/Savoie)
- ❤️ Les centres d'intérêt de l'utilisateur
- ⏱️ Le temps disponible
- 💰 Le budget

## ✨ Fonctionnalités

### Phase 1 (Actuelle) ✅
- [x] Affichage de la météo du jour
- [x] Liste de 10 activités variées
- [x] Filtrage par catégorie (7 catégories)
- [x] Interface responsive mobile-first
- [x] Design moderne avec thème clair
- [x] Navigation mobile (bottom nav)

### Phase 2 (À venir) 🔄
- [ ] Génération d'itinéraires personnalisés
- [ ] Préférences utilisateur
- [ ] Page de détails d'activité
- [ ] Carte interactive
- [ ] Système de favoris
- [ ] Mode hors ligne (PWA)

## 🎨 Design

### Palette de couleurs
- **Primaire** : Vert forêt `#2D7A4F`
- **Secondaire** : Bleu cyan `#0EA5E9`
- **Fond** : Blanc et gris clair
- **Texte** : Gris foncé

### Typographie
- **Titres** : Outfit (Google Fonts)
- **Texte** : Inter (Google Fonts)

### Composants
- Header sticky avec logo
- WeatherCard avec stats météo
- ActivityCard avec badges et ratings
- Bottom Navigation (mobile)
- Boutons verts et bleus
- Badges colorés

## 🚀 Installation

```bash
# Cloner le repository
git clone [url-du-repo]

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Ouvrir dans le navigateur
http://localhost:5173/
```

## 📁 Structure du projet

```
explor-alp/
├── src/
│   ├── components/          # Composants React
│   │   ├── Header.tsx
│   │   ├── WeatherCard.tsx
│   │   └── ActivityCard.tsx
│   ├── types/              # Types TypeScript
│   │   └── index.ts
│   ├── data/               # Données mockées
│   │   └── mockData.ts
│   ├── utils/              # Utilitaires
│   ├── hooks/              # Custom hooks
│   ├── App.tsx             # Composant principal
│   ├── App.css             # Styles de l'app
│   └── index.css           # Design system
├── public/                 # Assets statiques
├── DEVELOPMENT.md          # Documentation développement
├── DESIGN_UPDATE.md        # Documentation design
└── README.md              # Ce fichier
```

## 🎭 Catégories d'activités

1. 🥾 **Randonnée** - Sentiers et balades alpines
2. 🍽️ **Gastronomie** - Restaurants et dégustations
3. 🏛️ **Patrimoine** - Sites historiques
4. 🧗 **Aventure** - Sports et sensations fortes
5. 🧘 **Détente** - Spa et bien-être
6. 🎭 **Culture** - Musées et expositions
7. ⛷️ **Ski** - Sports d'hiver (à venir)

## 📊 Données mockées

L'application utilise actuellement des données mockées comprenant :
- 1 météo du jour
- 10 activités variées
- 1 itinéraire exemple

### Exemples d'activités
- Randonnée au Col de la Vanoise
- Dégustation de fromages savoyards
- Visite du Fort du Télégraphe
- Via Ferrata de la Norma
- Spa aux Thermes de Modane
- Parapente à Aussois

## 🛠️ Technologies

- **React 18** - Framework UI
- **TypeScript 5** - Typage statique
- **Vite 7** - Build tool
- **CSS Variables** - Design system
- **Google Fonts** - Typographie

## 📱 Responsive Design

L'application est optimisée pour :
- 📱 Mobile (320px - 768px)
- 💻 Tablet (768px - 1024px)
- 🖥️ Desktop (1024px+)

### Mobile-first
- Bottom navigation sur mobile
- Grille adaptative
- Touch-friendly
- Scroll horizontal pour les filtres

## 🎯 Prochaines étapes

### Court terme
1. Intégrer des images réelles
2. Ajouter boutons d'action sur les cartes
3. Implémenter la page de détails
4. Créer le générateur d'itinéraire

### Moyen terme
1. Intégrer une API météo réelle
2. Ajouter une carte interactive (Mapbox/Leaflet)
3. Système de favoris avec localStorage
4. Préférences utilisateur

### Long terme
1. Transformer en PWA
2. Mode hors ligne
3. Notifications push
4. Partage d'itinéraires
5. Système de réservation

## 🧪 Tests

```bash
# Lancer les tests (à venir)
npm test

# Build de production
npm run build

# Preview du build
npm run preview
```

## 📄 License

MIT

## 👥 Contributeurs

Développé avec ❤️ pour la découverte des Alpes

---

**Version** : 1.0.0  
**Dernière mise à jour** : 25 novembre 2025
