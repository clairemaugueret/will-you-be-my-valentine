# 💕 Will You Be My Valentine?

Une carte interactive de Saint-Valentin avec un bouton "NON" qui esquive et finit par se faire absorber par le "OUI".

## 🎯 Concept

Une expérience web ludique où l'utilisateur tente de cliquer sur "NON" mais le bouton :

1. **Esquive** le curseur (desktop) ou le toucher (mobile)
2. **Réagit progressivement** : texte qui change, taille qui diminue, emojis de panique
3. **Fusionne** avec le bouton "OUI" après 7 tentatives
4. Le bouton "OUI" **pulse et brille** pour attirer l'attention
5. Au clic sur "OUI" : écran de célébration avec confettis

## ✨ Fonctionnalités

- Bouton "NON" qui esquive le curseur et le toucher
- Animations progressives (texte, taille, opacité)
- Effet de fusion spectaculaire avec ondes de choc
- Cœurs flottants en arrière-plan
- Pluie de confettis à la célébration
- Design responsive (mobile + desktop)
- Typographie soignée (Google Fonts)

## 🛠️ Technologies

- **HTML5** - Structure sémantique
- **CSS3** - Animations, gradients, flexbox
- **JavaScript** (Vanilla) - Logique d'interaction, manipulation du DOM
- **Google Fonts** - Fraunces + Tenor Sans

## 📁 Structure du projet

```
will-you-be-my-valentine/
├── index.html          # Page principale
├── style.css           # Styles et animations
├── script.js           # Logique interactive
├── assets/
│   └── yay.gif         # GIF de célébration
└── README.md           # Documentation
```

## 🚀 Déploiement

Le site est déployé sur : **[will-you-be-my-valentine-ten-delta.vercel.app](https://will-you-be-my-valentine-ten-delta.vercel.app/)**

### Déployer localement

```bash
# Cloner le repo
git clone https://github.com/ton-username/will-you-be-my-valentine.git

# Ouvrir dans le navigateur
# Ouvrir index.html directement ou utiliser un serveur local :
npx serve .
```

## 📱 Compatibilité

- ✅ Chrome, Firefox, Safari, Edge (dernières versions)
- ✅ iOS Safari, Chrome Mobile
- ✅ Android Chrome

## 🎨 Personnalisation

### Via l'URL (recommandé)

Ajoute des paramètres à l'URL pour personnaliser dynamiquement :

| Paramètre | Valeurs   | Description                  |
| --------- | --------- | ---------------------------- |
| `prenom`  | Texte     | Prénom du destinataire       |
| `genre`   | `m` / `f` | Genre (Valentin / Valentine) |

**Exemples :**

```
https://ton-site.com/?prenom=Marie&genre=f
→ "Marie, veux-tu être ma Valentine ?"

https://ton-site.com/?prenom=Lucas&genre=m
→ "Lucas, veux-tu être mon Valentin ?"

https://ton-site.com/
→ "Toi, veux-tu être mon/ma Valentin·e ?" (sans prénom et neutre par défaut)

https://ton-site.com/?prenom=Alex
→ "Alex, veux-tu être mon/ma Valentin·e ?" (ajout du prénom mais neutre par défaut)

https://ton-site.com/?genre=f
→ "Toi, veux-tu être ma Valentine ?" (sans prénom mais genré)
```

### Via le code

Tu peux aussi modifier directement dans `index.html` :

```html
<!-- Prénom du destinataire -->
<span class="name" id="recipientName">Toi,</span>

<!-- Genre : "mon Valentin", "ma Valentine" ou "mon/ma Valentin·e" -->
<span id="valentineLabel">mon/ma Valentin·e</span>
```

## 📄 Licence

Le code de ce projet est distribué sous licence MIT : voir le fichier [LICENSE](LICENSE).

Le GIF `assets/yay.gif` ne fait pas partie de cette licence : il provient d'une source tierce et reste la propriété de ses ayants droit.

---

_Fait avec ❤️ pour la Saint-Valentin_
