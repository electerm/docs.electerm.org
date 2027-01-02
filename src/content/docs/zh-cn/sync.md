---
title: "备份书签并在设备间同步"
---

## 一次性迁移

在保存了目标配置的电脑上打开**数据同步**，导出 JSON 备份并妥善保存。在第二台电脑先导出已有数据，再导入备份。打开一个书签，检查一条快速命令和一个主题。私钥文件、背景图片等外部文件的路径也需要在新设备上有效。

## 设置定期同步

1. 选择后端和数据类别，包括书签与分类、配置文件、地址书签、快速命令、主题、工作区、触发器及部分设置。
2. 保存后端配置。先从持有正确数据的电脑**上传**。在接收设备上先预览远端数据，再下载。**下载会替换所选类别的本地数据。**
3. 核对上次同步时间并打开一个恢复的书签。确认后再启用**自动同步**，分别指定方向。编辑设备可选**更改时上传**；接收设备可选按时间间隔下载。

| 后端 | 需要准备 |
| --- | --- |
| GitHub | 一个秘密 gist、URL 末尾的 gist ID，以及具有 gist 范围的个人访问令牌。 |
| WebDAV | WebDAV 端点、账号和密码或应用密码；Nextcloud 使用该用户的 DAV 文件端点。 |
| 自建服务 | 兼容的 Electerm 同步服务、API URL、相同的 JWT 密钥和用户 ID。 |
| Electerm Cloud | 服务签发的同步令牌。 |
| Gitee | 令牌及 gist ID。请先阅读 [Gitee 同步风险](#gitee-同步风险)。 |

可选的同步加密密码保护书签和配置文件。单独保存密码，在接收端填写同一个值。快速命令等其他数据类别中仍可能包含明文。

## 检查上传和存储限制

使用 **Electerm Cloud** 或**自建服务**时，Electerm 会检查每次上传的数据量，上限为 **2 MiB**（2,048 KiB）。同一次请求中选中的所有数据合并计算。其他后端各有自己的限制。

| 提示 | 处理方法 |
| --- | --- |
| 上传量超过上限的 80%，但未超过 2 MiB | 本次上传成功。下次同步前检查所选的数据类别。 |
| 同步数据过大 | Electerm 已停止上传。先导出备份，取消勾选可留在本机的数据类别，再重试。在其他设备下载前，先确认最近一次同步成功的时间。 |
| 同步成功，但存储用量接近上限（仅限 Electerm Cloud） | 查看 Electerm Cloud 报告的存储用量。该用量按压缩和加密后的大小计算。下次上传可减少所选的数据类别。 |

## GitHub 令牌和 gist

创建仅勾选 **gist** 权限的[个人访问令牌](https://github.com/settings/tokens/new)，显示时立即复制。用占位文件创建[秘密 gist](https://gist.github.com/)。网址中用户名后面的最后一段是 gist ID。在 GitHub 标签中填写这两项，保存并上传。请妥善保管令牌和秘密 gist 的网址。

## Gitee 同步风险

Gitee 可能只同步部分数据。切换服务前，先在数据最完整的设备上导出备份。新配置建议使用 GitHub、WebDAV、Electerm Cloud 或自建服务。如果预览缺少内容，请停止下载。

### Gitee 访问令牌

如果需要沿用 Gitee，请打开**设置 → [私人令牌](https://gitee.com/profile/personal_access_tokens)**，生成新令牌。勾选代码片段所需的 **gists**，不要勾选无关的可选权限。将令牌复制到 Electerm 的 Gitee 标签，填写私有代码片段网址中的 ID，保存并对照备份检查预览。如果无法访问代码片段，请换用其他服务。

## 自建同步服务器

填写服务端配置的完整 HTTPS **API 地址**、**JWT 密钥**和**用户 ID**。共享同一份数据的设备使用相同的配置。可参考 [Cloudflare 示例](https://github.com/electerm/electerm-sync-server-cloudflare)和 [Python 示例](https://github.com/electerm/electerm-sync-server-python)。

客户端发送 Bearer 令牌。服务端必须用配置的密钥验证 JWT，再用已验证的 `id` 字段选择用户数据。签名密钥仅提供给受信任的设备。

| 请求方法 | 预期结果 |
| --- | --- |
| POST | 验证用户后返回 `ok` |
| PUT | 为该用户保存 JSON 请求体 |
| GET | 返回该用户已保存的 JSON |

测试配置并从一台设备上传。在第二台设备上先预览再下载。若预览为空，请核对两端的地址和用户 ID。

## WebDAV 同步

填写服务器地址、用户名和密码或应用专用密码。Nextcloud 示例为 `https://files.example.com/remote.php/dav/files/alex/`，请替换账号名。坚果云使用 `https://dav.jianguoyun.com/dav/`。确认账号能在 `electerm` 目录中创建和更新文件。保存并上传一次，检查远端状态后再启用自动下载。

## 博客文章

- [Electerm 数据同步：一处配置，台台机器都一样](https://electerm.org/blogs/data-sync/cn/)
