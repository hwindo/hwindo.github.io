# Add or update a portfolio project

## Inputs

- Read the approved project details and media for this update. Keep private source material outside the repository.
- Read [project data](../_data/project_list.yml) and [Projects page](../projects.html). Use an existing record with the same fields as a starting point.
- For homepage placement, also read [featured data](../_data/featured_work.yml) and the [homepage](../index.md).

## Process

1. Establish the business need, Windo's role, what shipped, and any supported outcome. Use claims and media cleared for publication.
2. Edit the matching record in `_data/project_list.yml` or copy an existing record and replace its values. The Projects page renders records in YAML order up to the selection limit in `projects.html`. It shows a project link only when `url.main` is present.
3. If the project should appear on the homepage, update its separate record in `_data/featured_work.yml`. Check the shared project details against the main record.

## Outputs

- The updated project record and any public media in [assets/img/projects](../assets/img/projects/).
- A featured record when homepage placement is part of the update.

## Check

Run the preview command in [Development commands](../CLAUDE.md). Check the rendered Projects page for the intended order, description, role, year, thumbnail, and optional link. For a featured change, also check the homepage card, poster, and video. Confirm that the project details and media are approved before publishing.
