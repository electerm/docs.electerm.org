---
title: "Choose desktop, mobile or web"
---

Choose the edition by asking where the connection will originate and where your files will live.

| Edition | Where it connects from | Good first task |
| --- | --- | --- |
| Desktop | Your Windows, macOS or Linux computer | Open a local shell, connect over your VPN, or use a USB serial adapter. |
| Android, HarmonyOS or iOS | The mobile app on your device | Open a saved server, use the touch shortcut bar and check the session’s overflow menu for controls. |
| Electerm Online | The hosted service | Sign in at [Electerm Online](https://cloud.electerm.org/) and add a reachable host or import a bookmark. |
| Self-hosted electerm-web | The machine running your web backend | Put the backend on a machine that can reach your hosts, then sign in from a browser. |

To share your screen or control another computer with [Electerm Remote](/electerm-remote/), use the desktop app on both computers, even when you run your own Remote server.

## Use Electerm in a browser

For the hosted edition, sign in with GitHub. To bring over desktop bookmarks, make a data export and import it into the online edition. A private hostname that resolves only on your laptop may be unreachable from the service.

For your own installation, follow the [Docker setup](https://github.com/electerm/electerm-web-docker) or the [electerm-web instructions](https://github.com/electerm/electerm-web). Configure authentication and persistent storage, then open the web UI and test one bookmark. Local paths and attached serial devices belong to the backend machine. On mobile, use the platform download links on the [Electerm homepage](https://electerm.org/#downloads).

## Blog walkthroughs

- [Electerm Online: Your Terminal, in a Browser Tab](https://electerm.org/blogs/electerm-online/)
- [Electerm-web: Self-Host Electerm in Your Browser with Docker](https://electerm.org/blogs/electerm-web/)
