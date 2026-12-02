---
sidebar_position: 5
---

# Outdoor Modem Setup Procedure

**Standard Operating Procedure** for the outdoor 4G modem.

**Document ID:** SOP-HW-001
**Version:** 1.1
**Effective Date:** 2 December 2026
**Review Date:** 2 June 2027
**Owner:** Factory AI

---

## Overview

This procedure sets up the outdoor 4G modem. The modem gives Factory AI gateways a network connection, for continuous data collection.

**Estimated Time:** 15 minutes per modem and gateway
**Frequency:** As required.
**Prerequisites:** Safety training certification

---

## Safety Requirements

⚠️ **Critical Safety Points:**
- Wear appropriate PPE at all times
- Follow lockout/tagout procedures

---

## Required Materials

- [ ] Outdoor modem kit(s)
- [ ] Hex/Allen keys (included in the kit)
- [ ] (Optional) Cable ties
- [ ] The Factory AI Installer app on an iPhone, to check the network. See [Install sensors with the Factory AI Installer app](./installer-app.md).

---

## Procedure

### Step 1: Follow assembly instructions in Steps 1 to 3 in the guide included in the kit.
**Action:** Assemble the Outdoor 4g modem.

**Details:**
- Attach the 4G antennas.
- Attach the 2.4 GHz antennas.
- Open the enclosure and plug the PoE Ethernet cable into the PoE/LAN port.
- Close the enclosure and tighten the gland.

---

### Step 2: Find install location and mount to the Outdoor 4g modem to a pole or structure.
**Action:** Examine equipment for visible damage or wear

**Details:**
- Mounting brackets are supplied in the kit to allow easy installation on a pole. Alternatively, use the L bracket on another surface or directly afix the 4g modem using the mounting points.
- Find a suitable GPO (240v) to power the Outdoor 4g modem.
- Mount the outdoor 4G modem more than 2 metres up, for better coverage.
- Make sure the outdoor 4G modem is within 20 metres of a gateway.
- Power on the gateway.

**✅ Expected Result:** Outdoor 4g modems are securely mounted on a structure within range of one or more gateways.

**💡 Tip:** Steel structures interfere with the signal, ensure the antennas are orientated towards the gateways.

---

### Step 3: Gateway connection
**Action:** Connect the gateways to the modem's Wi-Fi.

**Details:**
1. Factory AI sets up each gateway's network connection for you, remotely. Tell Factory AI which gateways are near the modem.
1. The modem broadcasts a Wi-Fi network called **Factory-AI**. Its password has been shared with you separately.
1. Join the iPhone to the **Factory-AI** Wi-Fi.
1. In the Factory AI Installer app, open the **Network** tab and tap **Check iot.xube.io:8883**. The app should say the port is open.

---

### Step 4: Final Verification
**Action:** Check each gateway is connected.

**Details:**
- Look at each gateway's light. **Solid** means it is connected to the Factory AI backend.
- **Flashing** means it is still connecting, or powering on or rebooting. If it keeps flashing, see [Troubleshooting](./troubleshooting.md).

---

## Troubleshooting

| **Issue** | **Possible Cause** | **Action** |
|-----------|-------------------|------------|
| Cannot find the SSID, Can't connect to Wi-Fi | Outdoor 4g modem has been reset | Power on the gateway in the workshop, where you can open the enclosure and see the internal LEDs. Contact Factory AI for further assistance reconfiguring the 4g modem. |
| Gateway light keeps flashing | The gateway can't connect to the Factory AI backend | Check the network with the app (**Check iot.xube.io:8883**) on the **Factory-AI** Wi-Fi. Contact Factory AI to check the gateway's network setup. |

---

## Documentation Requirements

After completing this procedure:

1. **Notify Factory AI:** We'll complete further checks and monitor that all devices are visible.

---

## Related Documents

- [Hardware Setup](./overview.md): the whole journey, in order.
- [Gateways](./gateways.md): placement, network and lights.
- [Troubleshooting](./troubleshooting.md): common issues and fixes.

---

## Revision History

| **Version** | **Date** | **Author** | **Changes** |
| --- | --- | --- | --- |
| 1.0 | 17 June 2025 | Factory AI | Initial release. |
| 1.1 | 2 December 2026 | Factory AI | Factory AI gateways only. Factory AI sets up the gateways' connection. Network checked with the Factory AI Installer app. |

---

**Questions or Issues?**
Contact: Tim | tim+support@f7i.ai

*This document is controlled. Printed copies may not reflect the current version.*