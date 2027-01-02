---
title: "Open an RDP, VNC, SPICE or web session"
---

If both computers run Electerm desktop, [share the primary display with Electerm Remote](/electerm-remote/). Connect directly on a trusted LAN or use the free service or a self-hosted server over the internet. For an existing RDP, VNC or SPICE server, choose the matching bookmark below.

## Connect to a Windows desktop

Create an **RDP** bookmark, enter the PC’s hostname and RDP port (usually 3389), then supply the login details. Set network level authentication to match the server. Save and open the bookmark. On Windows you can switch on **Open with the local RDP client** in the bookmark’s Auth tab to launch Remote Desktop Connection in its own window. This is useful when a server requires a feature available in the Windows client.

## Transfer files through the RDP clipboard

In the built-in RDP tab, open **File transfers** in the toolbar. The server must allow clipboard redirection. Select individual files or archive a folder first.

- **Local → Remote.** Click **Choose file**, or drop or paste files into the panel. Once the files are ready, open the destination folder on the remote desktop. Click **Paste** in the panel to send Ctrl+V to the active remote window.
- **Remote → Local.** Copy files on the remote desktop. Check the names under **Remote → Local**, click **Download to folder** and choose a local folder. If several files appear, use the download button beside a file to save just that one.

## Choose VNC or SPICE

- **VNC** connects to a VNC server using the host, port and server credentials. Enable **view only** for observation. Use viewport scaling to fit the window. On a slow connection, lower image quality and test the result. If authentication fails, check the server’s supported security type. In an interactive session, Electerm sends changed local clipboard text to the server when you click in the desktop or use a paste shortcut such as **Ctrl+V**. After reconnecting, the next click or paste can send the same text again.
- **SPICE** opens a virtual machine’s graphical console. Import the console’s `.vv` file or fill in its host and port. For a TLS console, enter the CA certificate and certificate subject supplied by the virtualization platform. Refresh an expired console ticket at that platform.
- **Web** bookmarks open an HTTP or HTTPS page in a tab. Enter the full URL and save it alongside the related host. The bookmark can hide the address bar when used as a dedicated dashboard.

## RDP compatibility

The built-in client works with modern Windows hosts such as Windows 11 and Windows Server 2016. Older hosts including Windows Server 2008 and 2012, third-party servers and nonstandard configurations may reject the connection or lack features.

The built-in tab transfers files through the clipboard. Use the native Windows client if you need drive or USB redirection, audio or multiple monitors.

First verify the host, port and Network Level Authentication setting. On Windows, try **Open with the local RDP client** on the bookmark’s **Auth** tab. If that works, report the server version and the built-in client’s error. A successful connection with a failed file transfer is a separate issue. Check clipboard redirection on the server.

## Wiki reference

- [Known VNC compatibility issues](https://github.com/electerm/electerm/wiki/VNC%E2%80%90session%E2%80%90known%E2%80%90issues)

## Blog walkthroughs

- [Open an electerm bookmark in Windows Remote Desktop](https://electerm.org/blogs/windows-local-rdp/)
