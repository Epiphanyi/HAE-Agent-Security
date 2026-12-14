# Interactive research explorer

Search papers and filter by HAE tier, topic, date, publication status, new additions and code availability. Switch to compact view or copy a record's BibTeX. No external API, analytics, framework or build dependency is required.

**[Open the live research explorer →](https://epiphanyi.github.io/HAE-Agent-Security/)**

## Preview locally

From the repository root:

```sh
python -m http.server 8000 --directory docs
```

Open [localhost:8000](http://localhost:8000). Directly opening `index.html` also loads the bundled data; a local server provides normal URL and clipboard behavior.

## GitHub Pages

The site is published from **main → /docs** at [epiphanyi.github.io/HAE-Agent-Security](https://epiphanyi.github.io/HAE-Agent-Security/). GitHub rebuilds the static site after repository updates. `docs/.nojekyll` keeps the files static.

The canonical data is [`data/papers.json`](../data/papers.json). `scripts/build.py` regenerates the Markdown catalogue, downloadable files and `docs/data/`. Bundled `papers.js` permits offline loading. Downloads and assets use relative URLs.
