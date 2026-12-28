# docs.electerm.org

The [Electerm documentation](https://docs.electerm.org/) uses Astro Starlight and Cloudflare Workers Static Assets. The [English guide](https://docs.electerm.org/overview/) and [Simplified Chinese guide](https://docs.electerm.org/zh-cn/overview/) follow the same task-based navigation.

## Guide coverage

| Reader’s task | Chapters |
| --- | --- |
| Get started | About Electerm, app tour, settings search and JSON, editions, installation and first SSH connection |
| Connect to a system | Bookmarks and profiles, SSH authentication and smart cards, hopping and tunneling, Electerm Remote, RDP, VNC, SPICE, serial and Telnet, CLI, Explorer and deep links |
| Work in a session | Terminal alerts and logging, SFTP editing and transfers, split views and workspaces, monitoring, quick commands, startup scripts, batch input and triggers |
| AI chat and agent | Model setup, approvals, batch bookmark changes, completion notifications and AI-created items |
| Customize and extend | Online themes, appearance, widgets and MCP |
| Keep data and get help | Sync, migration, troubleshooting, project resources and sponsors |

The December 2026 update covers desktop releases [6.2.8](https://history.electerm.org/releases/v6.2.8/), [6.3.6](https://history.electerm.org/releases/v6.3.6/), [6.5.8](https://history.electerm.org/releases/v6.5.8/), [6.6.6](https://history.electerm.org/releases/v6.6.6/), [6.8.6](https://history.electerm.org/releases/v6.8.6/) and [7.0.6](https://history.electerm.org/releases/v7.0.6/) in both languages. It builds on the December 2 review of desktop 6.0.6, 56 wiki pages and 48 blog topics.

When a release adds a feature, update the relevant task in both languages and link the original walkthrough in each chapter. Check behavior and translated labels against the release tag. The latest review used the [7.0.6 app source](https://github.com/electerm/electerm/tree/faa8d15ec07f7acc14fd9e456471a9b16905d229) and [bilingual blog source](https://github.com/electerm/electerm.org/tree/5e5639caf00eac49d8607f8382b94d125465b4be/src/blogs). Check [wiki history](https://github.com/electerm/electerm/wiki/_history) for additional guides.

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
