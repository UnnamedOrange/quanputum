<p align="center">
  <img src="public/quanputum.svg" alt="quanputum · 高不通" width="200" />
</p>

# quanputum

Be ready for quantum computer

[quanputum.com](https://quanputum.com/) · 高不通

Start with a single qubit and work through measurement, interference, entanglement, rotations and quantum algorithms. Each gate has its own lesson with an interactive comparison of amplitudes and probabilities. Write a circuit using the supported Qiskit operations. The judge checks each input state, the permitted gates, qubit connectivity and circuit size. Each submission stores its program, verdicts, statevectors and diagnostics.

## Development

Use Node.js 26 and npm.

```sh
npm ci
npm run dev
```

| Command            | Purpose                                                              |
| ------------------ | -------------------------------------------------------------------- |
| `npm test`         | Run the simulator, device, Python, queue, backup and exercise tests. |
| `npm run lint`     | Check the source with Oxlint.                                        |
| `npm run build`    | Check TypeScript and build the static site into `dist/`.             |
| `npm run test:e2e` | Build under `/quanputum/` and run Playwright against that build.     |

Install the browser for the end-to-end suite with `npx playwright install chromium`, or set `PLAYWRIGHT_CHANNEL=msedge` to use an installed Edge. Test output goes to `tmp/playwright/`.

Set `QISKIT_PYTHON` to the path of a Python interpreter with Qiskit installed to compare the simulator and reference answers against the official SDK. This optional test executes the repository's Python answers directly. Use a trusted checkout.

## Authoring exercises

Add a file to [src/problems/bank](src/problems/bank). One file holds the inputs, target transformations, constraints, bilingual prompts, interactive comparisons, self-check, hints, explanation and reference circuit. [The curriculum](src/problems/course.ts) orders the stages and chapters. The production build derives the catalogue from these files and loads each exercise when it is opened. The [authoring guide](src/problems/README.md) covers the schema and tests.

## Authoring guided experiments

The [experiment directory](https://quanputum.com/#/lab/experiments) and learning path share [one ordered list](src/learning/topics.ts). Each experiment belongs to a programming exercise. Consecutive experiments for the same exercise lead into one another, then into that exercise. Only the explicit finish action records completion. It never awards a programming verdict.

1. Add a stable ID, an existing exercise ID and both titles to the list in course order. Start every chapter with an experiment.
2. In the corresponding [lesson file](src/learning/lessons), describe a problem, a controlled comparison, the expected observation and its explanation in both languages. Include a prediction with a zero-based answer index and feedback. The [schema](src/learning/principle.ts) also supports an equation and a longer derivation.
3. For a circuit comparison, add the same ID to [protocols](src/learning/protocols.ts). Declare the input preparations and alternatives. Each alternative runs from a fresh copy of the chosen input. Use a dedicated [scene](src/learning/Foundations.tsx) for other interactions, such as repeated measurement. Keep state preparation independent from the view.
4. Test predictions against the simulator, including phase-sensitive cases. The browser suite checks navigation, both languages and narrow layouts. Set `QISKIT_PYTHON` to a Python executable with Qiskit installed to verify each circuit against its statevector.

## Updating the changelog

Add a `YYYY-MM-DD.ts` file to [src/changelog/entries](src/changelog/entries). Export an array of [changes](src/changelog/index.ts) with a title and description in Chinese and English. An optional `href` opens the related page. Group changes from the same day in one file. The site lists dates newest first.

Use the named links in [paths](src/routes.ts) for destinations such as `paths.history`. Use `detailPath("learn", id)` for an experiment, `detailPath("problem", id)` for an exercise or `detailPath("submission", id)` for a submission. The route determines which navigation item stays selected on a detail page.

## Execution

- [The Python bridge](src/python/bridge.py) records a subset of Qiskit's `QuantumCircuit` API in a dedicated Pyodide worker. The supported calls are listed in the programming guide. The site does not install the full Qiskit SDK.
- [The queue](src/submissions/queue.ts) builds one circuit per distinct register width, runs every case and preserves the first failing verdict in input order. Queue cancellation and interrupted runs preserve completed cases.
- [The device contract](src/quantum/device.ts) separates capability checks, exact statevector reads and repeated shots. Providers start each request at zero. Exact-state tasks require a provider with statevector access. Sample counts are for inspection only.
- Drafts, preferences, bookmarks, progress and submission snapshots can be exported and merged from Settings. Imported Python is never run automatically.

## Distribution

Deploy the complete `dist/` directory, including `python/`, `mathjax/`, `LICENSE.txt` and `THIRD-PARTY-NOTICES.txt`. For a subdirectory, build with `npm run build -- --base /quanputum/`. The GitHub Pages workflow supplies its configured base path.

When adding or updating a package, include the corresponding versioned license and notice text in [licenses/npm](licenses/npm) in the same commit. The build reads the lockfile and assembles the notices for distributed packages.

Original project material © 2026 [UnnamedOrange](https://github.com/UnnamedOrange). See [LICENSE](LICENSE) and [MITNC-1.0](https://github.com/the-shop/mitnc/blob/v1.1/versions/MITNC-1.0/LICENSE).
