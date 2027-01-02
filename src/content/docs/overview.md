---
title: "Find your way around Electerm"
---

Electerm opens local shells, remote terminals, graphical desktops and file browsers in tabs. Start with the machine or device you want to work on.

| I want to… | Start here |
| --- | --- |
| Run commands on this computer | Open a local terminal from the new-tab menu. Type `pwd` in a Unix shell or PowerShell to see where you are. |
| Sign in to a server | [Quick Connect](/quick-connect/) opens one SSH session. [Bookmarks](/bookmarks/) remember the connection for tomorrow. |
| Move or edit a remote file | Open the [SFTP pane](/files/) on an SSH connection, or create an FTP bookmark for a file-only service. |
| Help someone on another computer | Use [Electerm Remote](/electerm-remote/) to share a desktop over a LAN, the free internet service or your own server. |
| See a remote desktop or virtual machine | Choose [RDP, VNC or SPICE](/desktops/) according to the service running on it. |
| Talk to a switch or board | Use a [serial or Telnet bookmark](/consoles/) so you can configure the device’s line settings. |

## Follow a file from the shell to the desktop

1. Open an SSH bookmark with SFTP enabled. Run `hostname` and check that the shell is on the intended computer.
2. Open split view from the session toolbar. In the remote file pane, navigate to a directory you own. Transfer a small text file and confirm its name in the destination.
3. Open a second tab and arrange both tabs in a [workspace](/workspaces/). Save the layout so you can reconnect to the same set of hosts later.
4. When a command becomes part of your routine, [save it as a quick command](/quick-commands/). To take your bookmarks to a second computer, [export or sync your data](/sync/).

Use **⋮** in the bookmarks sidebar to expand the tree or open several connections. The **Layout** menu at the left of the tab bar arranges sessions. On desktop, you can also [drag tabs between windows](/workspaces/#move-a-tab-between-windows). Each session has its own toolbar. The footer gives you access to history and quick commands.

Pinch with two fingers on a touchpad or touchscreen to zoom the whole interface, including tabs and side panels.

## Find and edit a setting

1. Open **Settings → General** or **Settings → Terminal**. In **Form**, search for `terminalBell` or a label such as `bell`. Results cover both pages and show the section each match belongs to.
2. Clear the search to use **Jump to section**. When the settings panel shows two columns, drag the divider to make room for long labels.
3. For a precise edit, open **Terminal → JSON**. Find `"scrollOnEraseInDisplay"`, note its original value and change it to `true` to preserve output on screen clear. **Valid edits apply as you type.** Correct any highlighted error, then return to **Form** and check the switch. To undo the change, restore the original value.

The JSON editor shows editable fields for the current page. Removing a key from the text leaves its saved value unchanged.

For a visual tour, watch the [Electerm usage demo](https://electerm.org/videos/electerm-usage-demo/).

## Wiki reference

- [Electerm wiki home](https://github.com/electerm/electerm/wiki/Home)

## Blog walkthroughs

- [Introducing Electerm - Free Open-Source Terminal and SSH Client](https://electerm.org/blogs/electerm-introduction/)
- [Electerm Intro Video — 100% AI Generated, From Script to Voiceover](https://electerm.org/blogs/ai-generated-intro-video/)
