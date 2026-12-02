---
title: "Sign in with a key, agent or certificate"
---

Start with an SSH bookmark for the correct hostname, port and **remote username**. Select the authentication method your server accepts.

| What you have | What to enter |
| --- | --- |
| Account password or a second factor | Choose password authentication. Answer the server’s interactive challenge when it appears. |
| A private key file | Select private-key authentication and choose its path. Enter its passphrase if the key is encrypted. |
| A key loaded in an agent | Enable SSH agent for the connection. Check that the agent has the intended identity and that Electerm can see its socket. |
| An OpenSSH user certificate | Pair the signed **user certificate** with its matching private key. Check the certificate’s validity and the account principal assigned by your administrator. |

## Make key rotation work

If the bookmark contains both pasted private-key text and a file path, Electerm uses the text. To pick up a replacement key on disk, clear the pasted content, choose the file path, save and reconnect. Check the same fields in any selected profile. When moving the bookmark to another machine, give it a valid path there.

Agent forwarding is a separate choice for sessions that need the local agent on a subsequent connection. For ordinary sign-in, using the local agent is sufficient. For a connection failure, first compare the username, identity and destination with a working SSH login, then check the authentication error.

## Create a key for a new account

In the SSH private-key editor, open the new-key dialog. Choose a type accepted by the server, a local folder, a new filename and a passphrase. After generation, give the **public** key to the server administrator for the intended account. Select the private key’s file path in the bookmark and reconnect after the public key has been registered.

## Wiki reference

- [Private key content and file paths](https://github.com/electerm/electerm/wiki/SSH-Key-Content-vs-Key-Path)
- [OpenSSH user certificate authentication](https://github.com/electerm/electerm/wiki/SSH-Certificate-Authentication-Guide-for-electerm)
- [SSH agent settings](https://github.com/electerm/electerm/wiki/ssh-agent)

## Blog walkthroughs

- [SSH in Electerm: Authentication, Jump Hosts, NetBird and Tunnels](https://electerm.org/blogs/ssh-features-guide/)
