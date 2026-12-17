# Portfolio de Zidane Benlamlih

Ingénieur full stack Java à Montpellier. Ce portfolio présente mon parcours chez Kereval, mes compétences et trois projets autour de la santé et de la planification d’équipe.

[Portfolio en ligne](https://zidane3000.github.io/) · [LinkedIn](https://www.linkedin.com/in/zidane-ben-lamlih-11a381235) · [YourDoctor](https://github.com/zidane3000/YourDoctor)

## Développement local

Le projet utilise Next.js 16, React 19, TypeScript et Tailwind CSS 4. Il nécessite Node.js 22.18 ou supérieur et npm.

```sh
npm ci
npm run dev
```

Ouvrir [localhost:3000](http://localhost:3000). La compilation utilise Google Fonts.

## Publication

Après `npm run verify`, exécuter `npm run pages`. Le dossier `out/` contient le site statique à publier à la racine du [dépôt GitHub Pages](https://github.com/zidane3000/zidane3000.github.io), avec le fichier `.nojekyll` et la licence MIT. Conserver ce dépôt séparé du code source.

## Structure

- [Contenu](src/content) — présentation, expériences, projets et coordonnées.
- [Sections](src/components/sections) — composants de la page et bandeau animé des technologies.
- [Design](src/design/tokens.ts) — styles partagés.

Pour contrôler les types, le lint, les styles, les ancres, les durées et la compilation de production, lancer `npm run verify`.

## Crédits

Adapté du [portfolio de Sagar Shah](https://github.com/shahsagarm/sagarshah.dev) sous [licence MIT](LICENSE). La mise en page de l’accueil s’inspire du [portfolio de Meryem Berkaoui](https://github.com/meryemberkaoui/portfolio.dev).
