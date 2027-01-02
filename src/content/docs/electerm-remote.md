---
title: "Share a desktop with Electerm Remote"
description: Connect two Electerm desktop apps over the internet or a LAN, verify a self-hosted server, save a reusable link and stop sharing.
---

The **host** shares its primary display. One **viewer** at a time can control it from an Electerm tab. Both computers need [Electerm desktop](/install/) **v8.0.6 or later** for internet access, or v7.0.6 or later for LAN access.

Unlock the host and click the monitor icon in the sidebar or open **Settings → Electerm Remote**.

| Goal | Connection mode |
| --- | --- |
| Quick help | [remote.electerm.org](#share-over-the-internet) offers free internet sessions of up to 5 minutes without an account. |
| Longer visits | [Custom server](#use-a-custom-server) lets you host the service and set your own limits. |
| Local access | [LAN](#share-on-a-lan) (default) connects computers on a trusted local network directly. |

> **Anyone with a working link and password can control the mouse and keyboard without further approval.** Close private windows and share access only with someone you trust. Locking the host leaves sharing on. Use [Stop sharing or Stop listening](#stop-access) when you finish.

## Share over the internet

1. **On the host**, select **remote.electerm.org** for the free service. Keep the default temporary password for a one-time visit, or [set a static password](#save-a-computer-for-later) for repeat visits.
2. Click **Start sharing**. When you see **Waiting for connection**, copy the entire link. **Internet links contain no password.** Send the link privately and the password separately.
3. **On the viewer**, click the lightning bolt to open **Quick Connect**. Paste the link, check the server address and press Enter. Enter the password, then click inside the shared desktop to type.

A `/join/` invitation works for one connection attempt. If the password was wrong or setup took more than 60 seconds, start sharing again and send the new link and temporary password. A `/host/` link is [reusable](#save-a-computer-for-later).

### Free server limits

Check [live availability](https://remote-status.electerm.org/) before retrying. The free service counts waiting time separately from session time.

| Limit | What to do |
| --- | --- |
| Up to **5 minutes** per session | Check the end time in **Sessions**. Per-IP limits can shorten a visit. Start sharing again when time runs out. |
| **10** simultaneous sessions | Wait for a slot or use a custom server. |
| **100** waiting invitations, **10 minutes** each | Wait for space if the queue is full. If the invitation expires, start sharing again. |
| **100 GB** of outbound traffic per UTC day, shared by everyone | At the limit, sessions and invitations end. Retry after **00:00 UTC**. Direct WebRTC video does not count toward this allowance. |

### Use a custom server

1. Follow the [Docker Compose guide](https://github.com/electerm/electerm-remote-server#self-host-with-docker-compose) or select **Self-hosted** on the [Remote site](https://remote.electerm.org/#guide) for the Linux installer. The default setup manages its own certificate and needs no domain. Allow TCP `8443` from both networks and keep `8787` private.
2. On the host, choose **Custom server** and enter your server’s address, for example `203.0.113.10:8443`. The port defaults to `443` if omitted. Choose a temporary or [static password](#save-a-computer-for-later) and click **Start sharing**.
3. If prompted, compare the full **SHA256** fingerprint with **Server public key fingerprint** in the startup log via the server console or a trusted SSH session. Choose **Trust and remember** only if they match. Otherwise cancel.
4. Send the full invitation and password separately. Keep the `#sha256=…` suffix for automatic verification on this connection. On the viewer, paste the link into **Quick Connect**, verify the fingerprint if prompted and enter the password.

**If the server key changes**, stop and check with the operator. Only after confirming an intentional replacement, disconnect and choose **Custom server → Trusted servers → Forget** for the old key. Reconnect manually, verify the new fingerprint and replace any saved links.

## Share on a LAN

1. On a trusted network, select **LAN** on the host and choose a private IPv4 address the viewer can reach. Keep the default **Temporary password** and click **Start sharing**.
2. At **Waiting for connection**, copy the link beside **Quick Connect**. **This link includes the temporary password**, even if the preview is masked. Send it privately.
3. On the viewer, paste the link into **Quick Connect** and press Enter. Click the video to send keystrokes.

The temporary password refreshes every 30 minutes. Click refresh to invalidate the link sooner. An active session stays connected. To send the password separately, share only the address and port, replacing this example with the host’s values.

```text
electerm-remote://192.168.1.10:7443
```

## Stop access

On the host, click **Stop sharing** during a session or **Stop listening** while waiting. Check that the status returns to **Ready**. Closing the hosting window also stops sharing. From another window, choose **Show host window** to manage access.

Under **Sessions**, **Incoming** means someone is controlling this computer. **Outgoing** means you are viewing another computer. **Disconnect** ends just that session. On a LAN or with a static internet link, the host resumes listening.

Locking the host keeps existing sessions and the listener active. Connecting cannot unlock the desktop. Locking the viewer or suspending either computer ends the session.

**Start listening when Electerm opens** is off by default. When enabled, the first window starts the last saved mode after login. Stopping sharing leaves this preference enabled. Turn it off to prevent access at the next launch. If the host was locked at startup, unlock it and start sharing manually.

## Save a computer for later

On the host, stop listening before changing passwords. Enter a unique **Static password** (12–256 characters) and click **Save password**. All three modes share these settings. To give someone temporary access without revealing your static password, select **Static password + Temporary password**. Either password works with the same static internet link. Start sharing again.

- **Internet.** In the viewer toolbar, select **New bookmark**, or paste the full **Static link** into **Host** in an **Electerm Remote** bookmark. Only `/host/` links can be saved. Each server has its own link. Updating the static password preserves these links. Deleting it permanently invalidates them and restores temporary-only access.
- **LAN.** Create an **Electerm Remote** bookmark with the host IP and port (default `7443`). If you only use temporary passwords, skip the static password setup.

Leave the bookmark password blank to be prompted each time, or save the static password for automatic sign-in. The toolbar never copies the session password. After a timeout, start sharing again on the same server to reuse a static link.

## Adjust video and keyboard shortcuts

Use the selector beside **Disconnect** to change quality until you reconnect. Try **720p** if typing lags, **1080p** (default) for everyday use or **4K** for small text on a fast connection. Save a starting preset under **Video quality** in the viewer’s bookmark. If the selector is missing, update the host.

Enable **Ctrl ⇄ Cmd** in that bookmark to send Ctrl+C from a Mac with Cmd+C, or Cmd+C to a Mac with Ctrl+C. Copy and paste use the host’s clipboard. Audio, clipboard sync and file transfers are unavailable. For files, see [SFTP transfers](/files/).

## If you cannot connect or control the desktop

- **Internet.** Both computers need outbound WebSocket access to the server and a direct or relayed WebRTC connection. Neither desktop needs to expose port `7443` to the internet. If a custom server pairs the computers but the screen stays blank, check whether the network requires a [TURN relay](https://github.com/electerm/electerm-remote-server#optional-turn-relay).
- **LAN.** Guest Wi-Fi may isolate devices. Allow the host’s TCP port (default `7443`) for setup and dynamic UDP ports for direct WebRTC traffic.
- **macOS host.** Check **System Settings → Privacy & Security** for **Accessibility** and **Screen & System Audio Recording** permissions. Restart Electerm if prompted.
- **Linux host.** Use X11 with the XTest library (`libxtst6` on Ubuntu). Some builds support viewing only.
- **Windows host.** The viewer can control only applications accessible to the user running Electerm.

## Further reading

- [Interactive walkthrough of desktop sharing](https://electerm.org/blogs/electerm-remote/)
- [Electerm Remote wiki and service limits](https://github.com/electerm/electerm/wiki/Electerm-Remote#english)
- [Supported platforms and keyboard layouts in v8.0.6](https://github.com/electerm/electerm/blob/v8.0.6/src/docs/electerm-remote.md)
- [Connect to an RDP, VNC or SPICE server](/desktops/)
