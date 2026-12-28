---
title: "Share a desktop with Electerm Remote"
description: Connect two desktop apps on a trusted LAN, control the host in a tab and stop access when you finish.
---

Use **Electerm Remote** to help someone on the same trusted local network. Both computers need Electerm desktop v7.0.6 or later. The **host** shares its primary display. The **viewer** controls it in a tab. Only one viewer can connect at a time.

## Share with a temporary link

**The link contains the host address and a temporary password.** Anyone who can reach the host with that password can see the entire primary display and control the mouse and keyboard without further approval. Close private windows first and send the link privately.

1. **On the host**, unlock the desktop and click the monitor icon in the left sidebar or open **Settings → Electerm Remote**.
2. Keep **Temporary password** selected. Under **LAN**, choose the private IPv4 address the viewer can reach. Click **Start sharing**.
3. When the status reads **Waiting for connection**, click the copy icon beside **Quick Connect** and send the link to the viewer.
4. **On the viewer**, open **Quick Connect** (the lightning bolt), paste the link and press Enter. Click inside the shared desktop to type.

## Stop access

On the host, click **Stop sharing** to end the session and stop accepting connections. If the viewer has already disconnected, click **Stop listening**. Check that the host shows **Ready** before you leave.

**Disconnect** ends one session and leaves the host listening. The same link works again until the temporary password changes. It refreshes every 30 minutes. Use the refresh button beside **Temporary password** to invalidate the link sooner. Changing the temporary password leaves an active session connected.

## Save a computer for later

To connect without putting a password in the link, enter the host’s address and port in Quick Connect, then supply the current password when prompted. Replace the example address with the one shown on the host.

```text
electerm-remote://192.168.1.10:7443
```

For repeat visits, create an **Electerm Remote** bookmark on the viewer. Enter the host IP and port (default `7443`), leave the password blank and choose **Save and connect**. Electerm asks for the current password each time.

For automatic sign-in, stop listening on the host, set a unique **Static password** (12–256 characters) and click **Save password**. Choose **Static password + Temporary password** to keep temporary invitations available too. Start sharing again and save the static password in the viewer’s bookmark. The host must be unlocked and listening. **Start listening when Electerm opens** is off by default.

## If you cannot connect or control the desktop

- **Network.** Check that the computers can reach each other directly. Guest Wi-Fi may isolate devices. Electerm uses TCP port `7443` by default for connection setup and direct WebRTC traffic, including dynamic UDP ports, for video and input. There is no relay.
- **macOS host.** Check **System Settings → Privacy & Security** for both **Accessibility** and **Screen & System Audio Recording** permissions for Electerm. Restart Electerm if prompted.
- **Linux host.** Use an X11 session with the XTest library (`libxtst6` on Ubuntu). Some builds support viewing only.
- **Windows host.** The viewer can control only applications that the user running Electerm can control.

Electerm Remote carries screen video and keyboard and mouse input. Audio, clipboard sync and file transfers are unavailable. To move files, see [SFTP transfers](/files/).

## Further reading

- [Try sharing and disconnecting in the interactive walkthrough](https://electerm.org/blogs/electerm-remote/)
- [Supported platforms and keyboard layouts in v7.0.6](https://github.com/electerm/electerm/blob/v7.0.6/src/docs/electerm-remote.md)
