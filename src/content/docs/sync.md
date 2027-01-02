---
title: "Back up bookmarks and sync two devices"
---

## Transfer your setup once

Open **Data Sync** on the computer with the settings you want. Export a JSON backup and keep it somewhere private. On the second computer export its existing data first, then import your file. Check a bookmark, a quick command and a theme. Paths to external files, such as private keys or background images, must also exist on the new device.

On mobile, check the **Saved** notification for the `.json` filename and, when available, its folder. Use **Data Sync → Import from file** for backups. If the file is rejected as an invalid backup, Electerm keeps your existing data. For a single bookmark, use the [bookmark importer](/bookmarks/#export-a-project-or-update-a-saved-password).

## Set up recurring sync

1. Choose a backend and the data sets you want to transfer. These include bookmarks and groups, profiles, address bookmarks, quick commands, themes, workspaces, triggers and selected settings.
2. Save the backend configuration. Upload from the machine with the authoritative copy first. On the receiving machine, preview the remote data before downloading. **Downloading replaces the selected local data sets.**
3. Check the last sync time and open a restored bookmark. Only then enable **Auto Sync** and choose the direction on each machine. **On change + Upload** publishes changes from the editing device; an interval with **Download** refreshes a receiving device.

| Backend | What you need |
| --- | --- |
| GitHub | A secret gist, its ID from the end of its URL, and a personal access token with gist scope. |
| WebDAV | The WebDAV endpoint, an account and its password or app password. For Nextcloud use the user’s DAV files endpoint. |
| Custom server | The service’s API URL, matching JWT secret and user ID. Use a compatible Electerm sync server. |
| Electerm Cloud | A sync token from the service. |
| Gitee | A token and gist ID. Read the [Gitee sync warning](#gitee-sync-warning) first. |

The optional sync encryption password protects bookmarks and profiles. Keep it separately and use the same value on the receiving device. Other data sets, including quick commands, can contain readable text.

## Check upload and storage limits

For **Electerm Cloud** and **Custom server**, Electerm checks the size of each upload against **2 MiB** (2,048 KiB). The size includes all selected data in the request. Other backends have their own limits.

| Message | What to do |
| --- | --- |
| Upload exceeds 80% of the limit but fits within 2 MiB | The upload succeeded. Review the selected data types before the next sync. |
| Sync data too large | Electerm stopped the upload. Export a backup, deselect data types you can keep local, and retry. Verify the last successful sync time before downloading on another device. |
| Sync succeeded, stored data near the limit (Electerm Cloud only) | Check the storage usage reported by Electerm Cloud after compression and encryption. Select fewer data types for future uploads. |

## GitHub token and gist

Create a [personal access token](https://github.com/settings/tokens/new) with the **gist** scope and copy it while it is visible. Create a [secret gist](https://gist.github.com/) with a placeholder file. The last part of its URL after the username is the gist ID. Enter both values on the GitHub tab, save and upload. Keep the token and secret gist URL private.

## Gitee sync warning

Gitee may sync only part of your data. Before changing providers, export a backup from the device with the most complete copy. Prefer GitHub, WebDAV, Electerm Cloud or a custom server for new setups. If a preview is missing items, stop before downloading.

### Gitee access token

For an existing Gitee setup, open **Settings → [Personal access tokens](https://gitee.com/profile/personal_access_tokens)** and generate a token. Select **gists** for code snippets and leave unrelated optional permissions off. Copy the token into Electerm’s Gitee tab. Enter the ID from the URL of your private snippet, save, then compare the preview with your backup. If snippet access is unavailable, switch providers.

## Custom sync server

Enter the full HTTPS **API URL**, **JWT Secret** and **User ID** from your server configuration. Use the same values on devices sharing one data set. The [Cloudflare example](https://github.com/electerm/electerm-sync-server-cloudflare) and [Python example](https://github.com/electerm/electerm-sync-server-python) implement the service.

The client sends a bearer token. The server must verify the JWT with the configured secret and use its verified `id` claim to select the user’s data. Only give the shared signing secret to trusted devices.

| Request to the API URL | Expected result |
| --- | --- |
| POST | Validate the user and return `ok` |
| PUT | Store the JSON request body for that user |
| GET | Return that user’s stored JSON |

Test the settings and upload from one device. Preview on a second device before downloading. If the preview is empty, check the endpoint and user ID on both devices.

## WebDAV sync

Enter the server URL, user name and password or app password. For Nextcloud use `https://files.example.com/remote.php/dav/files/alex/` with your account name. For Jianguoyun use `https://dav.jianguoyun.com/dav/`. Make sure the account can create and update files in the `electerm` folder. Save, upload once and check the remote status before enabling automatic downloads.

## Blog walkthroughs

- [Data Sync in Electerm: One Setup, Every Machine in Sync](https://electerm.org/blogs/data-sync/)
