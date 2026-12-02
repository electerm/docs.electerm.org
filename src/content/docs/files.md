---
title: "Transfer, compare and edit files"
---

## Upload a file over SSH

1. Open an SSH bookmark with SFTP enabled. Select the SFTP tab or use the two-rectangle **split view** button above the shell to keep both visible.
2. Use the address bar in each file pane to choose a local source and remote destination. Drag a small file across. Watch the transfer queue and confirm that the destination lists the file with the expected size.
3. To download, reverse source and destination. For a name conflict, inspect the two files before choosing overwrite or skip. Use the queue to pause, resume or cancel a transfer when the transport offers it.

Double-click a small remote text file to edit it. Confirm the remote path before saving and reopen the file to check the change. Use file properties to inspect size, ownership and permissions. For a comparison, select two files with the same extension, right-click and choose **Compare**. Review their attributes, then use the text comparison for readable files. Save frequently visited directories as address bookmarks.

## Keep SFTP in the shell’s working directory

Toggle the paperclip in the session toolbar, then run `cd` to another directory in a normal shell prompt. The remote pane should follow. Shell integration reports the working directory; nested shells, full-screen programs and unusual prompts can interfere. If navigation becomes unreliable, turn off the paperclip and enter the path directly. The Terminal settings can set the default for new tabs.

## FTP, FTPS and transfers inside a terminal

For a file-only server, create an **FTP** bookmark with its host, account and port. Select **Secure** if the service uses FTPS. SFTP uses SSH and belongs in an SSH bookmark.

Drop a local file onto an SSH terminal to choose **trz** or **rz** when the matching receiver is installed remotely. **Paste path** writes the quoted path into the command line. To receive a file from a remote shell, use its corresponding `tsz` or `sz` sender. A local terminal accepts dropped paths. For two remote locations, check both session names and destination directories before starting a transfer.

Watch the [terminal and SFTP split-view demonstration](https://electerm.org/videos/electerm-terminal-and-sftp-split-view/) to see the two panes in the same tab.

## Wiki reference

- [How the terminal reports its working directory](https://github.com/electerm/electerm/wiki/How-Electerm-Gets-the-Current-Working-Directory-%28pwd%29-in-Terminal-When-%22SFTP-Follow-Terminal-Path%22-Is-Enabled)
- [Path-follow limitations](https://github.com/electerm/electerm/wiki/Warning-about-sftp-follow-ssh-path-function)

## Blog walkthroughs

- [Terminal + SFTP Split View in Electerm: One Click, Both Panes Together](https://electerm.org/blogs/terminal-sftp-split-view/)
- [Drag File to Terminal in Electerm: Upload with trz/rz or Just Paste the Path](https://electerm.org/blogs/drag-file-to-terminal/)
- [SFTP Path Follow Terminal in Electerm: One Location, Two Views](https://electerm.org/blogs/sftp-path-follow-terminal/)
