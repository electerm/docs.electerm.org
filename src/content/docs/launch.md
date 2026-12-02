---
title: "Launch a connection from a shell or link"
---

In a packaged desktop build, open **Settings → Common → Install electerm command to PATH** and select **Install**. Open a fresh system shell and run `electerm --help`. If the installer reports **Outdated**, reinstall the launcher after moving the application. **Blocked** means an existing command occupies the destination; inspect that entry before replacing it.

## Open an SSH terminal

From the system shell, run `electerm alex@server.example.com:2222` with your own user, host and port. The command opens an Electerm session. Run `electerm --help` to see the flags supported by your installation. For routine logins with several authentication or display settings, save a bookmark.

## Open Electerm from another application

Open the **Deep link** settings and use the registration control to register Electerm with the operating system for supported protocols. Test using an address such as `ssh://alex@server.example.com:2222`. Confirm the OS or browser’s “open application” prompt and check the new tab. If another client opens, inspect the OS handler for that scheme. Quick Connect also accepts the address directly inside Electerm. Keep credentials out of links you share.

## Wiki reference

- [Command-line arguments](https://github.com/electerm/electerm/wiki/Command-line-usage)
- [Supported URL schemes and parameters](https://github.com/electerm/electerm/wiki/Deep-link-support)
- [Install or remove the command-line launcher](https://github.com/electerm/electerm/wiki/Install-electerm-command)

## Blog walkthroughs

- [Run electerm From Your Terminal — the New electerm Command in PATH](https://electerm.org/blogs/electerm-command-in-path/)
