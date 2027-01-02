---
title: Connect with SSH
description: Use Quick Connect to open a terminal on a remote machine.
---

Use **Quick Connect** for a one-off SSH session. You’ll need the server’s hostname, your username, and the port if the server uses a port other than 22.

1. Open **Quick Connect** (the lightning bolt).
2. Enter the connection address, replacing the username and hostname with your own.
   ```text
   ssh://alex@server.example.com
   ```
3. Press **Enter**. Complete authentication when prompted. The new terminal tab runs commands on the remote machine.

## Use a custom port

Append the port to the hostname. For a server listening on port 2222, enter `ssh://alex@server.example.com:2222`.

## Reuse a connection

Create a [bookmark](/bookmarks/) for a server you visit regularly. For key-based login, choose an [SSH authentication method](/ssh-auth/). Quick Connect also accepts other protocol addresses, such as `rdp://pc.example.com:3389` and `serial://COM3?baudRate=9600`.

For a second shell on a connected SSH tab, right-click the tab and select **New Tab on Same Connection** when available. The new shell shares the authenticated connection, so you can continue without a second MFA challenge. To create a bookmark at login, [save the prompted password](/ssh-auth/#save-a-prompted-password) when the option appears.

Quick Connect links cannot enable X11 forwarding, agent forwarding or tunnels that listen on the SSH server. Configure those options in a trusted [SSH bookmark](/ssh-network/).

## Join a shared desktop

Paste the full [Electerm Remote invitation](/electerm-remote/) into **Quick Connect**. For internet sessions, verify the server address and enter the password sent separately. A temporary LAN link already includes the password. Keep it private.

## Wiki reference

- [Quick Connect address and option reference](https://github.com/electerm/electerm/wiki/quick-connect)

## Blog walkthroughs

- [Bookmarks First in Electerm: Why SSH/Telnet/VNC Need a Saved Bookmark, and When Quick Connect Is Enough](https://electerm.org/blogs/bookmark-quick-connect/)
