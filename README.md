# docs.electerm.org

The [Electerm documentation](https://docs.electerm.org/) uses Astro Starlight and Cloudflare Workers Static Assets. The [English guide](https://docs.electerm.org/overview/) and [Simplified Chinese guide](https://docs.electerm.org/zh-cn/overview/) follow the same task-based navigation.

## Guide coverage

| Reader’s task | Chapters |
| --- | --- |
| Get started | About Electerm, app tour, editions, installation and first SSH connection |
| Connect to a system | Bookmarks and profiles, SSH authentication, hopping and tunneling, desktops, serial and Telnet, CLI and deep links |
| Work in a session | Terminal input and logging, files and transfers, workspaces, monitor bar and info panel, quick commands, batch input and triggers |
| AI chat and agent | AI overview, model setup, agent mode, AI-created bookmarks, themes and quick commands |
| Customize and extend | Appearance, widgets and MCP |
| Keep data and get help | Sync, migration, troubleshooting, project resources and sponsors |

The December 2, 2026 coverage review used the **6.0.6** desktop source, **56** wiki pages and **48** blog topics in both languages. Chapters consolidate overlapping material into instructions and link to the original walkthroughs. When a source adds a feature, add or update its task in both languages and link the source in that chapter. Compare against the [app source](https://github.com/electerm/electerm/tree/edf1ac989bfa38969dc31e6cea79d861ade6b406), [wiki history](https://github.com/electerm/electerm/wiki/_history) and [blog source snapshot](https://github.com/electerm/electerm.org/tree/dfa0e27626a6b7f3909d860e090d06f39c13e359/src/blogs).

## Develop

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Edit English Markdown or MDX in `src/content/docs/` and its Chinese translation at the same path under `src/content/docs/zh-cn/`. Add new guides to the sidebar in `astro.config.mjs`. Run `npm run build` followed by `npm run preview` to test the production site and its search index.

## Publish

Pull requests build the site. Pushes to `main` build and deploy `dist/` to the `electerm-docs-org` Worker at `docs.electerm.org`. The GitHub Actions workflow uses the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets. A manual workflow run on `main` also deploys.

For a local deployment, sign in with Wrangler and run `npm run deploy`.
