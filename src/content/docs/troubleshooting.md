---
title: Troubleshooting
description: Diagnose Electerm startup, connection, and data problems without losing saved settings.
---

## Electerm does not open

Quit any running Electerm instance, including the tray process. Start the executable from a system terminal and record the first error. Use the path for your installed copy:

| System | Example |
| --- | --- |
| macOS | `/Applications/electerm.app/Contents/MacOS/electerm` |
| Linux | `electerm` if installed on your PATH; otherwise run the extracted executable or AppImage by path |
| Windows (PowerShell) | `& 'C:\path\to\electerm.exe'` |

Check that the [installer](/install/) matches your OS and CPU architecture. If an Ubuntu or WSL development run (`npm run app`) reports a missing library such as `libatk1.0.so.0` or `libgtk-3.so.0`, install the runtime package that supplies that library for your distribution and version. The [original wiki example](https://github.com/electerm/electerm/wiki/Troubleshoot#dev-in-ubuntu) is specific to Ubuntu on WSL 2.

## Test with a clean data folder

Use a fresh data folder to check whether the problem comes from saved data. Do not delete your original folder, even if Electerm will not start.

1. Quit Electerm completely. Back up the whole data root, including its encryption key and `users` directory. The default paths are listed in [Data recovery](/recovery/#move-the-data-folder); an installation may use a different path.
2. Launch Electerm with [`DATA_PATH`](https://electerm.org/blogs/custom-data-folder/) pointing to a separate, empty folder. Do not enable sync while testing. The test copy starts without your existing bookmarks and settings.
3. Quit the test instance and launch normally without the temporary override to return to your usual data. If the clean copy works but your usual profile does not, keep the backup and follow [Data recovery](/recovery/) rather than deleting individual database files.

With the default setup, the user data is under `users/default_user` inside the data root. The wiki lists `electerm_data.db` and the legacy `electerm.data.nedb`; treat these as data files, not disposable caches.

## Connection and session problems

| Symptom | What to check |
| --- | --- |
| Windows reports that local port 30975 is unavailable | Check whether another process is using the port or Windows has reserved it. The [WinNAT wiki note](https://github.com/electerm/electerm/wiki/In-windows-can-not-access-port-30975-issue) describes one historical case, not a general fix. |
| SSH disconnects when idle | Check the SSH keepalive interval and the server's idle policy. See [terminal controls](/terminal/) and the wiki's [known issues](https://github.com/electerm/electerm/wiki/Know-issues). |
| Local terminal unavailable (`node-pty`) | Use the download link in the persistent warning. Check the [build](/install/) against your OS, CPU and system libraries before reinstalling. |
| SSH works but the SFTP pane fails | Keep working in the shell. Check that SFTP is enabled in the bookmark and that the server allows the SFTP subsystem for this account. If only `exec` is blocked, [folder downloads over SFTP](/files/#download-a-folder-from-a-restricted-server) can still work. |
| Terminal text is garbled | For SSH, check [encoding and ENV:LANG](/terminal/). For serial devices, check line settings and try a different [serial text encoding](/consoles/#fix-garbled-serial-text). |
| A sync limit warning appears | Check whether the sync succeeded before downloading elsewhere. See [upload and storage limits](/sync/#check-upload-and-storage-limits) for the 2 MiB upload check and storage warnings. |
| Electerm Remote invitation fails | A `/join/` link works for one attempt. Ask for a new link and password. Check [free server limits](/electerm-remote/#free-server-limits) or [network and host permissions](/electerm-remote/#if-you-cannot-connect-or-control-the-desktop). |
| RDP, VNC or SPICE desktop is blank | Check the [desktop protocol and bookmark settings](/desktops/). |
| The file pane follows the wrong directory | Check the [directory-follow setting](/files/). |
| A saved bookmark is missing | Check which data root, user directory, and sync direction you are using before writing new data. See [Data recovery](/recovery/). |

## Report a reproducible problem

Include the Electerm version, operating system, connection protocol if applicable, steps to reproduce, and exact error. Before sharing terminal output or logs, remove credentials and private connection details. Use [GitHub Issues](https://github.com/electerm/electerm/issues/new/choose) for reproducible defects and [Discussions](https://github.com/electerm/electerm/discussions) for setup questions.

Based on the Electerm wiki's [Troubleshoot](https://github.com/electerm/electerm/wiki/Troubleshoot) page.
