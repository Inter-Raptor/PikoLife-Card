# PikoLife HACS

Adopte un dinosaure, un chaton ou un capybara en 3D sur ton tableau de bord Home Assistant. La carte et le jeu s’installent ensemble. Choisis la sauvegarde, le format et la télécommande depuis l’éditeur graphique.

[Voir le jeu et ses collections](https://github.com/Inter-Raptor/PikoLife) · [Essayer dans le navigateur](https://pikolife.atomicporpoise64.chatgpt.site)

![Piko fait coucou](https://raw.githubusercontent.com/Inter-Raptor/PikoLife/028cb62054231a6eaa8ad7a60f1f9cd429655a73/images/PikoLife.gif)

## Français

PikoLife parle français, anglais, espagnol et allemand. Choisis un drapeau à l’adoption ou ouvre Menu → Profil → Langue. La carte vérifie les nouvelles versions de ce dépôt et peut signaler une mise à jour par un point rouge. Installe la mise à jour dans HACS puis actualise le tableau de bord. Exporte ta partie avant et garde ton entrée Texte actuelle.

## English

Choose French, English, Spanish or German at adoption or under Menu → Profile → Language. Export a backup, update the card in HACS and refresh your dashboard. Keep your existing Text helper. Daily release checks can be disabled under Profile → Updates.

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
