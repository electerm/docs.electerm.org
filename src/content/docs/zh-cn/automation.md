---
title: "批量输入和按输出触发操作"
---

## 向指定标签发送一行命令

打开终端底部的**批量输入**，勾选目标标签，输入 `hostname` 等只读命令并按 Enter，核对返回的主机名。一次性发送用此方法。会话工具栏的**镜像输入**会持续把键入及粘贴的内容广播到其他终端窗格，直到手动关闭。单独回答某个会话的提示前先关闭镜像。

## SSH 登录时等待提示再回复

用一个远程账号运行 POSIX shell 的测试 SSH 书签试试。下面的命令会询问颜色，再打印收到的回答。

1. 打开**身份验证 → 运行脚本**。添加一个 **Command** 步骤，延迟设为 500 毫秒。Electerm 会先等待，再发送命令。将以下内容填在一行里。

   ```sh
   printf 'Choose %s ' 'color>'; read -r color; printf 'Picked %s\n' "$color"
   ```

2. 添加 **Expect** 步骤，在 **Text to match** 中填入 `Choose color>`，在 **Response** 中填入 `blue`。只要当前输出行中包含这段文字，Electerm 就会发送回复并按回车。匹配区分大小写，更长的提示（如 `Step 1: Choose color>`）也能匹配。上面的命令把提示拆成两段，避免命令回显时触发回复。
3. 保存书签并新建连接。**测试连接**会跳过启动脚本。看到 `Picked blue` 后，可移除这两个测试步骤。

如果程序连续提问，按出现顺序添加多个 **Expect** 步骤。若 10 秒内没有匹配到提示，Electerm 会发出警告并停止后续步骤。请检查拼写以及程序是否跳过了某个问题。

**回复在编辑器中可见，并会随书签一起保存。** 若不想在书签中保存密码，省略对应的 Expect 步骤，等提示出现后手动输入。

## 在特定输出出现时触发动作

在**设置 → 触发器**新建规则，选择文本或正则匹配。先用容易识别的字符串和通知之类可观察的动作，在测试会话中输出该字符串验证。使用会发送输入的规则前，指定适用范围、重复方式和冷却时间。如果不断触发，检查动作自身输出的文字是否又命中了规则。

### 在一个标签页中试用临时规则

在终端底部打开 **ƒx → 当前会话**，添加临时规则。选择文本匹配，匹配值填写 `DOCS-DEMO-READY`，动作选择通知。在 POSIX shell 中运行 `printf 'DOCS-DEMO-%s\n' READY`。只有输出中包含完整标记；收到通知表示匹配成功。可在原处删除，或在书签的**触发器**标签中创建持久规则供该主机使用。

## 重复执行一组批量操作

打开侧栏的**批量操作**，将有序的 JSON 数组粘贴到编辑器。替换主机和用户名，使用已将密钥加载到 SSH 代理的测试账号。执行后在新终端核对主机名。

```json
[
  {
    "name": "连接",
    "action": "connect",
    "params": { "host": "server.example.com", "port": 22, "username": "alex", "useSshAgent": true }
  },
  { "name": "核对主机", "action": "command", "command": "hostname", "prevDelay": 500 }
]
```

每步包含显示名称 `name` 和动作 `action`。只有打开 SSH 标签的 `connect` 将选项放在 `params` 内。可以用 `privateKeyPath` 指定私钥文件，或用 `profile` 指定已有配置的 ID。传输文件需要开启 SFTP。

| 动作 | 与 `name` 和 `action` 同级的字段 |
| --- | --- |
| `command` | `command` 是发送给终端的命令行 |
| `sftp_upload` | 从本地源文件 `localPath` 上传到 `remotePath` |
| `sftp_download` | 从远程源文件 `remotePath` 下载到 `localPath` |

文件使用绝对路径。可选的 `prevDelay` 和 `afterDelay` 分别在步骤前后等待指定的毫秒数。延时无法确认命令是否成功，请检查日志中的每步结果。将数组保存为 `workflow.json` 后，可在系统终端执行 `electerm -bo ./workflow.json` 重复运行。

## 博客文章

- [SSH 书签启动脚本中的 Expect 步骤](https://electerm.org/blogs/ssh-bookmark-expect/cn/)
- [Electerm 批量输入与镜像输入：敲一次，驱动多台终端](https://electerm.org/blogs/batch-and-mirror-input/cn/)
- [Electerm 终端触发器：让终端自己回答提问](https://electerm.org/blogs/terminal-triggers/cn/)
