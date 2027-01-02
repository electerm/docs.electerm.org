---
title: "自定义配色、背景和快捷键"
---

## 预览和应用在线主题

1. 打开**设置 → UI主题 → 在线**。按名称搜索，点击主题名查看终端示例。点击主题旁的链接图标可在浏览器中打开该主题的展示页。
2. 将鼠标移到这一行，点击圆圈里的对勾，在整个 Electerm 界面试用配色。检查自己的提示符、选区和光标是否清晰。
3. 点击**取消**恢复之前的配色，或点击**应用**，在**列表**中保留一份可编辑的本地副本，离线时也能使用。

在**列表**中点击筛选图标，选择标签来筛选主题。点击主题旁的星标，即可在**收藏**里找到它。要按时间自动调整颜色，请参阅[终端主题小组件](/zh-cn/extensions/#选择终端主题小组件)。

## 创建易读的主题

在**设置 → UI主题**中复制一个主题再编辑。界面配色用于应用控件，终端配色影响 shell 文字和 ANSI 输出。保存前查看普通文字、选中文本和带颜色的命令输出。在[主题编辑器](https://theme.electerm.org/)点击 **Copy Config**，粘贴到应用主题表单的文本编辑区，也可以下载后从文件导入。

## 区分不同会话

在**设置 → 终端 → 终端背景图片**中选择本地文件或 URL，调节透明度或模糊程度，直到提示符清晰可读。也可以选文字水印，或单独设置某个书签的背景。图片未显示时，核对本机路径并尝试 DOM 渲染器。macOS 和 Windows 桌面版支持调节**整个窗口**的不透明度；恢复为 1 即完全不透明。

桌面版首次启动时会优先使用受支持的系统语言。要手动指定界面语言，在**设置 → 通用**中选择所需语言，例如乌克兰语或瑞典语。这里还可以调整侧栏工具和全局显示/隐藏热键。默认全局热键为 Ctrl+2；如果与其他应用冲突，换成未占用的组合，在 Electerm 窗口外测试。

## 应用自定义 CSS

将样式粘贴到**设置 → 通用 → 自定义 CSS**，分别检查亮色与暗色主题。保留原有内容便于恢复。如需可复用的外观扩展，例如 大肥鱼终端水印，可在[小组件](/zh-cn/extensions/)中安装并配置。

要将背景图拉伸至整个终端，粘贴以下规则并调整窗格大小。图片会填满窗格，宽高比可能发生变化。

```css
#container .session-batch-active .xterm-screen::before {
  background-size: 100% 100% !important;
}
```

要隐藏固定的建议区域并保留终端配色，可单独试用下面的规则。

```css
.terminal-suggestions-sticky {
  display: none !important;
}
```

删除对应规则即可恢复。也可以在**小组件**中导入 `electerm/electerm-widget-terminal-bg-stretch` 或 `electerm/electerm-widget-hide-ai-suggestions`，通过开关管理。请避免在两处重复应用同一项修改。

## 博客文章

- [在 Electerm 里预览和应用在线主题](https://electerm.org/blogs/online-themes/cn/)
- [electerm 主题编辑器：设计一个主题，实时看它变色](https://electerm.org/blogs/theme-editor/cn/)
- [electerm 窗口不透明度：让终端直接透过去](https://electerm.org/blogs/window-opacity/cn/)
- [Electerm 终端背景：图片、文字与五个滤镜](https://electerm.org/blogs/terminal-background/cn/)
