# Centre Dentaire Oralys

Carte de visite numérique du Centre Dentaire Oralys. La page présente les coordonnées du cabinet, ses liens de contact, une galerie et les solutions dentaires proposées.

## Utilisation

Ouvrir `index.html` dans un navigateur. Pour lancer un serveur local avec Python, depuis le dossier du projet :

```powershell
python -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.

Tailwind CSS, Lucide, QRCode.js et les polices sont chargés depuis des CDN ; une connexion Internet est nécessaire pour ces ressources.

## Personnalisation

- Modifier les coordonnées et le lien de réservation dans `script.js`.
- Remplacer `logo.jpeg` et `couverture.jpeg` pour mettre à jour l’identité visuelle.
- Remplacer les images de `galerie/` et `solution/` en conservant leurs noms de fichiers.
- Les contrôles de sélection d’image affichent un aperçu temporaire dans le navigateur ; ils n’enregistrent pas les images sur le serveur.

## Structure du projet

```text
index.html       Structure et contenu de la page
styles.css       Styles personnalisés et animations
script.js        Configuration Tailwind et interactions
logo.jpeg        Logo du centre
couverture.jpeg  Photo de couverture
galerie/         Photos de la galerie du cabinet
solution/        Photos des solutions dentaires
```
