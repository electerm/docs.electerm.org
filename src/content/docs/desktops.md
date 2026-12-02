---
title: "Open an RDP, VNC, SPICE or web session"
---

## Connect to a Windows desktop

Create an **RDP** bookmark, enter the PC’s hostname and RDP port (usually 3389), then supply the login details. Set network level authentication to match the server. Save and open the bookmark. On Windows you can switch on **Open with the local RDP client** in the bookmark’s Auth tab to launch Remote Desktop Connection in its own window. This is useful when a server requires a feature available in the Windows client.

In the built-in session, use the **upload** button to select local files. When the icon flashes, paste in the destination folder on the remote desktop. To bring a file back, copy it on the remote desktop, wait for the **download** button to flash, click it and choose a local save location. This uses the RDP clipboard channel and requires server-side clipboard redirection.

## Choose VNC or SPICE

- **VNC** connects to a VNC server using the host, port and server credentials. Enable **view only** for observation. Use viewport scaling to fit the window. On a slow connection, lower image quality and test the result. If authentication fails, check the server’s supported security type.
- **SPICE** opens a virtual machine’s graphical console. Import the console’s `.vv` file or fill in its host and port. For a TLS console, enter the CA certificate and certificate subject supplied by the virtualization platform. Refresh an expired console ticket at that platform.
- **Web** bookmarks open an HTTP or HTTPS page in a tab. Enter the full URL and save it alongside the related host. The bookmark can hide the address bar when used as a dedicated dashboard.

## Wiki reference

- [Transfer files through the RDP clipboard](https://github.com/electerm/electerm/wiki/RDP-File-Transfer)
- [RDP server compatibility notes](https://github.com/electerm/electerm/wiki/RDP-Limitation)
- [Known VNC compatibility issues](https://github.com/electerm/electerm/wiki/VNC%E2%80%90session%E2%80%90known%E2%80%90issues)

## Blog walkthroughs

- [Open an electerm bookmark in Windows Remote Desktop](https://electerm.org/blogs/windows-local-rdp/)
