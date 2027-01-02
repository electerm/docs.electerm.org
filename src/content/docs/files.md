---
title: "Transfer, compare and edit files"
---

## Upload a file over SSH

1. Open an SSH bookmark with SFTP enabled. Select the SFTP tab or use the two-rectangle **split view** button above the shell to keep both visible.
2. Choose the source and destination in the two address bars. Drag a small file from the local pane to the remote one. Watch progress in the footer of the active file pane, then check the size at the destination.
3. To download, drag in the other direction. On desktop, right-click a single remote file and choose **Download to folder…** to pick a different destination. For a name conflict, compare the files before choosing overwrite or skip. Open the transfer queue to pause, resume or cancel when available.

In **Settings → General → SFTP → Size**, choose **MB** (decimal) or **MiB** (binary). Select **B** to compare exact byte counts. On desktop, **Move deleted local files to Trash** is on by default. **Remote deletions bypass the local Trash.** Check the pane and path before deleting.

## Browse matching folders with synchronized browsing

1. Show both SFTP panes. Open the project root on each side, for example `~/code/app` under **Local** and `/var/www/app` under **Remote**.
2. Wait for both lists to load. Click the **Synchronized browsing** link icon between the pane headings.
3. Double-click `src` in either pane, or select it and press Enter. Both panes open their own `src` folder. Use `..` or the up arrow to move both up a level.

If either folder is missing or inaccessible, a warning identifies the path and both panes stay where they are. Click the link again to browse independently. Synchronized browsing is off by default and turns off when you reconnect.

**Only navigation is linked.** Files stay untouched until you transfer or edit them. Typing a path, choosing Home or using history moves just that pane. The next time you open a folder, Electerm looks for it under both current paths. The [paperclip in the session toolbar](#keep-sftp-in-the-shells-working-directory) separately makes the remote pane follow the shell.

## Find a file in one pane

Click in the local or remote file list and press **Ctrl+F** (**⌘F** on macOS). Type part of the name to filter that list. With an input method such as Pinyin, the filter updates when you confirm a candidate. Press **Esc** to clear the filter and close it.

## Download a folder from a restricted server

Start a folder download as usual. If the server refuses to run remote commands (`exec`), Electerm can copy the folder over SFTP alone. Both the `tar` and SFTP methods follow symbolic links. Check links first if they point to large directories or files outside the folder you meant to copy.

Deleting a symbolic link to a folder over SFTP removes the link and leaves the target folder intact. If you open the link first, changes you make inside it affect the target files. You can also open linked folders over FTP.

## Edit remote text or open a binary file

- **Built-in editor.** Double-click a small remote text file. Check its path, save a change and reopen it to verify the result.
- **External text editor on desktop.** In **Settings → General → SFTP · Text editor**, enter the editor command or executable path and enable **Auto open**. Double-click a small text file. Keep the SFTP session open while you work. Electerm watches the local copy and writes saved changes back to the remote file. Verify the remote content before disconnecting. Turn off **Auto open** to use the built-in editor again.
- **System app on desktop.** Right-click a trusted remote file, such as a PDF, and choose **Open**. The system viewer gets a temporary local copy. To send edits back, save a copy and upload it explicitly.

Use properties to inspect size, ownership and permissions. Select two files with the same extension and right-click **Compare** to check attributes and, for text files, the content. Save frequent directories as address bookmarks.

## Arrange the terminal and SFTP panes

1. Turn on split view in the SSH toolbar, then open **⋮ → Terminal · Layout**. The filled half of each icon shows where the terminal goes. Choose left, right, top or bottom. **Auto** switches between side-by-side and stacked panes as the tab changes shape.
2. Drag the divider to resize the panes. Select **Hide local files** for more remote space. Clear it to browse your computer again.

New sessions inherit the position, divider size and local pane visibility. Other open tabs keep their layouts. To start with both panes visible, enable **Show terminal and SFTP in split view** in **Settings → Terminal**. To arrange several tabs, use [workspaces](/workspaces/).

## Paste a screenshot into an SSH terminal

Copy an image to the clipboard. In a desktop SSH session with SFTP enabled, press **Alt+V** and wait for a path such as `/tmp/electerm-<id>.png`. Electerm uploads the PNG to the remote host over SFTP and pastes its path into the active terminal. Review the path before pressing Enter.

If the prompt or input changes during upload, Electerm can finish the upload without pasting. Check the warning for the remote path. The server needs working SFTP and a writable `/tmp` directory.

## Keep SFTP in the shell’s working directory

Toggle the paperclip in the session toolbar, then run `cd` to another directory in a normal shell prompt. The remote pane should follow. Shell integration reports the working directory; nested shells, full-screen programs and unusual prompts can interfere. If navigation becomes unreliable, turn off the paperclip and enter the path directly. The Terminal settings can set the default for new tabs.

## FTP, FTPS and transfers inside a terminal

For a file-only server, create an **FTP** bookmark with its host, account and port. Select **Secure** if the service uses FTPS. SFTP uses SSH and belongs in an SSH bookmark.

If FTP login works but folder listings or transfers fail, check the switches below **Secure** in the FTP bookmark. Both default to off and apply only to direct IPv4 connections without a proxy.

- **Ignore PASV IP** uses the login server’s address and the port from the PASV reply. Try it for `PASV returned another host`.
- **Skip EPSV (IPv4)** goes straight to PASV. Try it if EPSV times out but PASV works.

Choose **Save and connect**, open a folder and download a small file. Testing login alone does not test the data connection.

Drop a local file onto an SSH terminal to choose **trz** or **rz** when the matching receiver is installed remotely. **Paste path** writes the quoted path into the command line. To receive a file from a remote shell, use its corresponding `tsz` or `sz` sender. A local terminal accepts dropped paths. For two remote locations, check both session names and destination directories before starting a transfer.

In **Settings → Terminal**, choose a **sz / tsz download folder** to receive files there across sessions on this device. Clear the field to choose a location each time. This setting applies to terminal transfers. The SFTP pane has its own destination picker.

Watch the [terminal and SFTP split-view demonstration](https://electerm.org/videos/electerm-terminal-and-sftp-split-view/) to see the two panes in the same tab.

## FTP passive mode

If login works but listing a folder or transferring a file fails, edit the **FTP** bookmark. These switches apply to direct IPv4 connections. Proxied transfers use a separate negotiation path. Look below **Secure** and change only the switches that match the failure.

| Symptom | Ignore PASV IP | Skip EPSV (IPv4) |
| --- | --- | --- |
| Both operations work | Off | Off |
| PASV returns a different host, often 127.0.0.1 | On | Off |
| EPSV times out or is refused, and PASV works | Off | On |
| Both failures occur | On | On |

**Ignore PASV IP** keeps the control connection’s host and uses the port from PASV. **Skip EPSV** tries PASV directly on IPv4. Save and reconnect, open a directory, then transfer a small file. If neither switch helps, check the server’s passive port range and firewall.

## Wiki reference

- [FTP passive mode and bookmark options](https://github.com/electerm/electerm/wiki/FTP-passive-mode)
- [How the terminal reports its working directory](https://github.com/electerm/electerm/wiki/How-Electerm-Gets-the-Current-Working-Directory-%28pwd%29-in-Terminal-When-%22SFTP-Follow-Terminal-Path%22-Is-Enabled)
- [Path-follow limitations](https://github.com/electerm/electerm/wiki/Warning-about-sftp-follow-ssh-path-function)

## Blog walkthroughs

- [Synchronized browsing in the SFTP file manager](https://electerm.org/blogs/sftp-synchronized-browsing/)
- [Choose where the terminal goes in split view](https://electerm.org/blogs/split-view-layout/)
- [Terminal + SFTP Split View in Electerm: One Click, Both Panes Together](https://electerm.org/blogs/terminal-sftp-split-view/)
- [Drag File to Terminal in Electerm: Upload with trz/rz or Just Paste the Path](https://electerm.org/blogs/drag-file-to-terminal/)
- [SFTP Path Follow Terminal in Electerm: One Location, Two Views](https://electerm.org/blogs/sftp-path-follow-terminal/)
