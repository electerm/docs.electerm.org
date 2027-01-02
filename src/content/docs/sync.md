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
| Gitee | A token and gist ID. Review the project’s Gitee availability warning before choosing it for a new setup. |

The optional sync encryption password protects bookmarks and profiles. Keep it separately and use the same value on the receiving device. Other data sets, including quick commands, can contain readable text.

## Check upload and storage limits

For **Electerm Cloud** and **Custom server**, Electerm checks the size of each upload against **2 MiB** (2,048 KiB). The size includes all selected data in the request. Other backends have their own limits.

| Message | What to do |
| --- | --- |
| Upload exceeds 80% of the limit but fits within 2 MiB | The upload succeeded. Review the selected data types before the next sync. |
| Sync data too large | Electerm stopped the upload. Export a backup, deselect data types you can keep local, and retry. Verify the last successful sync time before downloading on another device. |
| Sync succeeded, stored data near the limit (Electerm Cloud only) | Check the storage usage reported by Electerm Cloud after compression and encryption. Select fewer data types for future uploads. |

## Wiki reference

- [Automatic sync intervals and direction](https://github.com/electerm/electerm/wiki/Auto-data-Sync)
- [WebDAV sync configuration](https://github.com/electerm/electerm/wiki/WebDAV-sync)
- [Custom sync server API](https://github.com/electerm/electerm/wiki/Custom-sync-server)
- [Create a gist-scoped access token](https://github.com/electerm/electerm/wiki/Create-personal-access-token)
- [Create a secret gist](https://github.com/electerm/electerm/wiki/Create-secret-gist)
- [Gitee sync availability notice](https://github.com/electerm/electerm/wiki/gitee-data-sync-warning)

## Blog walkthroughs

- [Data Sync in Electerm: One Setup, Every Machine in Sync](https://electerm.org/blogs/data-sync/)
