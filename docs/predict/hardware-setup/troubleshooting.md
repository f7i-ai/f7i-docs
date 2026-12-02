---
sidebar_position: 6
---

# Troubleshooting

Most checks need two things: the lights on the gateways and sensors, and the [Factory AI Installer app](./installer-app.md).

## What do the lights mean?

### Gateway lights

| Light | What it means |
| --- | --- |
| Flashing | Connecting, or powering on or rebooting. |
| Solid | Connected to the Factory AI backend. |
| Blue | Connected to a sensor that is sending data. |
| No light | Off. |

### Sensor lights

| Light | What it means |
| --- | --- |
| Blue | Connected to a gateway and sending data. |
| Green | Awake and measuring. |
| No light | Hibernating. This is normal, not a fault. |

## What if a gateway's light keeps flashing?

The gateway can't connect to the Factory AI backend.

1. **Check the network.** Join the iPhone to the network the gateway uses. In the Factory AI Installer app, open the **Network** tab and tap **Check iot.xube.io:8883**. It shows whether the network lets the gateway's traffic out. See [How do I check the network before mounting a gateway?](./installer-app.md#how-do-i-check-the-network-before-mounting-a-gateway) in [Install sensors with the Factory AI Installer app](./installer-app.md).
2. **Power cycle the gateway.** Unplug the power cable and plug it back in. The light flashes while it powers on and connects. It goes solid once it is connected.
3. **Using an outdoor 4G modem?** Check the modem. See [What if a modem is offline?](#what-if-a-modem-is-offline)
4. **Still flashing?** Contact [Tim @ Factory AI](mailto:tim+support@f7i.ai).

## What if a gateway has no light?

The gateway is off. Check the power supply (5V 2A) and the cable.

## What if a sensor isn't sending data?

**How do I tell?** In the Factory AI Installer app, open the site and pull the list down. Then open the sensor. Below **Open in Factory AI**, the app says:

**"This sensor hasn't sent a reading yet, so its page will be empty until it does."**

Once the sensor has sent a reading, that line is gone.

**What do I check?**

1. **The gateway's light.** It should be solid, or blue. If it is flashing or off, fix the gateway first (see above).
2. **The distance.** The sensor should be within 20 metres of a gateway, with little steel in between. If not, move the gateway closer or add another one.
3. **The sensor's light.** No light is normal: the sensor is hibernating. Blue means it is connected to a gateway and sending data.
4. **Check again later.** Pull the list down again.
5. **Still no reading?** Contact [Tim @ Factory AI](mailto:tim+support@f7i.ai).

## What if a sensor's row isn't right in the app?

- **Not checked:** the phone had no signal when the list loaded. Go somewhere with signal and pull the list down.
- **Scanned, not matched yet:** the sensor isn't on a row. Open it and type the number on the sensor.
- **No device ID on tag:** the app can't put this sensor on a row. Contact Factory AI.

For every message in the app, see [Install sensors with the Factory AI Installer app](./installer-app.md).

## What if a modem is offline?

There are two types of modems: the portable Telstra 4GX modem, and the high-temperature modem (in the oven hall, mounted outside the enclosure).

### Telstra 4GX modem is offline

1. Fix the gateway first (see above). If its light still keeps flashing, restart the modem.
1. The power switch is on the top right side (next to the power supply). The modem asks you to confirm you want to shut it down.
1. Press OK.
1. After it has shut down, press and hold the power button until you see the Telstra logo again.

### High-temp modem is offline

1. Power cycle the device.
