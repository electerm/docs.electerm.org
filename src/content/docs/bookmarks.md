---
title: "Save, organize and share connections"
---

In the bookmarks sidebar choose **New**, pick the protocol, and enter the host, port and account. Give the bookmark a title you will recognize in a tab. For SSH, enable SFTP if you want the file browser. Save, open the bookmark and check the hostname before doing any work.

## Reuse settings across hosts

Under **Settings → Profiles**, create a profile for common authentication settings. Select it in the bookmark’s authentication form. Mark a profile **Default** to preselect it when creating bookmarks. If you already have OpenSSH host entries, open the SSH config importer, review the hosts it found and import the ones you need.

## Organize the tree

Group hosts by project or environment. The square beside the title opens the icon picker for a bookmark or category. Use a built-in icon for a mark that travels across computers. A local image path requires the image on each machine. The double-click-to-open preference helps when you often select entries in the sidebar or history without opening a connection.

## Export a project or update a saved password

1. In **Settings → Bookmarks**, use the pencil above the tree to enter selection mode. Tick individual rows or a category and check the selected count.
2. Choose **Export** for a file containing those entries. Selecting a category includes its descendants. For one bookmark, its copy controls offer a connection string or the full JSON record. Check for embedded credentials before sharing either.
3. After changing a password on the server, open **Settings → Passwords**, edit the old value and review the affected bookmarks before saving. This updates the saved copies in Electerm.

## Wiki reference

- [Default profile for new bookmarks](https://github.com/electerm/electerm/wiki/Default-Profile)

## Blog walkthroughs

- [Bookmark and Category Icons - Give Every Connection a Face](https://electerm.org/blogs/bookmark-and-category-icons/)
- [Bookmark Multi-Select: Delete or Export a Dozen at Once](https://electerm.org/blogs/bookmark-multi-select/)
- [Copy a Bookmark: One Line to Paste Anywhere, or the Whole Record as JSON](https://electerm.org/blogs/copy-bookmark-data/)
- [Open a Bookmark on Double Click: One Setting for File-Manager Muscle Memory](https://electerm.org/blogs/double-click-open-bookmark/)
- [Password Management in Electerm: See Every Password, Rotate Them in One Click](https://electerm.org/blogs/password-management/)
