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
| 个别服务器出现乱码 | 将书签的**编码**与远端字符集匹配，例如 GBK。清空 SSH 书签的 **ENV:LANG** 可沿用远程系统的语言环境，也可以指定远端已安装的对应区域设置。重新连接后验证。 |

在**设置 → 终端**调整通用偏好，在**捷径**里查看或修改快捷键。小屏幕上可使用触屏快捷栏输入 Esc、Ctrl、Tab 等键。

## 粘贴前编辑大段文本

默认情况下，粘贴超过 500 个字符的文本会弹出确认框。可以直接在**粘贴**框中删掉多余的命令或末尾的换行符。点击**确定**将编辑后的内容粘贴到终端，点击**取消**则不发送任何内容。要恢复弹窗，请在**设置 → 终端**中关闭**禁用大段剪贴板内容粘贴确认**。

## 保留清屏前的输出，识别有活动的标签页

打开**设置 → 终端 → 连接**，按需要调整以下选项。

| 目标 | 设置 |
| --- | --- |
| 清屏后还能向上翻看 | 开启**清屏时将屏幕内容保留在滚动缓冲区中**。程序清屏时，可见行会移入滚动缓冲区。需要长期保留的输出请另存为日志。 |
| 显示程序提供的标题 | 开启**使用终端控制的标题**，标签名旁会显示 shell 或程序通过 OSC 0/2 发送的标题。未命名的本地终端默认显示。开启**隐藏 IP 地址** 后会隐藏程序标题。 |
| 留意后台标签的新输出 | **标签页未读输出提示**可选择临时显示（最后一次输出后 4 秒）、保持到查看为止或关闭。其他窗格中正在显示的标签页也算已查看。 |
| 收到终端响铃（BEL）提醒 | **终端响铃**可选择关闭、仅标签页图标或标签页图标加桌面通知。未显示的标签页会保留响铃图标，直到你查看该页。若选择桌面通知并授予系统通知权限，Electerm 窗口失去焦点时还会发出桌面通知。 |

**终端响铃**也控制 OSC 9 和 OSC 777 通知。桌面通知会显示程序发来的消息，开启**隐藏 IP 地址**后会隐藏消息内容。点击通知可回到对应的标签页。

运行耗时较长的构建时，可以选择**保持到查看为止**。Electerm 窗口处于焦点时，可见窗格中的响铃不会触发提醒。要测试响铃图标，请在响铃前切换到其他标签页。可用 [Ctrl+Tab 或数字快捷键](/zh-cn/workspaces/#切换标签页或再开一个终端)快速切回对应会话。

## 显示图片和保持连接

在 SSH 或本地书签中启用**支持终端图像**，保存并重新连接，再使用 `imgcat` 等支持图像的程序。可显示 SIXEL 和 iTerm 内联图像，对 Kitty 图形协议的支持是部分的。

若要把图片文件交给远程程序，请[在 SSH 终端按 Alt+V](/zh-cn/files/#在-ssh-终端粘贴截图)，通过 SFTP 上传剪贴板图片并插入远程路径。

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
