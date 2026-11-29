# Tigray Knowledge Base

An open, evidence-led knowledge base about Tigray—its land, people, history, culture, conflict, and recovery.

- Website: [tigray.ternafit.org](https://tigray.ternafit.org)
- Organization: [Ternafit](https://ternafit.org)
- Contributing guide: [CONTRIBUTING.md](CONTRIBUTING.md)
- License: [LICENSE](LICENSE)

## Purpose

The project makes carefully structured information about Tigray easier to find, read, cite, and preserve. It is intended for community members, students, educators, researchers, journalists, and anyone seeking a documented starting point for further study.

The knowledge base is a living archive. Content should distinguish sourced evidence from interpretation, acknowledge uncertainty, and treat traumatic material with care.

## Collections

- **The Land** — geography, climate, administrative regions, and maps
- **People & Society** — demography, economy, education, and health
- **History** — early kingdoms, Aksum, medieval history, and the modern era
- **The Tigray War** — conflict documentation, humanitarian impact, and aftermath
- **Culture & Diaspora** — language, faith, heritage, arts, foodways, and diaspora
- **Current Affairs** — recovery, international response, and ongoing investigations
- **Research Desk** — academic sources, bibliography, datasets, maps, and downloads

## Technology

The site uses [MkDocs](https://www.mkdocs.org/) with the Material theme. A custom landing page is promoted to the site root by the build hook in `hooks/redesign_homepage.py`. The generated static site is deployed to Cloudflare Pages.

```text
docs/       Knowledge-base articles and assets
redesign/   Custom landing page
hooks/      MkDocs build hooks
mkdocs.yml  Navigation, plugins, and theme configuration
site/       Generated build output (not source)
```

## Local development

Requirements: Python 3.12 and Git.

```bash
python -m venv venv
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
mkdocs serve
```

Open `http://127.0.0.1:8000`.

## Production build

```bash
mkdocs build --clean --strict
```

The output is written to `site/`.

## Contributing

Corrections, stronger sources, translations, accessibility improvements, and technical contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and the site’s [mission and methodology](docs/about/mission.md) before submitting a change.

For sensitive testimony, personal information, or unpublished records, contact Ternafit before opening a public issue or pull request.

## Attribution

Public GitHub contributor data is generated from commit history. The repository currently attributes code contributions only to the maintainers represented in that history. The website’s human-contributor policy is documented in [docs/about/contributors.md](docs/about/contributors.md).

## License

See [LICENSE](LICENSE). Individual media and third-party source materials may have separate rights or attribution requirements.
