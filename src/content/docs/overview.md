---
title: "Find your way around Electerm"
---

Electerm opens local shells, remote terminals, graphical desktops and file browsers in tabs. Start with the machine or device you want to work on.

| I want to… | Start here |
| --- | --- |
| Run commands on this computer | Open a local terminal from the new-tab menu. Type `pwd` in a Unix shell or PowerShell to see where you are. |
| Sign in to a server | [Quick Connect](/quick-connect/) opens one SSH session. [Bookmarks](/bookmarks/) remember the connection for tomorrow. |
| Move or edit a remote file | Open the [SFTP pane](/files/) on an SSH connection, or create an FTP bookmark for a file-only service. |
| See a remote desktop or virtual machine | Choose [RDP, VNC or SPICE](/desktops/) according to the service running on it. |
| Talk to a switch or board | Use a [serial or Telnet bookmark](/consoles/) so you can configure the device’s line settings. |

## Follow a file from the shell to the desktop

1. Open an SSH bookmark with SFTP enabled. Run `hostname` and check that the shell is on the intended computer.
2. Open split view from the session toolbar. In the remote file pane, navigate to a directory you own. Transfer a small text file and confirm its name in the destination.
3. Open a second tab and arrange both tabs in a [workspace](/workspaces/). Save the layout so you can reconnect to the same set of hosts later.
4. When a command becomes part of your routine, [save it as a quick command](/quick-commands/). To take your bookmarks to a second computer, [export or sync your data](/sync/).

The sidebar holds saved connections. The toolbar above a session changes with its protocol. The footer gives the current terminal access to history and quick commands. Settings holds configuration that you can reuse across tabs.

For a visual tour, watch the [Electerm usage demo](https://electerm.org/videos/electerm-usage-demo/).

## Wiki reference

- [Electerm wiki home](https://github.com/electerm/electerm/wiki/Home)

## Blog walkthroughs

- [Introducing Electerm - Free Open-Source Terminal and SSH Client](https://electerm.org/blogs/electerm-introduction/)
- [Electerm Intro Video — 100% AI Generated, From Script to Voiceover](https://electerm.org/blogs/ai-generated-intro-video/)
