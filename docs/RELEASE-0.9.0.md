# MilkBerylAX 0.9.0

OpenWrt `main` · kernel **6.18.68** · GL.iNet GL-MT3000 (Beryl AX) only · **Monokai milk** theme.

The first version. It is a **test version**: flash it at home, with a cable, and read **Back to GL.iNet firmware** in the README first.

It is MilkFlint4 3.2.9 for the Beryl AX, with the newest fixes.

**In short**

- **The whole UI of the Flints**, on a phone or on a computer.
- **Wi-Fi 6** on 2.4 and 5 GHz, with guests, roaming, mesh, and a radar for the networks around you.
- **VPN**: Burrow VPN, WireGuard, and Tailscale, with a kill switch.
- **AdGuard Home**, banIP, and secure DNS.
- **Smart Queue** for a low ping, and **Multi-WAN** with a USB modem or a phone.
- **You can’t lock yourself out**: a change that cuts you off goes back by itself.

Everything is off until you turn it on.

## Made for this router

- The page knows the two ports: **WAN** (2.5G) and **LAN** (1G).
- **VLANs with a tag** work on the one LAN port, and the port stays in your home network.
- **Access point mode** uses the 2.5G port to your main router.
- The kernel controls the fan by itself.

## Not there yet

- A page for the fan, the side switch, and the lights.
- Travel mode: join the hotel Wi-Fi in a few clicks.
- Smart Queue can use a lot of the processor on a fast line. If your speed goes down, set a lower limit or turn it off.

## Install

- **From GL.iNet stock or official OpenWrt:** turn **Keep settings** off.
- Use the file that ends in `squashfs-sysupgrade.bin`. The router restarts by itself after 3 to 5 minutes.
- Then open `http://192.168.1.1` with a cable in the LAN port.

## On-router checks

- A wired device and a phone both show online.
- The WAN link is up.
- Settings from the previous version are still there.
- Both Wi-Fi bands start, and a phone can join each of them.

Did it work, or not? [Tell us](https://github.com/REFFIXX/MilkBerylAX/issues), with the text of **Network diagnostics → Diagnostics bundle**. It has no passwords in it.
