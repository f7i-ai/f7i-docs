---
sidebar_position: 1
description: Standard operating procedure for installing Factory AI sensors and gateways, recording each sensor in the Factory AI Installer app, and checking they are connected.
---

# Sensor & Gateway Installation Procedure

**Standard Operating Procedure** for Factory AI sensors and gateways.

**Document ID:** SOP-HW-002
**Version:** 2.0
**Effective Date:** 2 December 2026
**Review Date:** 2 June 2027
**Owner:** Factory AI

---

## Overview {#overview}

**What does this procedure cover?** Installing Factory AI gateways and sensors, recording each sensor in the Factory AI Installer app, and checking that everything is connected. Good installs give reliable data and accurate alerts.

**In short:**

1. Mount and power the gateways.
2. Test-fit each sensor, then glue it on.
3. Tap the sensor with the app, put it on its row, and take photos.
4. Check every gateway and sensor is connected, in the app and with the lights.

For the whole journey, from asset list to monitoring, see [Hardware Setup](./overview.md).

**Estimated time:** 5 to 10 minutes per sensor, 10 to 15 minutes per gateway
**Frequency:** As required
**Prerequisites:** Safety training, site induction complete

---

## Safety Requirements {#safety}

:::warning Critical safety points

- **Lockout/Tagout (LOTO):** Isolate the equipment before you fit a sensor. Follow the site's LOTO procedure.
- **Personal Protective Equipment (PPE):** Wear the right PPE at all times, including:
  - Safety glasses (if the site requires them)
  - Gloves (nitrile recommended when handling adhesive)
  - Safety boots
  - Hearing protection (if the site requires it)
  - High-visibility vest (if the site requires it)
  - FR clothing (if the site requires it)

:::

---

## Prerequisites {#prerequisites}

**What do I need before I start?**

- [ ] **Asset list loaded:** You have given Factory AI the asset list: the machines, and roughly how many sensors each one needs. Factory AI loads it into the Factory AI Installer app, so each planned sensor is a row you can pick on site. Each row has a number, and it normally matches the label on the sensor.
- [ ] **Network open for the gateways:** The site's IT team allows outbound access to **iot.xube.io on port 8883** on the network the gateways will use.
- [ ] **Network details for Factory AI:** Factory AI sets up each gateway's network connection for you, remotely. Give Factory AI the details it needs:
  - **Wi-Fi gateways:** the network name (SSID) and password.
  - **Ethernet gateways:** DHCP, or a static IP set up (IP address, subnet mask, gateway address and DNS servers).
- [ ] **The Factory AI Installer app** on an iPhone that reads NFC (iOS 17 or later), signed in with a Factory AI login that can see the site. See [Install sensors with the Factory AI Installer app](./installer-app.md).
- [ ] **Site access:** Confirmed access to the areas you'll work in.
- [ ] **Equipment isolation:** LOTO permits for the machines you'll fit sensors to.

---

## Required Materials {#materials}

### Cleaning supplies

- [ ] Isopropyl alcohol (IPA), 70% or higher
- [ ] Clean rags or lint-free wipes
- [ ] Microfibre cloth (for drying)

### Adhesive

**Which adhesive do I use?** Match it to the surface, and to the surface or operating temperature at the mount point.

- [ ] **[Loctite 454](https://docs.rs-online.com/86cf/0900766b801dff4e.pdf):** flat surfaces (general use).
- [ ] **Loctite 3090:** slightly curved surfaces.
- [ ] **[Loctite 4070](https://techsil.s3.eu-west-2.amazonaws.com/TE/TDS/HECY50040-tds.pdf):** **60 to 100°C** at the mount, including curved surfaces in this range.
- [ ] **[Loctite HY 4090](https://datasheets.tdx.henkel.com/LOCTITE-HY-4090-en_GL.pdf):** **above 100°C**. It is a two-part, dual-cartridge product. Follow the maker's mixing and application instructions.

### Hardware

- [ ] Factory AI sensors (as per the asset list)
- [ ] Factory AI gateways
- [ ] Gateway power supplies (5V 2A, single phase)
- [ ] iPhone with the Factory AI Installer app

### Documentation

- [ ] A site map, to plan where the gateways go. The asset list itself is in the app.

---

## Procedure

### Part A: Install the gateways {#part-a-gateways}

**Why gateways first?** So each sensor can connect as soon as it is fitted.

#### Step A1: Check the network {#step-a1}

**Action:** Check the network lets gateway traffic out, before you mount anything.

1. Join the iPhone to the network the gateway will use.
2. In the Factory AI Installer app, open the **Network** tab.
3. Tap **Check iot.xube.io:8883**.
4. Read the result:
   - **"… The port is open."** Go ahead.
   - **"No answer from iot.xube.io port 8883 …"** A firewall is most likely blocking it. Ask the site's IT team to allow outbound TCP to iot.xube.io on port 8883, then check again.
   - **Anything else:** see [How do I check the network before mounting a gateway?](./installer-app.md#how-do-i-check-the-network-before-mounting-a-gateway)

**Expected result:** The app says the port is open.

---

#### Step A2: Choose where the gateway goes {#step-a2}

**Action:** Pick a spot that gives the sensors a strong signal.

- **Height:** about **2 metres** off the ground.
- **Distance:** no more than **20 metres** from each sensor it serves.
- **Outside metal:** never inside a metal cabinet or enclosure.
- **Line of sight:** to the sensors, where you can. Steel structures weaken the signal, so keep them out of the way.
- **Power:** a 5V 2A supply within reach.

Gateways are IP65 rated, so they suit industrial areas.

---

#### Step A3: Mount and power the gateway {#step-a3}

**Action:** Fix the gateway in place and turn it on.

1. Secure the gateway to the mounting surface with suitable hardware.
2. Run the power cable to the gateway.
3. Connect the power supply.
4. Watch the light. It **flashes** while it powers on and connects. It goes **solid** once it is connected to the Factory AI backend.

**Expected result:** The gateway's light is solid.

**Light still flashing after a few minutes?** Check the network again (Step A1), then see [Troubleshooting](./troubleshooting.md).

**Optional:** If the gateway has an NFC tag, tap **Scan tag** in the app and set **Type** to **Gateway**. It then shows under Gateways in the app and in its export. Gateways don't go on the asset list.

---

### Part B: Install each sensor {#part-b-sensors}

#### Step B1: Know the sensor's number and row {#step-b1}

**Action:** Before you glue anything, know which row the sensor is for.

1. Make sure the equipment is isolated (LOTO in place).
2. Read the number on the sensor's label.
3. Find that number on the asset list: the machine, and where on it the sensor should go.

---

#### Step B2: Test-fit the sensor {#step-b2}

**Action:** Check the position works, without adhesive.

1. Hold the sensor where it will go, **without adhesive**.
2. Check:
   - **Proximity:** as close to the vibration source as possible.
   - **Surface contact:** good contact between sensor and machine, especially on curved surfaces.
   - **Space:** enough room for the sensor.
   - **Orientation:** note the X, Y and Z axes marked on the sensor.
3. Think about a primary, secondary and tertiary position:
   - **Primary (best):** closest to the bearing or vibration source, on a rigid surface.
   - **Secondary:** a little further away, still on a rigid surface.
   - **Tertiary:** a backup if the others don't work.

**Plans change, and that's fine.** A drive planned for 3 sensors may only have room for 2. A sensor planned for a motor may sit better on a bearing. Fit it where it works. You record where it went in Step B5.

For examples, see the [Sensor Install Guide](./sensor-install-guide.mdx).

---

#### Step B3: Clean the surface {#step-b3}

**Action:** Clean the mounting surface.

1. Clean the surface with isopropyl alcohol.
2. Wipe off all oil, grease and dirt.
3. Dry it with the microfibre cloth. Make sure no lint is left.

**Tip:** Fitting several sensors close together? Clean all the surfaces first. Then you can glue more sensors before the adhesive tip dries out.

---

#### Step B4: Glue the sensor on {#step-b4}

**Action:** Fix the sensor to the machine.

1. Apply adhesive sparingly to the underside of the sensor.
2. **Avoid the metal circle in the centre.** It is the temperature sensor.
3. Press the sensor firmly onto the cleaned surface.
4. Hold it in place:
   - Flat surfaces: **15 seconds**
   - Curved surfaces: **30 seconds**
5. Don't touch the sensor for at least 60 seconds after you let go.

:::warning
The adhesive bonds instantly. Make sure the position is right before the sensor touches the surface.
:::

**Expected result:** The sensor is firmly fixed and sits flat on the surface.

---

#### Step B5: Tap the sensor and put it on its row {#step-b5}

**Action:** Record the sensor in the Factory AI Installer app, straight after fitting it.

1. In the app, tap **Scan tag**.
2. Hold the top of the iPhone against the NFC mark on the sensor. The sensor's screen opens.
3. **Type the number on the sensor.** When the number can only mean one row, the app saves it straight away. Or tap **Choose from asset list** and pick the row.
4. Check the banner. It reads like **Saved: 29 → Motor 29**.
5. **Fitted somewhere no row fits?** Tap **Not on the list** and type the area, asset and position. Then tap **Save**.
6. Use **Description** for where the sensor sits and anything unusual (heat, washdown, guards). Tap **Save** after typing it.
7. Take photos:
   - **Sensor photos:** close ups showing where the sensor is fitted.
   - **Asset photos:** the whole machine.

   Tap **Take photo** in each section.
8. Tap **Scan next sensor** on the banner, and go to the next sensor.

<div className="phones">

<figure>

![Tapping Scan tag, typing 29 on the number pad, and the app showing Saved: 29 to Motor 29](./img/installer-app/match-by-number.gif)

<figcaption>

Scan, type the number, saved.

</figcaption>
</figure>

<figure>

![Adding a photo of a sensor from the photo library, and the app showing it is in Factory AI](./img/installer-app/photos.gif)

<figcaption>

Add a photo.

</figcaption>
</figure>

</div>

While you hold the iPhone against the sensor, iOS shows its own scan sheet. The recording leaves that out.

**Expected result:** The banner shows the sensor saved on its row. Back on the site's list, its row says **Matched here**.

For every screen and message, see [Install sensors with the Factory AI Installer app](./installer-app.md).

---

### Part C: Check everything is connected {#part-c-verification}

**Who checks?** You do, before you leave site. Use the app and the lights.

#### Step C1: Check each gateway's light {#step-c1}

**Action:** Look at the light on every gateway.

| Light | What it means | What to do |
| --- | --- | --- |
| Flashing | Connecting, or powering on or rebooting. | Wait a few minutes. If it keeps flashing, see [Troubleshooting](./troubleshooting.md). |
| Solid | Connected to the Factory AI backend. | Nothing. This is what you want. |
| Blue | Connected to a sensor that is sending data. | Nothing. Data is coming in. |
| No light | Off. | Check the power supply and cable. |

The app doesn't show whether a gateway is connected. Use its light.

**Expected result:** Every gateway's light is solid, or blue.

---

#### Step C2: Check each sensor in the app {#step-c2}

**Action:** Check every sensor has sent data to Factory AI.

1. Go somewhere with signal. Open the site in the app and pull the list down. That checks Factory AI again, and sends any waiting photos.
2. Every sensor's row should say **Matched here**.
3. Open each sensor. Below **Open in Factory AI**, look for this line:
   - **"This sensor hasn't sent a reading yet, so its page will be empty until it does."** The sensor hasn't sent data yet.
   - **No such line:** the sensor has sent a reading, as long as the list loaded with signal in step 1. Its photos say **In Factory AI.**

<div className="phones">

<figure>

![The site's list with two more sensors, all marked Matched here](./img/installer-app/list-after.png)

<figcaption>

Back on the list, every sensor says **Matched here**.

</figcaption>
</figure>

</div>

**Expected result:** No sensor says it hasn't sent a reading yet.

**A sensor still hasn't sent a reading?** Check its gateway's light (Step C1) and that the sensor is within 20 metres of it. Wait, then pull the list down again. See [Troubleshooting](./troubleshooting.md).

---

#### Step C3: Check each sensor's light {#step-c3}

**Action:** Look at the light on the sensor.

| Light | What it means | What to do |
| --- | --- | --- |
| Blue | Connected to a gateway and sending data. | Nothing. |
| Green | Awake and measuring. | Nothing. |
| No light | Hibernating. This is normal, not a fault. | Nothing. Use the app to check it has sent data. |

---

## Troubleshooting {#troubleshooting}

| **Issue** | **Possible cause** | **Action** |
| --- | --- | --- |
| Gateway light keeps flashing | It can't connect to the Factory AI backend. | Check the network with the app (**Check iot.xube.io:8883**). Unplug the gateway and plug it back in. If it still flashes, contact Factory AI. |
| Gateway has no light | It is off. | Check the power supply (5V 2A) and the cable. |
| The app says **"This sensor hasn't sent a reading yet …"** | The gateway isn't connected, the sensor is too far away, or it hasn't sent its first reading yet. | Check the gateway's light is solid. Check the sensor is within 20 metres of it. Wait, then pull the list down again. |
| Sensor has no light | It is hibernating. | Nothing. This is normal. Check the sensor in the app instead. |
| A row says **Not checked** | The phone had no signal when the list loaded. | Go somewhere with signal and pull the list down. |
| A row says **Scanned, not matched yet** | The sensor isn't on a row yet. | Open it and type the number on the sensor. |
| The app says **"No 15 on the asset list."** (with your number) | That number isn't on the asset list. | Tap **Choose from asset list** and search, or tap **Not on the list**. Tell Factory AI. |
| Sensor won't stay on | The surface wasn't clean, or the adhesive doesn't suit the surface or temperature. | Remove the sensor and clean the surface again. Use the adhesive that matches the surface and the mount temperature (4070 for 60 to 100°C, HY 4090 above 100°C). See [Required Materials](#materials). |
| A sensor is far from a gateway, or behind steel | The signal is weak. | Move the gateway closer, or add another gateway. |

For more, see [Troubleshooting](./troubleshooting.md).

---

## Documentation Requirements {#documentation}

**What do I send Factory AI after the install?**

The app already holds each sensor's row, photos, install time and who recorded it. So the report is short.

1. **Send Factory AI an installation report** with:
   - Where each gateway is, and how it connects (Wi-Fi, Ethernet or outdoor 4G modem).
   - Any sensor that isn't on its planned row, or isn't on the list, and why.
   - Any sensor that hadn't sent a reading when you left site.
   - Any other issues.

   **Tip:** In the app, tap the **•••** menu, then **Export CSV**, and attach the file.

2. **Factory AI then:**
   - Checks every sensor is sending data.
   - Checks each sensor's row and photos.
   - Starts monitoring the assets.

---

## Related Documents {#related}

- [Hardware Setup](./overview.md): the whole journey, in order.
- [Install sensors with the Factory AI Installer app](./installer-app.md): every screen of the app.
- [Sensor Install Guide](./sensor-install-guide.mdx): where to place sensors, with examples.
- [Gateways](./gateways.md): placement, network and lights.
- [Outdoor Modem Setup](./modems.md): the 4G modem procedure.
- [Troubleshooting](./troubleshooting.md): common issues and fixes.

---

## Revision History {#revision-history}

| **Version** | **Date** | **Author** | **Changes** |
| --- | --- | --- | --- |
| 1.0 | 22 December 2025 | Factory AI | Initial release. |
| 2.0 | 2 December 2026 | Factory AI | Factory AI sensors and gateways only. Steps for the previous app and hardware removed (end of life). Sensors recorded with the Factory AI Installer app. Connectivity checked in the app and with the new light meanings. |

---

**Questions or issues?**
Contact: Tim | tim+support@f7i.ai

*This document is controlled. Printed copies may not reflect the current version.*
