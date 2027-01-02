---
title: "Save, organize and share connections"
---

Click **+** in the bookmarks sidebar to create a bookmark. Pick the protocol at the top of the form, give the connection a recognizable title and enter the host and port. For SSH, open **Authentication** to choose the account and [sign-in method](/ssh-auth/). For file browsing, check that **Advanced → SFTP** is enabled. Save, open the bookmark and check the hostname.

To run a command at each SSH login, open **Authentication → Run script**. See [startup scripts and Expect](/automation/#wait-for-a-prompt-at-ssh-login) for a test that waits for a prompt before replying.

For an [Electerm Remote bookmark](/electerm-remote/#save-a-computer-for-later), enter the LAN address and port or paste the full internet **Static link** into **Host**. Use Quick Connect for one-time invitations.

## Reuse settings across hosts

Under **Settings → Profiles**, create a profile for common authentication settings. Select it in the bookmark’s authentication form. Mark a profile **Default** to preselect it when creating bookmarks. If you already have OpenSSH host entries, open the SSH config importer, review the hosts it found and import the ones you need.

## Organize the tree

The number beside a bookmark in the sidebar and the tab bar’s **+** menu counts open tabs from that bookmark. Closing a tab reduces the count. The badge disappears when you close the last one.

Group hosts by project or environment. The square beside the title opens the icon picker for a bookmark or category. Use a built-in icon for a mark that travels across computers. A local image path requires the image on each machine. The double-click-to-open preference helps when you often select entries in the sidebar or history without opening a connection.

Drag a category onto another category. Drop on the **top third** to put it before the target, the **middle** to nest it inside, or the **bottom third** to put it after. For example, drop *Staging* in the middle of *Project A* to make it a subcategory. The default category must stay at the top level.

To move one bookmark into a category, drop it on the category name. To reorder bookmarks, drop above or below another bookmark.

Use **⋮** at the top of the sidebar to expand or collapse the tree or select several bookmarks to open. On a category’s row, choose **… → Open all bookmarks in this category**. This opens bookmarks in the category and all nested subcategories.

## Export a project or update a saved password

1. In **Settings → Bookmarks**, use the pencil above the tree to enter selection mode. Tick individual rows or a category and check the selected count.
2. Choose **Export** for a file containing those entries. Selecting a category includes its descendants. For one bookmark, its copy controls offer a connection string or the full JSON record. Check for embedded credentials before sharing either.
3. After changing a password on the server, open **Settings → Passwords**, edit the old value and review the affected bookmarks before saving. This updates the saved copies in Electerm.

To import just one bookmark, save its full JSON record in a file and use the bookmark importer. A local terminal bookmark can be imported without a host address.

To change one field across a group, see [editing bookmarks with Agent mode](/ai-agent/#edit-or-delete-multiple-bookmarks). Export a backup first.

## Wiki reference

- [Default profile for new bookmarks](https://github.com/electerm/electerm/wiki/Default-Profile)

## Blog walkthroughs

- [Bookmark and Category Icons - Give Every Connection a Face](https://electerm.org/blogs/bookmark-and-category-icons/)
- [Bookmark Multi-Select: Delete or Export a Dozen at Once](https://electerm.org/blogs/bookmark-multi-select/)
- [Copy a Bookmark: One Line to Paste Anywhere, or the Whole Record as JSON](https://electerm.org/blogs/copy-bookmark-data/)
- [Open a Bookmark on Double Click: One Setting for File-Manager Muscle Memory](https://electerm.org/blogs/double-click-open-bookmark/)
- [Password Management in Electerm: See Every Password, Rotate Them in One Click](https://electerm.org/blogs/password-management/)
