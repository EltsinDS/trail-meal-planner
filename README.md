# Trail Meal Planner

Plan food for a group hike or camping trip. Choose a repeating menu, enter the number of people and days, and get a shopping list with quantities. Export a printable PDF for the trail or a JSON file for editing on another device.

Select **RU** or **EN** in the header. Russian is the default. The browser remembers your choice, including offline. Open **Sample plan** to try a three-day menu, then **Shopping** to see the totals. Use **My plans** to start a blank plan or copy the example.

Changing the interface language translates the built-in sample. A copy keeps the ingredient names and units it had when created. Your own text, plan links and JSON exports stay intact. PDF headings follow the interface until you choose a PDF language separately.

## Data portability

Custom plans live in browser storage for the current site. Under **My plans**, use **Export JSON** before switching browsers or domains. Use **Import JSON** on the destination. Version 1 accepts files up to 5 MiB. Imported plans get unique links. Existing plans keep their links. PDF generation runs locally in the browser.

## Offline use

Serve a production build on its own HTTPS origin or localhost. Open it online first and allow the browser to finish downloading the app. A service worker stores the application pages, scripts, styles and PDF font. Saved plans remain in local storage on that device. Keep a JSON export before clearing site data or changing the site address.

Offline navigation supports the preset, the plan list and direct links to plans already on the device. Close all tabs after reconnecting to let a downloaded update take over. Private browsing, disabled site storage and cache eviction can limit offline use.

## Local development

Use Node.js 26 and Yarn Classic 1.22.22.

```sh
yarn install --frozen-lockfile
yarn dev
```

Open http://localhost:3000. Run `yarn lint`, `yarn test` and `yarn build` before submitting changes. The [manual test matrix](TEST_CASES.md) covers planning and responsive layouts.

## Self-hosting

```sh
docker build -t trail-meal-planner .
docker run --rm --cap-drop ALL -p 127.0.0.1:3000:3000 trail-meal-planner
```

The Docker build runs lint, Vitest and the Next.js production build. The runtime serves the standalone app as an unprivileged user. Use a trusted HTTPS reverse proxy for remote access.

## Roadmap

English localization, regional units, accessible mobile editing and localized landing pages. See [Contributing](CONTRIBUTING.md) and [Security](SECURITY.md).

Roboto Regular (copyright 2015 Google Inc.) comes from [Google Fonts](https://github.com/googlefonts/roboto-2/blob/main/src/hinted/Roboto-Regular.ttf) under the [Apache 2.0 font license](public/fonts/LICENSE.txt).

## License

The application code is available under the [MIT License](LICENSE). The bundled Roboto font retains its [Apache 2.0 license](public/fonts/LICENSE.txt).

### PDF language

In the shopping list, choose RU or EN beside **Скачать PDF**. The choice is saved on the current device. It changes meal labels, table headings, dates and decimal formatting in the PDF. Plan names, product names, quantities and units keep their original meaning. The editor remains in Russian.

## Release rehearsal

After the main branch CI passes, select **Actions → Release rehearsal → Run workflow** on main. Enter the full 40-character commit SHA you reviewed. If main advanced, review the new commit before retrying. The workflow checks the candidate on a temporary GitHub-hosted runner and records the result in the run summary. By default it has read-only repository access and discards the build. Publishing and deployment remain separate.

### Optional signed candidate

Maintainers can select **candidate** to retain the tested `trail-meal-planner.tar.gz` for three days in public Actions artifacts. Configure the `candidate-review` environment on main first, with the designated reviewer, no admin bypass and no secrets. Check the exact revision, artifact ID and file SHA-256 in the build summary before approving. Reject unexpected requests. Approval signs public provenance in Sigstore, which persists beyond artifact expiry. It grants no release or deployment.

A fresh hosted job checks the review, artifact, CI and current main without checking out or running application code. It signs and verifies the file. If main changes, a check fails or the artifact expires, dispatch a new run and review it again. Forks must adapt the repository and reviewer IDs to their own trust policy.

Download the candidate from that run, compare the file SHA-256 with the reviewed digest and verify its provenance using the full reviewed SHA.

```sh
gh attestation verify trail-meal-planner.tar.gz --repo EltsinDS/trail-meal-planner \
  --signer-workflow EltsinDS/trail-meal-planner/.github/workflows/rehearsal.yml \
  --source-ref refs/heads/main --source-digest "$REVIEWED_SHA" --deny-self-hosted-runners
```

### Test the approval rule

Configure the environment `approval-test` with a required reviewer, no secrets and deployment access restricted to the main branch. Select **Actions → Test release approval → Run workflow** on main. Verify that the job waits for review. Cancel it to test the blocked path, or approve it to write the commit SHA to the run summary. The job has no repository permissions and performs no checkout, publication or deployment. Without an environment protection rule, GitHub can start this job immediately.
