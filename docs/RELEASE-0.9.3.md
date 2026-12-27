# MilkBerylAX 0.9.3

<p align="center"><img src="https://github.com/REFFIXX/MilkBerylAX/raw/main/milkflint/logo.svg" height="150" alt="The new logo: a smiling milk drop"></p>

OpenWrt `main` · kernel **6.18.68** · GL.iNet GL-MT3000 (Beryl AX) only · **Monokai milk** theme.

> [!WARNING]
> This is a **beta**. It passed all our tests in virtual routers, and nobody has run it on a real Beryl AX yet. Flash it at home, with a cable, and read **Back to GL.iNet firmware** in the README first.

It has everything of MilkFlint4 3.2.11 that fits the Beryl AX, and all the fixes since 0.9.0.

**In short**

- **Terminal**: the command line of your router, in the browser.
- **Live Traffic** has a flat **2D map** too, and can fill the whole window.
- **History**: every change of your settings, and the way back.
- **Why Is It Slow?**: one answer, and what to do.
- The **new logo**, and a big round of fixes.

## Terminal

<p align="center"><img src="https://raw.githubusercontent.com/wiki/REFFIXX/MilkFlint4/images/terminal.webp" width="100%" alt="The Terminal page: a shell of the router in Monokai colours"></p>

**Advanced → Terminal** is the command line of your router in the browser. No SSH program needed.

- Monokai colours, and smooth scrolling with a mouse wheel or a finger.
- Copy and paste with buttons, or with the keys you know from a terminal.
- Smaller or bigger text, and one button makes it as big as the window.
- The shell goes on when you look at another page, and closes when you sign out.

You are `root` there, so a command can change or delete everything.

## A flat map in Live Traffic

<p align="center"><img src="https://raw.githubusercontent.com/wiki/REFFIXX/MilkFlint4/images/world-map.webp" width="100%" alt="Live Traffic on the flat map: moving lines from home to countries all over the world"></p>

- Choose between the **globe** and a **2D map**, with the same moving traffic.
- Scroll to zoom, drag to move, and click a dot for that country.
- The globe, the map, and the devices can each **fill the whole window**.

## History

**System → History** shows every change of your settings, step by step: when it was, and what was different. **Go back to before this change** brings the old settings back.

## Why Is It Slow?

**Speed & Latency → Why Is It Slow?** gives one answer: the internet line, the Wi-Fi, a full line, DNS, or the router. And it says what you can do.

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
