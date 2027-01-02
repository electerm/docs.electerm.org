---
title: "Use a serial cable or Telnet console"
---

## Open a serial device

1. Connect the adapter to the computer running Electerm. Create a **serial** bookmark and select its device path, such as `COM3` or `/dev/ttyUSB0`.
2. Copy the baud rate, data bits, parity, stop bits and flow control from the device manual. Save and open. Gibberish often means a mismatch in speed or framing. If the port is busy, close the other terminal using it.
3. Open the sliders in the session toolbar (under **…** on mobile). Inspect CTS/DSR/DCD or change DTR/RTS only as required by the device. Select HEX receive mode for binary output. In hex send mode, `48 69 0D` sends the bytes for “Hi” and carriage return. [The panel section below](#use-the-serial-control-panel) explains every control.
4. For firmware or file transfer, start the receiving program specified by your device first. A file dropped into a serial terminal can use XMODEM when the receiver supports it.

### Set DTR and RTS on open

In the serial bookmark, set **DTR on open** and **RTS on open** to match the device. Both default to on. If your board resets when DTR changes, check its manual before reconnecting. With RTS/CTS hardware flow control, the driver may control RTS.

### Fix garbled serial text

Set **Encoding** in the serial bookmark to the device’s character set (default UTF-8). If the line settings are correct but text is still garbled, try another encoding from the footer or the toolbar’s serial control panel. The change affects text you send and receive in this session. Save the working encoding in the bookmark for future connections. Use HEX view to inspect the original bytes.

## Use the serial control panel

The sliders icon in the session toolbar opens a panel for the open port: its control lines, the view of received data and raw sending. These settings belong to the tab, not to the bookmark.

| Goal | What to do |
| --- | --- |
| The device ignores typed input | Click **Break**. It holds the line low for about 250 ms and then releases it: a pulse, not a switch, and no data is sent. |
| Reset a board or reach its bootloader | Toggle **DTR**, or **RTS** where the device uses it. Check the bookmark’s [initial DTR and RTS settings](#set-dtr-and-rts-on-open) before reopening the port. |
| Read binary telemetry | Set **Received data as** to HEX (16 bytes per line) or BIN (8 bytes per line). ASCII shows the output as it arrives. |
| See the text beside the bytes | Keep **ASCII column** on in HEX, DEC or BIN. Bytes that are not printable show as dots. |
| Split the stream into frames | Tick **Frame start** and enter one byte, such as `7E`: every occurrence begins a new line. **Frame stop** ends the line after its byte. Both also add line breaks in ASCII mode. |
| Identify a single byte | In HEX, DEC or BIN the arrow keys move a cursor over the received bytes instead of sending keys to the device. The last line of the panel shows the byte number, hex, decimal, binary and character. |
| Send an exact byte sequence | Use the **Send** row, choose HEX and enter `1B 41 0D`. The bytes go to the port without the bookmark’s TX line ending, which binary protocols need. |
| Check whether the device is ready | A green **CTS**, **DSR** or **DCD** dot means that input line is asserted. Hover the dot for the state in words; these lines have no change event and are polled about every 300 ms. |

Switching the view redraws the bytes already received in the tab, up to roughly 256 KB, and the terminal scrollback stays, so no reconnect is needed. Because the arrow keys move the cursor in HEX, DEC and BIN, switch back to ASCII when a bootloader or device menu expects arrow keys.

A new session starts in ASCII view with the bookmark’s initial DTR and RTS settings. Changes in the panel last for the current session.

## Open a Telnet device

Create a **Telnet** bookmark, enter the device’s address and service port, and open it. At the login prompt enter the device credentials. Set TX line ending for the device. If Enter produces an extra blank line or does nothing, check whether it expects CR, LF or CRLF. Use SSH when the device offers it and you need encrypted transport.

## Wiki reference

- [Serial port control panel](https://github.com/electerm/electerm/wiki/Serial-port-control-panel)

## Blog walkthroughs

- [Serial Sessions Get a Control Toolbar in electerm](https://electerm.org/blogs/serial-session-toolbar/)
