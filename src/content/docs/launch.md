---
title: "Launch a connection from a shell or link"
---

In a packaged desktop build, open **Settings → General → Advanced → Command · electerm (PATH)** and select **Install**. Open a fresh system shell and run `electerm --help`. If the installer reports **Outdated**, reinstall the launcher after moving the application. **Blocked** means an existing command occupies the destination. Inspect that entry before replacing it.

## Open an SSH terminal

From the system shell, run `electerm alex@server.example.com:2222` with your own user, host and port. The command opens an Electerm session. Run `electerm --help` to see the flags supported by your installation. For routine logins with several authentication or display settings, save a bookmark.

## Open a folder from Windows Explorer

1. In the packaged Windows app, open **Settings → General → Advanced**. Search for `Windows Explorer` if needed. Click **Install** beside the Electerm context menu control.
2. Right-click a folder or the empty background inside a folder in Explorer. Choose **Open in Electerm**. The new local terminal starts in that folder.
3. To remove the command, return to the same setting and click **Uninstall**.

## Open Electerm from another application

Open the **Deep link** settings and use the registration control to register Electerm with the operating system for supported protocols. Test using an address such as `ssh://alex@server.example.com:2222`. Confirm the OS or browser’s “open application” prompt and check the new tab. If another client opens, inspect the OS handler for that scheme. Quick Connect also accepts the address directly inside Electerm. Keep credentials out of links you share.

An SSH deep link cannot enable agent forwarding, X11 forwarding or an inbound tunnel (**R→L** or **-R SOCKS**). Review the destination and set up any required [forwarding](/ssh-network/) in a trusted bookmark.

## Wiki reference

- [Command-line arguments](https://github.com/electerm/electerm/wiki/Command-line-usage)
- [Supported URL schemes and parameters](https://github.com/electerm/electerm/wiki/Deep-link-support)
- [Install or remove the command-line launcher](https://github.com/electerm/electerm/wiki/Install-electerm-command)

## Blog walkthroughs

- [Run electerm From Your Terminal — the New electerm Command in PATH](https://electerm.org/blogs/electerm-command-in-path/)
