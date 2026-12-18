# PikoLife HACS

Adopte un dinosaure, un chaton ou un capybara en 3D sur ton tableau de bord Home Assistant. La carte et le jeu s’installent ensemble. Choisis la sauvegarde, le format et la télécommande depuis l’éditeur graphique.

[Voir le jeu et ses collections](https://github.com/Inter-Raptor/PikoLife) · [Essayer dans le navigateur](https://pikolife.atomicporpoise64.chatgpt.site)

![Piko fait coucou](https://raw.githubusercontent.com/Inter-Raptor/PikoLife/028cb62054231a6eaa8ad7a60f1f9cd429655a73/images/PikoLife.gif)

## PikoLife 13.0.0 en quatre langues

| Langue | Changer de langue | Vérifier la version |
|---|---|---|
| 🇫🇷 Français | Menu → Profil → Langue | Profil → Mises à jour |
| 🇬🇧 English | Menu → Profile → Language | Profile → Updates |
| 🇪🇸 Español | Menú → Perfil → Idioma | Perfil → Actualizaciones |
| 🇩🇪 Deutsch | Menü → Profil → Sprache | Profil → Updates |

### 🇫🇷 Français
Choisis un drapeau à l’adoption ou ouvre **Menu → Profil → Langue**. Les soins, les collections, les mini-jeux et les messages s’adaptent à ta langue. Tu gardes ton animal et sa progression.

### 🇬🇧 English
Choose a flag when adopting your pet or go to **Menu → Profile → Language**. Care actions, collections, mini-games and messages are now available in English. Switching languages keeps your pet and progress.

### 🇪🇸 Español
Elige una bandera al adoptar a tu mascota o entra en **Menú → Perfil → Idioma**. Los cuidados, las colecciones, los minijuegos y los mensajes están disponibles en español. Cambiar de idioma conserva tu partida.

### 🇩🇪 Deutsch
Wähle bei der Adoption eine Flagge oder öffne **Menü → Profil → Sprache**. Pflege, Sammlungen, Minispiele und Nachrichten gibt es jetzt auf Deutsch. Dein Tier und dein Spielstand bleiben beim Sprachwechsel erhalten.

## HACS

- **FR** Exporte ta partie, mets à jour PikoLife dans HACS et actualise le tableau de bord. Garde la même entrée Texte.
- **EN** Export your save, update PikoLife in HACS and refresh your dashboard. Keep the same Text helper.
- **ES** Exporta tu partida, actualiza PikoLife en HACS y recarga el panel. Conserva el mismo ayudante de texto.
- **DE** Exportiere deinen Spielstand, aktualisiere PikoLife in HACS und lade das Dashboard neu. Behalte denselben Text-Helfer.

**Auto** · FR Vérification quotidienne sur GitHub · EN Daily GitHub check · ES Comprobación diaria en GitHub · DE Tägliche Prüfung auf GitHub.


**Tu as installé PikoLife avec Terminal & SSH ?** [Suis la procédure dédiée](https://github.com/Inter-Raptor/PikoLife/blob/main/MISE-A-JOUR.md). Les deux modes d’installation utilisent des sauvegardes distinctes par défaut.

## Installation avec HACS

1. Dans HACS, ouvre le menu **⋮ → Dépôts personnalisés**. Ajoute `https://github.com/Inter-Raptor/PikoLife-Card` dans la catégorie **Tableau de bord / Dashboard**.
2. Cherche **PikoLife**, télécharge la carte et actualise le navigateur. Si tu gères les ressources manuellement, ajoute le module JavaScript `/hacsfiles/PikoLife-Card/PikoLife-Card.js` une seule fois.
3. Dans **Paramètres → Appareils et services → Entrées**, crée une entrée **Texte** nommée **PikoLife HACS**. Minimum 0, maximum 255, sans valeur initiale. Vérifie son identifiant `input_text.pikolife_hacs`.
4. Modifie ton tableau de bord, clique sur **Ajouter une carte** puis choisis **PikoLife HACS**. Sélectionne ton entrée dédiée et le format souhaité. Enregistre.
5. Adopte un animal et fais un soin. Recharge la page pour vérifier que tu retrouves bien ta partie.

## Tu utilises déjà PikoLife ?

Garde ton installation et ton tableau de bord actuels. Cette carte possède son propre nom et utilise par défaut une entrée distincte. N’utilise aucune entrée servant à d’autres applications. Pour reprendre une copie de ta partie, exporte-la depuis **Profil**, puis choisis **Importer** sur l’écran d’adoption de la nouvelle carte. Les deux parties évoluent séparément. Si tu sélectionnes volontairement la même entrée Texte sur plusieurs cartes, la dernière sauvegarde l’emporte.

## Configuration facultative en YAML

```yaml
type: custom:pikolife-card
entity: input_text.pikolife_hacs
format: "1:1"
telecommande: false
```

Le format peut être carré (`1:1`), portrait (`1:2`), paysage (`2:1`) ou automatique (`auto`). En mode automatique la largeur de la carte détermine le format. Active la [télécommande](https://github.com/Inter-Raptor/PikoLife/blob/main/docs/domotique.md#5-relier-une-télécommande) sur un seul écran à la fois.

## Mise à jour et retrait

Exporte la partie avant une mise à jour. Pour désinstaller, retire uniquement les cartes de type `custom:pikolife-card` puis supprime ce téléchargement dans HACS. Conserve l’entrée Texte pour garder ta progression. Aucune modification du tableau de bord installé par Terminal & SSH n’est nécessaire.

## Développement

Version indépendante basée sur [PikoLife V13](https://github.com/Inter-Raptor/PikoLife/tree/v13.0.0). Lance `node tools/build-hacs.mjs` avec Node.js 20 ou plus récent pour produire `dist/PikoLife-Card.js`. Les fichiers sources sont locaux. Three.js et sa notice MIT sont intégrés dans le jeu. La validation HACS utilise la catégorie `plugin`.
