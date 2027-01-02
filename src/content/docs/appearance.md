---
title: "Customize colors, backgrounds and shortcuts"
---

## Preview and apply an online theme

1. Open **Settings → UI Themes → Online**. Search by name and click a theme’s name to see a sample terminal. Click the link icon beside the theme to open its gallery page in your browser.
2. Hover over the row and click the circled checkmark to try the colors across Electerm. Check your own prompt, selection and cursor.
3. Choose **Cancel** to restore the previous colors or **Apply** to keep an editable local copy under **List**. You can use that copy offline.

In **List**, click the filter icon and choose a tag to narrow the choices. Click the star beside a theme to keep it in **Favorites**. For automatic changes by time of day, see [terminal theme widgets](/extensions/#choose-a-terminal-theme-widget).

## Create a readable theme

Open **Settings → UI Themes** and edit a copy of a theme. The UI palette applies to the interface. Terminal colors affect shell text and ANSI output. Preview normal text, a selection, and colored command output before saving. In the [theme editor](https://theme.electerm.org/), use **Copy Config** and paste into the app theme form’s text editor, or download the file and import it.

## Distinguish sessions visually

Under **Settings → Terminal → Terminal background image**, choose a local file or URL. Adjust opacity or blur until the prompt stays readable. You can also choose a text watermark or set a bookmark-specific background. When an image is missing, check that the path exists on this machine and try the DOM renderer. For a translucent **whole window**, use window opacity on macOS or Windows desktop; restore the slider to 1 for full opacity.

The desktop interface initially follows the operating system language when supported. In **Settings → General**, select a language such as Ukrainian or Swedish to override it. You can also adjust the sidebar tools and global show/hide hotkey here. The default show/hide shortcut is Ctrl+2. If another app claims it, assign an unused combination and test from outside Electerm.

## Apply a small CSS change

Paste a rule into **Settings → General → Custom CSS** and check both themes. Keep a copy of the original value so you can revert the change. For a reusable visual extension such as Fatfish Terminal Watermark, install and configure it in [Widgets](/extensions/).

To stretch a background image across the terminal, paste this rule and resize the pane. The image fills the pane even when the aspect ratio changes.

```css
#container .session-batch-active .xterm-screen::before {
  background-size: 100% 100% !important;
}
```

To hide the sticky suggestion area without changing the terminal colors, try this rule separately.

```css
.terminal-suggestions-sticky {
  display: none !important;
}
```

Remove the rule to undo it. For a switch you can turn off under **Widgets**, import `electerm/electerm-widget-terminal-bg-stretch` or `electerm/electerm-widget-hide-ai-suggestions` instead. Avoid applying the same change in both places.

## Blog walkthroughs

- [Preview and apply online themes](https://electerm.org/blogs/online-themes/)
- [Electerm Theme Editor: Design a Theme, Watch It Repaint](https://electerm.org/blogs/theme-editor/)
- [Window Opacity in Electerm: See Through Your Terminal](https://electerm.org/blogs/window-opacity/)
- [Electerm Terminal Background: Images, Text, and Five Filters](https://electerm.org/blogs/terminal-background/)
