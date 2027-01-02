---
title: "Jump hosts, tunnels and graphical SSH apps"
---

## Reach a host through a gateway

Enter the final destination on the SSH bookmark. In **Connection Hopping**, add each intermediate host with its own username and authentication. Read the route preview from left to right: laptop, first gateway, next gateway, destination. This is especially important when opening bookmarks from versions before 1.50.65. Save, reconnect and check the destination with `hostname`.

Enter the proxy URL in the proxy field, for example `https://proxy.example.com:3128` or `socks5://127.0.0.1:1080`. Electerm supports HTTP and HTTPS proxies and treats `socks://` as SOCKS5. Use a session-specific setting if only one bookmark needs the proxy.

A **proxy command** runs a local connector that provides the SSH transport. For NetBird, check that the desktop can run the NetBird client and complete its sign-in before testing the bookmark.

## Preview a service through an SSH session

Suppose your development app listens on port 3000 on the SSH server. Open the plug icon in the connected SSH tab, select **New SSH tunnel → L→R**, and choose an unused local port such as 8080. Set the local host to `127.0.0.1` and the remote destination to `127.0.0.1:3000` using the separate host and port fields. Start it and open `http://127.0.0.1:8080` on your computer. Stop the row to free the port. Add it to the bookmark if it should start again after reconnecting.

| Mode | Listener | Destination is reached from |
| --- | --- | --- |
| L→R | Client | SSH server |
| R→L | SSH server | Client |
| -D SOCKS | Client | SSH server, per SOCKS request |
| -R SOCKS | SSH server | Client, per SOCKS request |

When importing OpenSSH config, check the destination in each `RemoteForward` entry. For example, `RemoteForward 9000 localhost:3000` forwards from server port 9000 to port 3000 on your computer (**R→L**). Without a destination, `RemoteForward 9000` creates a SOCKS listener on the server (**-R SOCKS**).

In separate IPv6 host and port fields, enter the bare address such as `::1`. If a tunnel fails, check the listener port, the service address as seen from the destination side, and whether the server permits forwarding.

## Display a remote X11 application

Start an X server on your workstation, enable **Advanced → x11** in the SSH bookmark and reconnect to an SSH server that permits X11 forwarding. From the remote shell launch a graphical application installed there. If it cannot open a display, check that the local X server was running before the SSH connection was established.

Quick Connect addresses and deep links cannot turn on X11 forwarding. If you opened a link, review the host and enable forwarding yourself in its saved bookmark before reconnecting.

### Check the local display

Start the local X server before opening the SSH session. On macOS install XQuartz, log out and back in, then start XQuartz. On Windows start VcXsrv or Xming and check that the display number matches the local server. On Linux check that Xorg or XWayland is running.

If the warning mentions a missing cookie, check `echo "$DISPLAY"` and `xauth list "$DISPLAY"` in a local Unix shell. Keep the cookie private. Make sure the app can find `xauth` on PATH (XQuartz installs it under `/opt/X11/bin`). Restart Electerm in the display session and reconnect. If the remote shell still has an empty `DISPLAY`, ask the administrator to check `X11Forwarding` and the remote installation of `xauth`.

## Proxy URL formats

Enter a complete URL in the global proxy setting or the bookmark’s proxy field. Use the proxy server’s actual port. For a proxy that requires authentication, replace the sample user and password and percent-encode reserved characters in each value.

| Proxy | Example |
| --- | --- |
| HTTP | `http://proxy.example.com:3128` |
| HTTPS | `https://proxy.example.com:3129` |
| SOCKS5 | `socks://127.0.0.1:1080` or `socks5://user:password@proxy.example.com:1080` |
| SOCKS5h | `socks5h://proxy.example.com:1080` |
| SOCKS4 or SOCKS4a | `socks4://proxy.example.com:1080` or `socks4a://proxy.example.com:1080` |

For a literal IPv6 address use brackets, for example `socks5://[::1]:1080`. A **Proxy command** field runs a local program and takes a command line instead of a URL.

## Wiki reference

- [Jump host order since 1.50.65](https://github.com/electerm/electerm/wiki/Connection-Hopping-Behavior-Change-in-electerm-since-v1.50.65)
- [SSH tunnel modes and fields](https://github.com/electerm/electerm/wiki/How-to-use-ssh-tunnel)
- [Proxy commands and NetBird](https://github.com/electerm/electerm/wiki/SSH-Proxy-Command-and-NetBird-Support)

## Blog walkthroughs

- [Connection Hopping in Electerm: Jump Hosts Without the ProxyJump Dance](https://electerm.org/blogs/connection-hopping/)
- [SSH Tunnels in Electerm: Local, Remote, Dynamic (SOCKS) and Reverse SOCKS Without the Flags](https://electerm.org/blogs/ssh-tunnels/)
- [SSH Tunnels Over IPv6 in Electerm — Yes to All Four Modes, No to \[::1\]](https://electerm.org/blogs/ssh-tunnel-ipv6/)
- [Manage SSH tunnels during a session](https://electerm.org/blogs/manage-ssh-tunnels-during-a-session/)
