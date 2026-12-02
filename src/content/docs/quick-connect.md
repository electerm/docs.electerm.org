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

Create an SSH bookmark for a server you visit regularly. If you sign in with a key, see [how Electerm stores SSH key content and paths](https://github.com/electerm/electerm/wiki/SSH-Key-Content-vs-Key-Path). The [Quick Connect reference](https://github.com/electerm/electerm/wiki/quick-connect) lists address formats for RDP, VNC, serial, and other protocols.
