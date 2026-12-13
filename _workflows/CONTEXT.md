# Add or update a portfolio project

## Inputs

- Read the approved project details and media for this update. Keep private source material outside the repository.
- Read [project data](../_data/project_list.yml) and [Projects page](../projects.html). Use an existing record with the same fields as a starting point.
- For homepage grid placement, check the selection in `index.md` and the project’s `caption`.

## Process

1. Establish the business need, Windo's role, what shipped, and any supported outcome. Use claims and media cleared for publication.
2. Edit the matching record in `_data/project_list.yml` or copy an existing record and replace its values. The Projects page renders records in YAML order up to the selection limit in `projects.html`. Use `url.main` for the project and `url.site` for a distinct website. The page links to the screenshot when the primary URL is missing or `preview_only: true`.
3. For homepage placement, add the exact project title to the selection in [the homepage](../index.md) and write a short caption in the project record.

## Outputs

- The updated project record and any public media in [assets/img/projects](../assets/img/projects/).

## Check

Run the preview command in [Development commands](../CLAUDE.md). Check the rendered Projects page for the intended order, description, role, year, thumbnail, and optional link. For a featured change, also check the homepage image, caption and project link. Confirm that the project details and media are approved before publishing.
