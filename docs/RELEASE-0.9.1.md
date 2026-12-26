# MilkBerylAX 0.9.1

<p align="center"><img src="https://github.com/REFFIXX/MilkBerylAX/raw/main/milkflint/logo.svg" height="150" alt="The new logo: a smiling milk drop"></p>

OpenWrt `main` · kernel **6.18.68** · GL.iNet GL-MT3000 (Beryl AX) only · **Monokai milk** theme.

The new logo, and the fixes of MilkFlint4 3.2.10 that 0.9.0 did not have yet. It is still a **test version**: flash it at home, with a cable, and read **Back to GL.iNet firmware** in the README first.

## Fixed

### Multi-WAN

- A line that dropped and came back at once could stay unused, while the page said that it was online. Without a second line that worked, there was no internet. Now the line is used again.

### Device Control

- A pause that you set just as another one ended could be refused, or lost. Now it is always saved.
- When the firewall refuses a pause, the page says so. Before, it looked saved.

### Pages that stopped

- **Router Access** opens when the certificate for HTTPS is damaged. Before, the whole page stopped, also the part for the password.
- A link to a device that was cut off no longer stops **Device Control** or **Data usage**.

### Other pages

- **Throughput** on Home shows the real speed with hardware offload on, for the internet over a VLAN or PPPoE, and for Wi-Fi.
- **Weekly Report**: a report that you clear stays cleared.
- **USB sharing** no longer asks the router without a pause when a format of a disk ends in an odd way.

### Safer

- A name with a second line in it could run a command, for someone who was logged in. All checks of names now look at the whole text.

## New tests

- Every page is opened with a router that gives no answer, a wrong one, or a very odd one.
- 150 pauses in a row, while the router changes the same list.
- About 4000 calls with bad input, to every part of the router side.

## Thank you

- **donmimo**, for finding why Throughput was too low.
- **MilesTEG1**, for the security review.

## Not there yet

- A page for the fan, the side switch, and the lights.
- Travel mode: join the hotel Wi-Fi in a few clicks.
- Smart Queue can use a lot of the processor on a fast line. If your speed goes down, set a lower limit or turn it off.

## Install

- **From MilkBerylAX 0.9.0:** leave **Keep settings** on.
- **From GL.iNet stock or official OpenWrt:** turn **Keep settings** off.
- Use the file that ends in `squashfs-sysupgrade.bin`. The router restarts by itself after 3 to 5 minutes.
- Then open `http://192.168.1.1` with a cable in the LAN port.

## On-router checks

- A wired device and a phone both show online.
- The WAN link is up.
- Settings from the previous version are still there.
- Both Wi-Fi bands start, and a phone can join each of them.

Did it work, or not? [Tell us](https://github.com/REFFIXX/MilkBerylAX/issues), with the text of **Network diagnostics → Diagnostics bundle**. It has no passwords in it.
