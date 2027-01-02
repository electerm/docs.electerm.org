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

## Check the server identity

If several SSH services share a hostname, verify the host key for the port you are using. For example, the `known_hosts` entry for port 2222 uses `[server.example.com]:2222`. Electerm respects revoked keys and port exclusions. If a key changes unexpectedly, check the fingerprint with the administrator before continuing.

For older devices, the default settings negotiate supported legacy algorithms during the first handshake. If you see a negotiation error, check whether the bookmark restricts the available algorithms.

## Save a prompted password

At the SSH password prompt, check the bookmark name next to **Save password**. Select it before submitting to save the password only after a successful login. If the username was also missing, the checkbox offers to save both. Leave it unchecked for a one-off login.

- **Quick Connect.** When you connect without a saved bookmark or password, opting in creates a bookmark in the default group.
- **Rejected password.** If a saved password fails, select the checkbox when entering its replacement. Only the accepted password is saved.
- **Keyboard-interactive login.** A single account password prompt can offer the same option. A combined password and verification code prompt does not. The option can also be absent for profiles or bookmarks configured for MFA.

If the server requires **both a key and an account password**, configure the key and supply the account password when requested. The key passphrase unlocks the private key locally. It does not satisfy the server’s password prompt.

## Sign in with a PKCS#11 smart card

Ask the server administrator to authorize the card’s public key. The card signs through your SSH agent. You can leave agent forwarding off.

1. On macOS or Linux desktop, connect the card, install its trusted PKCS#11 provider and make sure Electerm can reach the running OpenSSH agent through `SSH_AUTH_SOCK`.
2. In the SSH bookmark, enable **Use SSH agent**, leave the agent path empty for the default agent and open **Keys / PKCS#11** beside **SSH agent identity**.
3. If the key is missing, enter the card PIN, click **Load provider…** and select the installed provider library. Check the SHA256 fingerprint against the authorized key, select it, save and connect.
4. To remove the provider from the shared agent, use **Unload provider…** and choose the same library. Closing Electerm leaves the provider loaded for other applications using that agent.

The bookmark stores the fingerprint and leaves the PIN unsaved. Enter the PIN again if you need to reload the provider after an agent restart.

**On Windows or with a custom agent**, load the card in an agent that supports it. Enter its socket or Windows named pipe in the bookmark, open **Keys / PKCS#11**, select **Refresh keys** and choose the fingerprint. Provider loading inside Electerm is available only with the default macOS or Linux agent.

## Make key rotation work

If the bookmark contains both pasted private-key text and a file path, Electerm uses the text. To pick up a replacement key on disk, clear the pasted content, choose the file path, save and reconnect. Check the same fields in any selected profile. When moving the bookmark to another machine, give it a valid path there.

Agent forwarding is a separate choice for sessions that need the local agent on a subsequent connection. For ordinary sign-in, using the local agent is sufficient. For a connection failure, first compare the username, identity and destination with a working SSH login, then check the authentication error.

## Create a key for a new account

In the SSH private-key editor, open the new-key dialog. Choose a type accepted by the server, a local folder, a new filename and a passphrase. After generation, give the **public** key to the server administrator for the intended account. Select the private key’s file path in the bookmark and reconnect after the public key has been registered.

### Choose a hybrid key or user certificate

For **ML-DSA-44 + Ed25519**, match the variant in the key dialog to the server’s support. The dialog lists OpenSSH 10.4–10.5 and 10.6+ separately. If your administrator issues a user certificate for that key, select the certificate and its matching private key together.

**Hybrid post-quantum key exchange** happens separately when the connection starts. Electerm prefers it automatically with compatible servers. You can keep your current password or login key.

## Wiki reference

- [Private key content and file paths](https://github.com/electerm/electerm/wiki/SSH-Key-Content-vs-Key-Path)
- [OpenSSH user certificate authentication](https://github.com/electerm/electerm/wiki/SSH-Certificate-Authentication-Guide-for-electerm)
- [SSH agent settings](https://github.com/electerm/electerm/wiki/ssh-agent)

## Blog walkthroughs

- [SSH with a PKCS#11 smart card](https://electerm.org/blogs/pkcs11-smart-card/)
- [How Electerm negotiates hybrid SSH key exchange](https://electerm.org/blogs/hybrid-post-quantum-ssh/)
- [SSH in Electerm: Authentication, Jump Hosts, NetBird and Tunnels](https://electerm.org/blogs/ssh-features-guide/)
