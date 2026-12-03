---
slug: /category/hardware-setup
sidebar_position: 0
sidebar_label: Overview
title: Hardware Setup
description: The whole install of Factory AI sensors and gateways, in order, with a link to the detail for each step.
---

# Hardware Setup

This is the whole install of Factory AI sensors and gateways, in the order it happens. Each step is short and links to the page with the detail.

**Who does what?** Your team gives Factory AI an asset list and opens the network. Factory AI adds the list to your site, where the Factory AI Installer app shows it, and sets up the gateways' network. On site, the installer mounts the gateways, fits the sensors, records each one in the app and checks everything is connected.

## 1. What does Factory AI need before the visit?

**An asset list.** List the machines you want monitored, and roughly how many sensors each one needs.

Factory AI adds it to your site in Factory AI, and the Factory AI Installer app shows it. Each planned sensor becomes a row, ready to pick on site. Sensors are numbered, and the number on a row normally matches the label on the sensor.

**More detail:** [What do I need before I start?](./sensor-gateway-install-sop.md#prerequisites)

## 2. What does the site's IT team need to do?

**Open one port.** Gateways send their data out to **iot.xube.io on port 8883**. Ask the site's IT team to allow outbound access to it on the network the gateways will use.

Factory AI sets up each gateway's network connection for you, remotely. On site, the installer checks the network with the app before mounting a gateway. No site network where the gateways go? Some sites use an outdoor 4G modem instead.

**More detail:** [How do I check the network before mounting a gateway?](./installer-app.md#how-do-i-check-the-network-before-mounting-a-gateway) and [Outdoor Modem Setup](./modems.md)

## 3. Where do the gateways go?

**Gateways first.** Mount and power the gateways before you fit any sensors, so each sensor can connect as soon as it is on.

Put each gateway about 2 metres off the ground, within 20 metres of its sensors, and outside metal cabinets. When its light goes solid, it is connected to Factory AI.

**More detail:** [Part A: Install the gateways](./sensor-gateway-install-sop.md#part-a-gateways) and [Gateways](./gateways.md)

## 4. Where does each sensor go?

**Decided on site.** Hold each sensor in place without glue first, to check it fits and sits close to where the vibration comes from.

Plans change, and that's fine. A drive planned for 3 sensors may only have room for 2. A sensor planned for a motor may sit better on a bearing. Fit it where it works, and record where it went.

**More detail:** [Sensor Install Guide](./sensor-install-guide.mdx)

## 5. How is each sensor fitted and recorded?

**Glue it, tap it, photograph it.**

1. Clean the surface and glue the sensor on.
2. In the Factory AI Installer app, tap **Scan tag** and hold the iPhone against the sensor.
3. Type the number on the sensor to put it on its row. The app saves it by itself, after a short pause if other numbers start the same way.
4. Tap **Take photo** for the sensor and the machine.

There is very little typing. The number does most of the work.

<div className="phones">

<figure>

![Tapping Scan tag, typing 29 on the number pad, and the app showing Saved: 29 to Motor 29](./img/installer-app/match-by-number.gif)

<figcaption>

Scan, type the number, saved.

</figcaption>
</figure>

</div>

**More detail:** [Part B: Install each sensor](./sensor-gateway-install-sop.md#part-b-sensors) and [Install sensors with the Factory AI Installer app](./installer-app.md)

## 6. How do I know everything is connected?

**Check it yourself, in the app and with the lights.**

- **In the app:** open each sensor. Until it sends its first reading, the app says **"This sensor hasn't sent a reading yet, so its page will be empty until it does."**
- **Gateway light:** solid means connected to Factory AI. Blue means it is connected to a sensor that is sending data.
- **Sensor light:** blue means it is connected to a gateway and sending data. No light is normal: the sensor is hibernating.

**More detail:** [Part C: Check everything is connected](./sensor-gateway-install-sop.md#part-c-verification) and [Troubleshooting](./troubleshooting.md)

## 7. What happens after the install?

**Send Factory AI a short report.** The app already has each sensor's row and photos. Tell Factory AI where the gateways are, which sensors moved from the plan, and anything that went wrong.

Factory AI then checks every sensor is sending data and starts monitoring.

**More detail:** [What do I send Factory AI after the install?](./sensor-gateway-install-sop.md#documentation)
