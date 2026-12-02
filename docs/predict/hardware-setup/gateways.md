---
sidebar_position: 4
---

# Gateways

Gateways collect data from the Factory AI sensors near them and send it to Factory AI. Mount and power the gateways before you fit any sensors.

## Where should a gateway go?

To get the best range and signal between sensors and gateways:

- **Height:** mount the gateway about 2 metres off the ground.
- **Distance:** keep each sensor within 20 metres of a gateway.
- **Outside metal:** install gateways outside metal cabinets.
- **Line of sight:** where you can. Steel structures weaken the signal.

## What network does a gateway need?

Gateways send their data out to **iot.xube.io on port 8883**. Ask the site's IT team to allow outbound access to it on the network the gateways will use.

Factory AI sets up each gateway's network connection for you, remotely. Check the network with the Factory AI Installer app before you mount a gateway. See [How do I check the network before mounting a gateway?](./installer-app.md#how-do-i-check-the-network-before-mounting-a-gateway)

No site network where the gateways go? See [Outdoor Modem Setup](./modems.md).

## What do the gateway's lights mean?

| Light | What it means |
| --- | --- |
| Flashing | Connecting, or powering on or rebooting. |
| Solid | Connected to the Factory AI backend. |
| Blue | Connected to a sensor that is sending data. |
| No light | Off. |

Light keeps flashing? See [Troubleshooting](./troubleshooting.md).

## Specifications

The gateways are IP65 rated and need a 5V 2A power supply.
