---
title: "阅读输出并调整终端输入"
---

通过本地终端书签复用 shell、起始目录和显示设置。使用终端搜索查找滚动缓冲区里的文字。选中输出中的 Unix 时间戳可查看转换后的时间。在终端设置中添加关键词高亮规则，例如正则表达式 `WARN|ERROR` 可以同时突出这两个单词。

## 调整当前会话

| 遇到的情况 | 设置方法 |
| --- | --- |
| 长行不便比较 | 在会话菜单中切换自动换行。 |
| 输入建议遮住命令行 | 在会话菜单中切换**显示命令建议**。 |
| tmux 接管鼠标，但想用鼠标选字 | 启用**鼠标事件需要 Alt**。平时拖选可在本地复制；要让终端程序接收鼠标事件时，按住 Alt（Mac 上是 Option）。 |
| 退格键显示异常字符 | 用 Shift+Backspace 试另一个字节，在 **⋮ → 终端退格键序列**中选择 DEL 或 BS。 |
| 设备要求特定行尾 | 在 **⋮ → Shift+Enter** 选择 LF、CR 或 CRLF，同时检查 Telnet 或串口书签的发送行尾。 |
| 个别服务器出现乱码 | 将书签的**编码**与远端字符集匹配，例如 GBK；**ENV:LANG** 应选择远端实际安装的对应区域设置。 |

在**设置 → 终端**调整通用偏好，在**快捷键**里查看或修改按键绑定。小屏幕上可使用触屏快捷栏输入 Esc、Ctrl、Tab 等键。

## 显示图片和保持连接

在 SSH 或本地书签中启用**支持终端图像**，保存并重新连接，再使用 `imgcat` 等支持图像的程序。可显示 SIXEL 和 iTerm 内联图像，对 Kitty 图形协议的支持是部分的。

如果空闲的 SSH 连接容易断开，可设置 SSH 保活间隔。会话工具栏中的心跳按钮有另外一种行为：它可以向空闲终端发送换行。请在适合接收该输入的 shell 提示符使用，当程序停在等待回答的位置时关闭。

## 保存会话日志

右键点击终端，选择**保存终端日志到文件**，可包含当前缓冲区及后续输出。只需记录接下来的一段时，选择**录制**，指定日志文件，复现操作后选择**停止录制**。分享前先检查文件内容。终端信息面板中可以查看日志位置和时间戳设置。

## Wiki 参考

- [退格键序列](https://github.com/electerm/electerm/wiki/Terminal-Backspace-sequence)
- [Shift+Enter 与行尾](https://github.com/electerm/electerm/wiki/Terminal-Shift-Enter-sequence)
- [显示命令建议](https://github.com/electerm/electerm/wiki/Terminal-command-suggestions)
- [终端自动换行](https://github.com/electerm/electerm/wiki/Disable-terminal-wrapping)
- [终端程序中的鼠标选择](https://github.com/electerm/electerm/wiki/Mouse-events-require-alt)
- [连接使用特殊字符编码的服务器](https://github.com/electerm/electerm/wiki/Connecting-to-Servers-with-Special-Character-Encoding)
- [终端图像协议](https://github.com/electerm/electerm/wiki/Terminal-image-support)
- [关键词高亮表达式](https://github.com/electerm/electerm/wiki/Terminal-keywords-highlight-regular-expression-exmaples)
- [SSH 保活设置](https://github.com/electerm/electerm/wiki/Keep-SSH-Session-Alive)

## 博客文章

- [在 Electerm 里一眼读懂任意 Unix 时间戳](https://electerm.org/blogs/timestamp-tooltip/cn/)
- [既保留 tmux 滚轮，又拿回拖选复制：鼠标事件需要按下 Alt 键](https://electerm.org/blogs/mouse-events-require-alt/cn/)
- [让图片直接显示在 Electerm 终端里](https://electerm.org/blogs/terminal-image-support/cn/)
- [electerm 连接特殊字符编码的服务器（GBK、Big5、Shift_JIS 等）](https://electerm.org/blogs/special-character-encoding/cn/)
- [会话保活：点亮心跳图标，让会话真的不掉线](https://electerm.org/blogs/session-keepalive/cn/)
