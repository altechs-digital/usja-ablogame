# Union Sacrée des Jeunes d'Ablogamé (USJA)

Site associatif statique (HTML/CSS/JS, sans dépendance) présentant l'USJA :
association de jeunes du quartier d'Ablogamé à Lomé, engagée auprès des
enfants du quartier, des plus démunis (orphelinats) et au niveau national.

## Structure

```
index.html          Page principale
blog.html           Témoignages et articles
css/style.css        Feuille de style
js/main.js            Navigation mobile, galerie, animations
assets/images/        Photos et logo
```

## Développement local

Aucun outil de build requis. Pour prévisualiser :

```bash
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

## Ajouter un article au blog

Dans `blog.html`, remplacer le paragraphe `blog-empty` (premier article) puis
ajouter chaque nouvel article en tête de `blog-list` :

```html
<article class="blog-post">
  <h2>Titre</h2>
  <p class="blog-post__meta">Dr Prénom Nom, spécialité — intervention du JJ mois AAAA</p>
  <p>Texte.</p>
</article>
```

Avant publication : accord écrit de l'auteur, aucun patient identifiable,
accord des personnes (ou des parents) pour les photos.
