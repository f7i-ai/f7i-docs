---
sidebar_position: 2
sidebar_label: Factory AI Installer app
description: How to install sensors on site with the Factory AI Installer iPhone app.
---

# Install sensors with the Factory AI Installer app

The Factory AI Installer app runs on an iPhone. On site you use it to:

- **Check the network** before you mount a gateway.
- **Tap each sensor's NFC tag** to record it.
- **Put the sensor on its row** of the site's asset list in Factory AI.
- **Take photos** of the sensor and the machine it is on.

This page goes through it in the order you work on site. The pictures use a made-up site, so your sites and sensors will look different.

:::info Where does this page fit?
This page is the detailed guide to the app. For the whole install in order, see [Hardware Setup](./overview.md) and the [Sensor & Gateway Installation Procedure](./sensor-gateway-install-sop.md).

Where to place a sensor and how to glue it on is in the [Sensor Install Guide](./sensor-install-guide.mdx).
:::

## What do I need before I go to site?

- **The Factory AI Installer app on an iPhone that reads NFC.** The phone needs iOS 17 or later. If the phone can't read NFC, the **Scan tag** button is greyed out and says "NFC reading isn't available on this device."
- **A Factory AI login with access to the site.** You sign in with your Factory AI email and password. If you haven't set a password yet, see [Accepting Your Invitation](../getting-started/accept-invite.md).
- **Access to the areas you'll work in.** Check with the site before you go.
- **Signal when you start.** You need it to sign in and to load your sites. After that, much of the work carries on without it. See [What works with no signal?](#what-works-with-no-signal)
- **Outbound network access for the gateways.** Gateways need outbound access to **iot.xube.io on port 8883** (secure MQTT, over TCP). Ask the site's IT team to allow it on the network the gateways will use. You can check it on site with the app. See [How do I check the network before mounting a gateway?](#how-do-i-check-the-network-before-mounting-a-gateway)
- **Cleaning supplies and adhesive** for the sensors. See the [Sensor Install Guide](./sensor-install-guide.mdx).

## How do I sign in?

1. Open the app and go to the **Devices** tab. It asks you to sign in first, so every scan is recorded against a person.
2. Type your email and password.
3. Tap **Sign in**. It takes about 10 seconds. iOS can fill in a saved password.
4. **More than one workspace?** The app shows **Choose a workspace** and says "Your email and password work in more than one workspace. Pick one to start." Tap the workspace for this site.

<div className="phones">

<figure>

![Signing in: typing an email and password, tapping Sign in, then choosing the site Riverside Plant](./img/installer-app/sign-in.gif)

<figcaption>

Sign in, then tap your site.

</figcaption>
</figure>

<figure>

![The Choose a workspace screen, listing Example Foods and Example Dairy](./img/installer-app/choose-workspace.png)

<figcaption>

Only if your login has more than one workspace.

</figcaption>
</figure>

</div>

If something goes wrong:

- **Forgot your password?** Tap **Forgot password?**. The app tells you to reset it on the Factory AI website, then sign in in the app.
- **"That email and password didn't work. If your company uses single sign-on, the app can't sign you in yet."** Check your email and password. If you sign in to Factory AI with your company's single sign-on, you can't use the app yet.
- **"You're still on the temporary password from your invite. Set your own password on the Factory AI web site first, then sign in here."** Set your own password on the website, then sign in again.
- **"Too many tries. Try again in N minutes."** Wait that long, then try again.
- **"Couldn't reach Factory AI sign-in. Check your connection and try again."** You have no signal. Move to where you have signal.

You stay signed in after you close the app, with or without signal. To sign out, tap **Sign out** on the site list, or in the **•••** menu once a site is chosen.

## How do I choose the site?

After you sign in, the app lists **Your sites**. These are the sites your login can see, each with the number of sensors Factory AI already has there.

1. Tap the site you are at.
2. The **Devices** tab now shows that site's list, titled with the site's name.

The app remembers the site for next time.

- **Wrong site?** Tap the **•••** menu, then **Switch site**.
- **Another workspace?** Tap **Switch workspace**. You only see it if your login has more than one workspace. It asks for your password again.
- **"No sites yet. A site appears here once it has a sensor in Predict."** Your site isn't listed yet. Contact Factory AI.

<div className="phones">

<figure>

![The Choose a site screen, listing Your sites with the number of sensors at each](./img/installer-app/your-sites.png)

<figcaption>

Your sites, with how many sensors each one has.

</figcaption>
</figure>

<figure>

![A site's list of sensors, each marked Matched here, with the Scan tag button below](./img/installer-app/site-list.png)

<figcaption>

The site's list, with **Scan tag** at the bottom.

</figcaption>
</figure>

</div>

## How do I check the network before mounting a gateway?

Gateways send their data out to **iot.xube.io on port 8883** (secure MQTT). If the site's network blocks that, the gateway can't send anything. Check it with the app's **Network** tab before you mount the gateway. The Network tab works without signing in.

Factory AI sets up each gateway's network connection for you, remotely.

1. Join the iPhone to the network the gateway will use.
2. Open the **Network** tab.
3. Tap **Check iot.xube.io:8883**. The check starts straight away.
4. Read the result.

| The app says | What it means | What to do |
| --- | --- | --- |
| "Connected to iot.xube.io port 8883 … The port is open." | The network lets gateway traffic out. | Go ahead and mount the gateway. |
| "… refused the connection. The host is reachable, but nothing is listening on that port." | Something answered, but not the server. | Contact Factory AI. |
| "No answer from iot.xube.io port 8883 … A firewall may be blocking it, or the host is down." | Most likely a firewall. | Ask the site's IT team to allow outbound TCP to iot.xube.io on port 8883. Then check again. |
| "Couldn't find iot.xube.io. Check the name, or try an IP address." | The network's DNS can't look up the name. | Try **DNS lookup (nslookup)** below, and ask the site's IT team. |
| "Couldn't connect to iot.xube.io port 8883 …: (reason)" | Something else stopped the connection. The reason is at the end. | Ask the site's IT team, or contact Factory AI. |

<div className="phones">

<figure>

![The Network tab, with This network at the top and the Tools list below it](./img/installer-app/network-tab.png)

<figcaption>

The **Network** tab.

</figcaption>
</figure>

<figure>

![Tapping Check iot.xube.io:8883 on the Network tab, and the answer that the port is open](./img/installer-app/check-network.gif)

<figcaption>

Tap the check, then read the result.

</figcaption>
</figure>

</div>

### What else is on the Network tab?

- **This network:** the connection type, IP address, subnet mask, gateway and DNS servers. Here "gateway" means the network's router, not a Factory AI gateway. Long-press a value to copy it. It refreshes when the phone changes network.
- **Ping gateway:** opens **Ping** with the network's router already filled in. Tap **Start ping**.
- **Ping:** any host name or IP address, 4 times, 10 times or nonstop.
- **DNS lookup (nslookup):** starts on iot.xube.io and asks the network's own DNS server. You can type another server, for example `1.1.1.1`. An IP address gets a reverse lookup.
- **Port check (nc):** the same check as above, for any host and port. It tells you if the port is open, refused (the host is up, but nothing is listening) or timed out (likely a firewall).

:::note Local Network access
iOS asks for **Local Network** access the first time you ping or look up something on the local network. If you said no, turn it on in **Settings > Factory AI Installer > Local Network**.
:::

## How do I tap the sensor's tag?

:::tip Fit the sensor first
Fit the sensor to the machine before you save it on its row. The [Sensor Install Guide](./sensor-install-guide.mdx) covers where to place it, cleaning and adhesive. The app's **Installed** time starts as the time you save, so saving straight after fitting keeps it right.
:::

1. Tap **Scan tag**.
2. Hold the top of the iPhone against the NFC mark on the sensor.
3. The scan opens straight away.

The scan is saved on this phone at the site you chose, with your email. The phone reads the tag's own ID (its UID) and, if the sensor has one on its tag, the sensor's device ID. Factory AI knows the sensor by its device ID.

- **"More than one tag found. Hold the phone near just one device."** Two tags were in range. Move closer to just one.
- **"This tag has no NDEF data, so it carries no device ID."** The app still saves the tag's UID, but it can't put the sensor on a row. Its row says **No device ID on tag**. Contact Factory AI.
- **Scanned the same tag again?** That updates the same entry. Its name and notes stay.

### Is it a sensor or a gateway?

Each scan has a **Type**: **Sensor**, **Gateway** or **Unsorted**.

- **A tag with a device ID** starts as **Sensor**.
- **A tag with no device ID** starts as **Unsorted**.
- **For a gateway,** set **Type** to **Gateway**. Gateways don't go on the asset list, so a gateway's screen has no Factory AI section and no photos.

You can give any scan a **Name** and **Notes** under **On this phone**. These stay on the phone and go in the export. They are not sent to Factory AI.

## How do I put a sensor on its row?

On the sensor's screen, the **Factory AI** section first shows **Checking Factory AI…**, then one of:

- **Not matched yet:** Factory AI has no record of this sensor.
- **Matched to** an area, asset and position: it is already on a row of this site's asset list.
- **In Factory AI** (or **Saved**): Factory AI has it, but not on a row at this site.

The sensor goes on a row at the site shown in the **Site** row: the site you scanned it at.

### If the site has an asset list

The asset list has one row for each planned sensor. Each row has a number, written on the sensor.

1. **Type the number on the sensor.** The number pad comes up by itself for a sensor that isn't on a row yet. When the number can only mean one row, it saves straight away. When other numbers start with it (15 could still become 150), it saves after a short pause. A number that isn't on the list says so, for example "No 15 on the asset list."
2. **Or tap Choose from asset list** and pick the row. You can search by number, area, asset or position. Picking a free row saves straight away.
3. **Check the banner.** It reads like **Saved: 29 → Motor 29**, with **Undo** and **Scan next sensor**.

The row saves by itself, with no **Save** button. If you then type a **Description** or change **Installed**, a **Save** button shows. Tap it to save those too. If saving the row fails, **Save** shows so you can try again.

<div className="phones">

<figure>

![Tapping Scan tag, typing 29 on the number pad, and the app showing Saved: 29 to Motor 29](./img/installer-app/match-by-number.gif)

<figcaption>

Scan, type the number, saved.

</figcaption>
</figure>

<figure>

![Tapping Choose from asset list, picking Gearbox 30 and the app saving it](./img/installer-app/choose-from-list.gif)

<figcaption>

Or pick it from the asset list.

</figcaption>
</figure>

<figure>

![A sensor saved on its row: the banner Saved: 29 to Motor 29, with Undo and Scan next sensor](./img/installer-app/saved-banner.png)

<figcaption>

Saved, with **Undo** and **Scan next sensor**.

</figcaption>
</figure>

</div>

While you hold the iPhone against the sensor, iOS shows its own scan sheet. The recording leaves that out.

### How do I replace a sensor that is already on a row?

In the asset list, a row that already has a sensor is under **Has a sensor**. It says **Has …ABCD**, the last four characters of that sensor's ID.

1. Type that row's number, or pick the row. This does not save.
2. The form shows **Replace sensor …ABCD** instead.
3. Tap it. The new sensor is saved on the row, and the old sensor comes off it.

Tapped it by mistake? Tap **Undo** on the banner. The old sensor goes back on the row.

<div className="phones">

<figure>

![Typing the number of a sensor already in use, tapping Replace sensor, then tapping Undo](./img/installer-app/replace-sensor.gif)

<figcaption>

Replace a sensor, then undo it.

</figcaption>
</figure>

</div>

### What if the sensor isn't on the list?

Tap **Not on the list** to file the sensor under names you type instead. Then fill in the form as below.

### What if the site has no asset list?

Fill in:

- **Area and Asset:** give both or neither. **Choose an existing asset** picks one already at the site. **Same asset as last** repeats the one you used last at this site.
- **Position:** for example "Drive end".

Then tap **Save**. It is also on the bar above the keyboard.

### What else goes in for every sensor?

- **Description:** where the sensor sits, the conditions around it (heat, washdown, guards), and anything unusual. Up to 500 characters.
- **Installed:** when the sensor was fitted. Left alone, it is the time you save. Readings from before it are left out of the sensor's normal vibration level, so set it earlier if you fitted the sensor earlier. On a sensor that is already saved, changing it restarts what the sensor has learned. The app says that takes about two weeks.

### What do the messages mean?

- **"In Factory AI now. Photos go straight on it."** The sensor is saved in Factory AI. Photos waiting on the phone are sent straight away.
- **"It appears in Factory AI with its first reading. Photos taken now go on then."** The sensor shows in Factory AI once it sends its first reading. Photos wait until then.
- **"Factory AI has it at (site). Saving here moves it to (site)."** The sensor is saved at another site. Saving moves it.
- **"This sensor belongs to another workspace. Switch to it to change where it is."** Use **Switch workspace** first.
- **"Couldn't reach Factory AI. Check your connection and try again."** No signal. Tap **Try again** when you have it.
- **"Couldn't load the asset list. You can still type the asset."** Fill in the form instead of picking a row.

## How do I take photos?

A sensor's screen has two photo sections:

- **Sensor photos:** close ups showing where the sensor is fitted. They go on this sensor in Factory AI.
- **Asset photos:** the whole machine. They go on every sensor of that asset (the same area and asset name).

Tap **Take photo** or **Add from library** (up to 10 at a time). Each section shows where its photos are up to:

| The app says | What it means |
| --- | --- |
| **Sending…** | Uploading now. |
| **Saved on this phone. Sends when there is signal.** | Waiting for signal. |
| **Uploaded. Appears in Factory AI once the sensor sends its first reading.** | Waiting for the sensor's first reading. |
| **In Factory AI.** | Done. |

<div className="phones">

<figure>

![Adding a photo of a sensor from the photo library, and the app showing it is in Factory AI](./img/installer-app/photos.gif)

<figcaption>

Add a photo.

</figcaption>
</figure>

<figure>

![The Sensor photos section with one photo, marked In Factory AI](./img/installer-app/photos-done.png)

<figcaption>

The photo is in Factory AI.

</figcaption>
</figure>

</div>

To delete a photo, long-press it, or open it and tap the bin. A photo already in Factory AI comes off the sensor (or off every sensor of the asset). A photo not sent yet comes off the phone.

**Open in Factory AI**, below the photos, opens the sensor's page on the web. Until the sensor sends its first reading, the app warns that the page will be empty.

### How do I go to the next sensor?

Tap **Scan next sensor** on the banner. Or tap **Done**, then **Scan tag** again.

Back on the site's list, scans are grouped as Sensors, Gateways and Unsorted. Each row says where it is up to:

| Row says | Meaning |
| --- | --- |
| Scanned, not matched yet | On this phone, not in Factory AI. |
| Matched here | In Factory AI at this site. |
| Matched at (site) | Factory AI has it at another site. |
| Not checked | The site's list hasn't loaded yet (no signal). |
| No device ID on tag | Nothing to match it by. |
| Gateway | Gateways aren't matched. |

<div className="phones">

<figure>

![The site's list with two more sensors, all marked Matched here](./img/installer-app/list-after.png)

<figcaption>

Back on the list, every sensor says **Matched here**.

</figcaption>
</figure>

</div>

The list also shows sensors other people put on rows at the site. Pull the list down to check Factory AI again. Search finds a name, ID, area or asset.

## What works with no signal?

**Works with no signal:**

- **Scanning.** Scans are saved on the phone at the chosen site.
- **Name, notes and type** on each scan.
- **Photos.** They are kept on the phone, even if you close the app, until they are in Factory AI.
- **Staying signed in.**
- **Your sites, if your login is limited to named sites.** The sensor counts wait for signal.
- **The Network tab.**

**Waits for signal:**

- **Putting sensors on rows.** Checking and saving in Factory AI needs a connection. Rows show **Not checked** until the site's list loads.
- **Sending photos.** Waiting photos are sent when the site's list loads (when you open the site, or pull the list down), when you add another photo, and after a save that puts the sensor in Factory AI.
- **Signing in, sensor counts, and the site list** if your login can see every site.

:::tip
Before you leave site, go somewhere with signal, open the site and pull the list down. That sends any waiting photos and checks every row.
:::

## How do I fix a scan made at the wrong site?

Tap the **•••** menu, then **Scan history**. It shows every scan on this phone, from every site. Scans with no site come first.

- **One scan:** tap it, tap the **Site** row, and pick the right site.
- **Several scans:** tap **Select**, pick the scans (or **Select all** in a group), then tap **Move N to site…**.

This only changes the phone's record, not Factory AI. If the sensor was already on a row, give its number again at the new site.

### How do I delete scans?

- **One scan:** swipe it left and tap **Remove**, or tap **Delete this device** on its screen. The app asks you to confirm: tap **Delete**.
- **The whole site:** tap the **•••** menu, then **Delete this site's scans**. The app asks you to confirm: tap **Delete N scans**.

Deleting only takes scans off this phone. Anything in Factory AI stays.

## How do I export the list?

- **This site:** tap the **•••** menu, then **Export CSV** or **Export JSON**.
- **Everything on the phone:** open **Scan history**, tap the share button, then **Export all (CSV)** or **Export all (JSON)**.

Files are named like `devices-huntingwood-20261128-2122.csv`. The export includes each scan's name, device ID, UID, notes, when it was first and last scanned, who scanned it, the workspace, the site and its type.

<div className="phones">

<figure>

![The menu open, with Switch site, Sign out, Scan history, Export CSV and Export JSON](./img/installer-app/menu.png)

<figcaption>

The **•••** menu.

</figcaption>
</figure>

</div>
