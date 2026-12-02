# docs.electerm.org

The [Electerm documentation](https://docs.electerm.org/) uses Astro Starlight and Cloudflare Workers Static Assets. The English and Simplified Chinese guides cover installation, SSH connections, and quick commands. The reference pages link to the [Electerm wiki](https://github.com/electerm/electerm/wiki) for detailed topics.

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
