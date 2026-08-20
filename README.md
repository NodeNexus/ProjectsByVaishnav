# Portfolio of Vaishnav Balpande

The source of **[projectsbyvaish.onrender.com](https://projectsbyvaish.onrender.com)**: embedded systems, robotics and applied AI projects, patents, and a guide to the sensors and boards behind them.

![Start of the portfolio on a desktop and on a phone](docs/preview.jpg)

Every project also has a page of its own: **[nodenexus.github.io/NodeNexus](https://nodenexus.github.io/NodeNexus/)**.

Built with React, TypeScript, Vite and Tailwind CSS. There is no server: the page loads its texts from one file and the numbers from the GitHub API.

## Run it

You need Node.js 22 or newer.

```bash
git clone https://github.com/NodeNexus/ProjectsByVaishnav.git
cd ProjectsByVaishnav
npm install
npm run dev
```

`npm run build` writes the finished site to `dist/`.

## Where the content comes from

| Content | Source |
|---|---|
| Name, texts, patents, timeline, skills, links | [public/config.json](public/config.json) |
| Which projects are shown, and in which order | `featuredProjects` in the same file |
| Title, summary, cover and highlights of a project | `projectInfo` in the same file |
| Stars, language, date and website of a project | GitHub API. If GitHub does not answer, the cards still work without these |
| Extra pictures of a project | `portfolio/portfolio.json` in that project's repository, if it exists |
| Sensors and boards | [src/data/hardware_details.ts](src/data/hardware_details.ts) |

The **Project Page** button of a project opens the website that is set for its repository on GitHub.

## Use it for yourself

1. Fork the repository.
2. Change `githubUsername`, the texts and the lists in `public/config.json`.
3. Replace `public/resume.pdf`, `public/og.png` and the covers in `public/images/covers/`.
4. Change the title and the description in `index.html`.

## Edit it in the browser

`/admin` changes `config.json` and the hardware list through the GitHub API and commits them. It asks for a [personal access token](https://github.com/settings/personal-access-tokens) with write access to the contents of this one repository. The token stays in the browser tab and goes only to GitHub.

## Publish it

[render.yaml](render.yaml) describes the site for [Render](https://render.com): create a Blueprint there, choose the repository, and every push to `main` goes online by itself. Any other static host works too, as long as it answers unknown addresses with `index.html`.

## License

[MIT](LICENSE)
