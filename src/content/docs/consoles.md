---
title: "Use a serial cable or Telnet console"
---

## Open a serial device

1. Connect the adapter to the computer running Electerm. Create a **serial** bookmark and select its device path, such as `COM3` or `/dev/ttyUSB0`.
2. Copy the baud rate, data bits, parity, stop bits and flow control from the device manual. Save and open. Gibberish often means a mismatch in speed or framing. If the port is busy, close the other terminal using it.
3. Open the sliders in the session toolbar (under **…** on mobile). Inspect CTS/DSR/DCD or change DTR/RTS only as required by the device. Select HEX receive mode for binary output. In hex send mode, `48 69 0D` sends the bytes for “Hi” and carriage return.
4. For firmware or file transfer, start the receiving program specified by your device first. A file dropped into a serial terminal can use XMODEM when the receiver supports it.

## Open a Telnet device

Create a **Telnet** bookmark, enter the device’s address and service port, and open it. At the login prompt enter the device credentials. Set TX line ending for the device. If Enter produces an extra blank line or does nothing, check whether it expects CR, LF or CRLF. Use SSH when the device offers it and you need encrypted transport.

## Blog walkthroughs

- [Serial Sessions Get a Control Toolbar in electerm](https://electerm.org/blogs/serial-session-toolbar/)
