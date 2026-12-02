---
title: "Customize colors, backgrounds and shortcuts"
---

## Create a readable theme

Open **Settings → Themes** and edit a copy of a theme. The UI palette applies to the interface; terminal colors affect shell text and ANSI output. Preview normal text, a selection, and colored command output before saving. In the [theme editor](https://theme.electerm.org/), use **Copy Config** and paste into the app theme form’s text editor, or download the file and import it.

## Distinguish sessions visually

Under **Settings → Terminal → Terminal background image**, choose a local file or URL. Adjust opacity or blur until the prompt stays readable. You can also choose a text watermark or set a bookmark-specific background. When an image is missing, check that the path exists on this machine and try the DOM renderer. For a translucent **whole window**, use window opacity on macOS or Windows desktop; restore the slider to 1 for full opacity.

To change the interface language, sidebar tools or global show/hide hotkey, open Settings and look for the corresponding common or shortcut control. The default show/hide shortcut is Ctrl+2. If another app claims it, assign an unused combination and test from outside Electerm.

## Apply a small CSS change

Paste a rule into **Settings → Common → Custom CSS** and check both themes. Keep a copy of the original value so you can revert the change. For a reusable visual extension such as the Fatfish terminal watermark, install and configure it in [Widgets](/extensions/).

## Wiki reference

- [Custom CSS examples](https://github.com/electerm/electerm/wiki/Custom-CSS-examples)

## Blog walkthroughs

- [Electerm Theme Editor: Design a Theme, Watch It Repaint](https://electerm.org/blogs/theme-editor/)
- [Window Opacity in Electerm: See Through Your Terminal](https://electerm.org/blogs/window-opacity/)
- [Electerm Terminal Background: Images, Text, and Five Filters](https://electerm.org/blogs/terminal-background/)
