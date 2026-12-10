---
sidebar_position: 1
sidebar_label: "Quick start: your first 15 minutes"
description: Sign in, check your machines, open one, read its charts, ask the agent a question, and know what to do when an alert arrives.
---

# Quick start: your first 15 minutes with Predict

Predict watches your machines with wireless vibration and temperature sensors. It tells you when a machine starts to behave differently, so you can plan a repair before it stops.

This page takes about 15 minutes. Do each step in the app as you read.

:::tip The one habit that matters
Open **Status** once a day. If everything is Healthy, you are done in under a minute.
:::

## How do I sign in?

1. Open your company's Factory AI address in a browser. It looks like `https://[your-company].f7i.ai`. The address is in your invitation email.
2. Enter your email, then follow the prompts.

First time? Open the invitation email and accept it first. See [Accepting your invitation](../getting-started/accept-invite). For every sign-in option, see [Logging in](../getting-started/login).

Once you are in, you will see three things on every page:

| What | Where | What it is for |
| --- | --- | --- |
| The menu | Left side | Move between **Dashboard**, **Assets** and **Status**. Your site name is at the top. Your own name is at the bottom. |
| The message box | Bottom of the page | Ask the agent a question in plain words. |
| The page itself | Middle | Your machines, charts and alerts. |

Your menu may show more items than these. That depends on what your company uses.

## How do I check my machines?

Click **Status** in the menu.

- Each machine has a card. A green dot means it is healthy.
- If a sensor needs attention, an **Active Alerts** section appears at the top of the page.
- Use the search box or the area buttons to narrow the list.

More detail: [Check Status and respond to alerts](resolving-issues).

## How do I open a machine?

Click the machine's card on **Status**. It opens in a panel.

You can also click **Search** in the menu (or press Ctrl K) and type part of the name, for example "mixer".

The panel shows where the machine is, its sensors, each sensor's status word and its latest reading, for example "2.6 mm/s · 22°C".

More detail: [Find a machine](find-assets).

## How do I read the charts?

Each sensor has two charts.

| Chart | Measured in | What a problem often looks like |
| --- | --- | --- |
| Vibration | mm/s | A steady climb over days or weeks, or a sudden step up that stays up. |
| Temperature | °C | A rise that does not match the weather or the production load. |

A flat, steady line is good news. A change is what matters, not the exact number.

Readings arrive at intervals through the day, not every second. Use the date box above the charts to look further back.

More detail: [Read the charts](analyse-data).

## How do I ask the agent?

Type in the message box at the bottom of any page and send. Use plain words. For example:

- "Is anything wrong with Mixer 2 gearbox?"
- "Which machines changed the most this week?"
- "What has changed on Conveyor 4 motor over the last 30 days?"

When you open a sensor, the panel also offers ready-made questions such as **Check its health** and **Explain what changed**. Click one, then send.

More detail: [Ask the agent](factory-chat).

## What do I do when an alert arrives?

1. **Open the alert.** Go to **Status** and find the machine under **Active Alerts**.
2. **Look at the charts.** Did the reading climb slowly or jump? Is it still high?
3. **Ask the agent.** On the sensor, use **Check its health** or **Explain what changed**.
4. **Go and look at the machine while it is running.** Listen, look and compare it with a similar machine. Keep clear of moving parts. Isolate the machine only if you need to work near rotating parts, and follow your site's isolation procedure.
5. **Tell the app what you found.** Use **Resolve** on the alert. This closes the alert and teaches the system.

The sensors are wireless. There are no cables to check.

More detail: [Check Status and respond to alerts](resolving-issues).

## What if a gateway goes offline?

A gateway is the small box that collects readings from nearby sensors and sends them to Factory AI. If it loses power or its internet connection, readings from its sensors stop arriving. The machines are not affected. Only the monitoring is.

1. Check the gateway has power and its light is on.
2. Check nobody has unplugged it or moved it.
3. Follow [Hardware troubleshooting](../hardware-setup/troubleshooting).

Readings should start again once the gateway is back online.

To be told when a sensor or gateway goes offline, turn on **Platform Notifications**. Click your name at the bottom of the menu, then **Settings**. See [How will I know about an alert?](resolving-issues#how-will-i-know-about-an-alert)

## Where do I get help?

- **This documentation.** In the app, click your name at the bottom of the menu, then **Documentation**.
- **The agent.** Ask it. It knows your machines.
- **Factory AI support.** Email [support@f7i.ai](mailto:support@f7i.ai). Tell us the machine and what you were trying to do.

Next: [Check Status and respond to alerts](resolving-issues).
