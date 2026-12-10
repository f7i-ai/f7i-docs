---
sidebar_position: 2
description: Check the health of your machines on the Status page, respond to an alert, close it, and report a failure the sensors missed.
---

# Check Status and respond to alerts

**Status** is the page to open every day. It shows the health of every machine at your site and anything that needs you.

## What does the Status page show?

Click **Status** in the menu.

| Part of the page | What it tells you |
| --- | --- |
| **Active Alerts** | Sensors in alarm or warning right now. This section only appears when there is at least one. |
| Area buttons | One button per area of your site, with its health and alert count. Click one to show only that area. |
| Machine cards | One card per machine, with its area and its sensors. A green dot means healthy. |
| Search and **Filters** | Narrow a long list to the machines you care about. |

Click the arrow icon at the top right of a card to open the machine with its sensors and charts. Click a sensor name to open that sensor on its own.

You can also type in the message box at the bottom of the page. Sending opens a conversation page. Try asking:

- "Is anything in alarm or warning right now?"
- "Is anything wrong with Mixer 2 gearbox?"

:::tip
Bookmark Status and spend a minute on it each day.
:::

## What do the status words mean?

Each sensor has one status word.

| Status | What it means | What to do |
| --- | --- | --- |
| **Healthy** | Readings look normal for this machine. | Nothing. |
| **Warning** | Readings have moved away from normal. | Look at the charts today. Plan a check of the machine. |
| **Alarm** | Readings have moved a long way from normal. This is the most serious status. | Look now. Follow the steps below. |
| **Offline** | The sensor is not sending readings. | See [Hardware troubleshooting](../hardware-setup/troubleshooting). |
| **Initialising** | The sensor is new and still starting up. | Wait. If it stays this way for long, contact support. |

## How will I know about an alert?

- **In the app.** The machine appears under **Active Alerts** on the Status page. This is the place to trust, so check it daily.
- **By message.** Whether you get an email or SMS depends on your own **Notification settings**. Each person sets their own.

People who have been invited but have not yet accepted their invitation do not get alert messages.

To check your settings:

1. Click your name at the bottom of the menu, then **Settings**.
2. On the **General** page, find **Notification settings**.
3. Under **Notification Method**, pick **Email Only**, **SMS Only** or **Email and SMS**. SMS needs your mobile number.
4. Under **Notification Types**, tick what you want.

| Type | You are told when |
| --- | --- |
| **Equipment Notifications** | A change is detected on a machine. |
| **Platform Notifications** | A sensor or gateway goes offline. |

## What do I do when an alert arrives?

Work through these steps in order.

1. **Open it.** On **Status**, find the machine under **Active Alerts** and open it. The small chart on the alert shows the recent trend.
2. **Read the charts.** Did vibration or temperature climb slowly, or jump? Is it still high, or has it come back down? See [Read the charts](analyse-data).
3. **Ask the agent.** Open the machine, then click the sensor in the **Sensors** list. If the machine fills the whole page, click the small icon next to the microphone in the message box to show the ready-made questions. **Show the chat** at the top right of the panel does the same. When a sensor is in warning or alarm, a **Review** button also shows there. It asks the agent to investigate. You can also type your own question, for example "What changed on Mixer 2 gearbox, and how urgent is it?"
4. **Check the machine while it is running.** Listen for new noise. Look for leaks, loose guards, heat or movement. Compare it with a similar machine nearby. Keep clear of moving parts.
5. **Decide.** Keep watching, plan a repair, or act now.
6. **Tell the app what you found.** See the next section.

:::caution Safety first
Observe the machine while it is running, from a safe position. Isolate it only if you need to work near rotating parts, and always follow your site's isolation procedure. The sensors are wireless, so there are no sensor cables to check or unplug.
:::

## How do I close an alert?

On **Status**, find the alert under **Active Alerts** and click its envelope icon, labelled **Give feedback**. A short form opens called "Issue resolution feedback".

When a machine has an alert, the envelope icon on the machine's own card is labelled **Resolve asset** and does the same job.

| Field | What to enter |
| --- | --- |
| **Failure mode** | What was wrong. |
| **Failure cause** | Why it happened. |
| **Action taken** | What you did. |
| **Downtime avoided** | Hours saved. Optional. |
| **Saving** | Dollars saved. Optional. |
| **Comments** | Anything the next person should know. Optional. |

The form may ask one or two extra questions for some machines.

Then click **Resolve**. The alert closes.

Found nothing wrong? Say so. Pick **No failure detected**. That answer is just as useful, because your answers train future alerts.

## How do I report a failure the sensors missed?

If a machine failed and there was no alert, tell us. This is how the alerts get better.

1. On **Status**, find the machine's card.
2. Click the envelope icon on the card, labelled **Report failure**. A form opens called "Report undetected failure".
3. Fill in the fields below.
4. Click **Submit report**. Click **Cancel** to leave without sending.

| Field | Choices |
| --- | --- |
| **Sensors** | Tick the sensor or sensors on the part that failed. |
| **Failure mode** | Blockage, Cavitation, Corrosion, Deposit, Imbalance, Keep monitoring (undetermined), Lubrication, Misalignment, Resonance, Rotating Looseness, Structural Looseness, Transmitted fault, Other, No failure detected |
| **Failure cause** | Administration, Change over, Design, Fabrication, Maintenance, Operation, Quality, Wear, Undetermined, No failure, Other |
| **Action taken** | Adjust, Clean, Lubricate, Modify, Replace, No action (keep monitoring), Other |
| **Comments** | Optional. What you saw, and when. |

:::info This is a real report
A report is saved against the machine and is used to train future alerts. Only send one for a real failure.
:::

Next: [Find a machine](find-assets).
