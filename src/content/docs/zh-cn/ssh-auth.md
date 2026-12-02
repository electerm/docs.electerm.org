---
title: "使用密钥、代理或证书登录"
---

先在 SSH 书签里核对主机、端口和**远程用户名**，再按服务器要求选择验证方式。

| 手头的凭据 | 填写方式 |
| --- | --- |
| 账号密码或二次验证 | 选择密码验证；出现交互式验证提示时按服务器要求完成。 |
| 私钥文件 | 选择私钥验证并指定文件路径。私钥有口令时填写私钥口令。 |
| 已载入代理的密钥 | 为连接启用 SSH agent，确认代理里有对应身份，Electerm 也能访问其套接字。 |
| OpenSSH 用户证书 | 把签发的**用户证书**和配套私钥一同配置，核对有效期及管理员分配的登录身份。 |

## 更换磁盘上的密钥

如果同时填写私钥内容和文件路径，Electerm 优先使用已粘贴的内容。希望下次连接时读取新文件，就清空内容，指定路径，保存后重新连接。使用配置文件时也要检查其中的对应字段。书签迁移到另一台电脑后，路径需要在那台电脑上有效。

只有在远程会话中需要继续使用本地代理时，才涉及代理转发。普通登录使用本地 agent 即可。验证失败时，先与能正常登录的 SSH 客户端核对用户名、身份和目标主机，再查看错误信息。

## 为新账号创建密钥

在 SSH 书签的私钥编辑区打开新建密钥窗口。选择服务器接受的类型、保存目录、新文件名和口令。生成后，将**公钥**交给管理员登记到对应的远程账号。在书签中选择私钥文件路径，公钥登记完成后再连接。

## Wiki 参考

- [私钥内容和文件路径](https://github.com/electerm/electerm/wiki/SSH-Key-Content-vs-Key-Path)
- [OpenSSH 用户证书验证](https://github.com/electerm/electerm/wiki/SSH-Certificate-Authentication-Guide-for-electerm)
- [SSH agent 设置](https://github.com/electerm/electerm/wiki/ssh-agent)

## 博客文章

- [Electerm SSH 全解：认证、跳板机、NetBird 与隧道](https://electerm.org/blogs/ssh-features-guide/cn/)
