---
title: "Launch a connection from a shell or link"
---

In a packaged desktop build, open **Settings → General → Advanced → Command · electerm (PATH)** and select **Install**. Open a fresh system shell and run `electerm --help`. If the installer reports **Outdated**, reinstall the launcher after moving the application. **Blocked** means an existing command occupies the destination. Inspect that entry before replacing it.

## Open an SSH terminal

From the system shell, run `electerm alex@server.example.com:2222` with your own user, host and port. The command opens an Electerm session. Run `electerm --help` to see the flags supported by your installation. For routine logins with several authentication or display settings, save a bookmark.

## Command line options

Run these examples in a system shell after installing the launcher. The JSON examples use POSIX shell quoting. Replace the sample hosts and paths.

```sh
electerm --new-window alex@server.example.com:2222
electerm server.example.com -l alex -P 2222 -i ~/.ssh/id_ed25519 -t "Build host"
electerm -tp telnet -opts '{"host":"192.0.2.10","port":23}'
electerm -tp serial -opts '{"path":"COM3","baudRate":115200}'
electerm -bo ./workflow.json
```

| Option | Purpose |
| --- | --- |
| `-l`, `-P`, `-i` | SSH user, port and private key file |
| `-t`, `--new-window` | Set a tab title or open another window |
| `-so`, `--sftp-only` | Open the file panel alone |
| `-se`, `--set-env` | Pass a quoted list such as `"LANG=C MODE=test"` |
| `-tp`, `-opts` | Select a connection type and provide its JSON options |
| `-bo`, `--batch-op` | Run a [batch workflow](/automation/#run-a-repeatable-batch-operation) from a JSON file |
| `--mcp`, `--mcp-config-file` | Start the MCP widget, optionally with a private configuration file |

For a SPICE console, pass the path to its `.vv` file. Keep passwords and passphrases out of shell history. Prefer an SSH agent or an interactive prompt.

## Open a folder from Windows Explorer

1. In the packaged Windows app, open **Settings → General → Advanced**. Search for `Windows Explorer` if needed. Click **Install** beside the Electerm context menu control.
2. Right-click a folder or the empty background inside a folder in Explorer. Choose **Open in Electerm**. The new local terminal starts in that folder.
3. To remove the command, return to the same setting and click **Uninstall**.

## Open Electerm from another application

Register `ssh`, `telnet`, `vnc`, `rdp`, `spice`, `serial`, `ftp` or `electerm` in the packaged desktop app. Use `electerm://` with a `type` parameter to target Electerm when another app already handles the protocol. Percent-encode spaces in the tab title. For a serial port, supply the device name and baud rate.

```text
ssh://alex@server.example.com:2222?title=Build%20host
electerm://pc.example.com:3389?type=rdp
telnet://192.0.2.10:23
serial://COM3?baudRate=115200
```

Open the **Deep link** settings and use the registration control to register Electerm with the operating system for supported protocols. Test using an address such as `ssh://alex@server.example.com:2222`. Confirm the OS or browser’s “open application” prompt and check the new tab. If another client opens, inspect the OS handler for that scheme. Quick Connect also accepts the address directly inside Electerm. Keep credentials out of links you share.

An SSH deep link cannot enable agent forwarding, X11 forwarding or an inbound tunnel (**R→L** or **-R SOCKS**). Review the destination and set up any required [forwarding](/ssh-network/) in a trusted bookmark.

## Wiki reference

- [Install or remove the command-line launcher](https://github.com/electerm/electerm/wiki/Install-electerm-command)

## Blog walkthroughs

- [Run electerm From Your Terminal — the New electerm Command in PATH](https://electerm.org/blogs/electerm-command-in-path/)
