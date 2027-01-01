---
projectId: apilogik
---

::hero{class="bg-red-100"}
#title
Realtime Monitoring System
Apilogik Watch

#stacks

::::ui-badge{label="TypeScript"}
::::

::::ui-badge{label="Vue" color="lime"}
::::

::::ui-badge{label="Pinia" color="amber"}
::::

::::ui-badge{label="Leaflet" color="purple"}
::::

::

::wrapper

## The Problem

### Incomplete Events and a Frontend-Only Fix.

Apilogik Watch was no longer maintained by its original developers, and I could only make changes on the frontend. This meant that any solution had to work with the data and endpoints the backend already provided.

The app received device events through a websocket, and although that data was accurate, it was incomplete. It did not include the metadata needed to display each device, such as the icon URL and the user-customizable color code for its state, whether alarm, trouble, or normal.

Because of this, the frontend used the websocket only as a trigger: every incoming event caused it to fetch all active devices again before updating the screen. As the number of devices grew, each request took much longer. During an event storm, these slow requests were triggered repeatedly and piled up, so the challenge was to keep the interface up to date without changing the backend or requesting the full device list for every event.

<!-- [Flowchart: previous flow. Device event → websocket → fetch all active devices → update UI] -->

## Solution#1 Cache

### Completing Events with Cached Metadata

To fill the gap in the websocket data, I used Dexie, a library for working with the browser's IndexedDB, to cache the device metadata for each device type. This included the icons and color codes for its different states. This metadata changes far less often than device activity, so there was no need to retrieve it again every time an event arrived.

When an event comes in, the frontend uses the device's type and current state to find the matching metadata in the local cache. For example, an alarm event is matched with the alarm icon and color for that type of device. The websocket describes what happened, while the cache describes how to display it.

<!-- [Diagram: websocket event (device type + state) + cached metadata (icon + color) → complete device view] -->

## Solution#2 Immediate UI Updates

### Showing Changes as Events Arrive

With the metadata available locally, I changed the role of the websocket from a trigger for refetching to a direct source of UI updates. When an event arrives, the application updates the affected device's state right away, using the cached metadata to apply the matching icon and color code.

A change no longer has to wait for the full list of active devices before it appears on the screen, which separates what users see from how long the backend takes to respond. The one thing the frontend does not determine on its own is the order of the list, which the backend arranges automatically, so a later synchronization is still needed.

<!-- [Screenshot: device list before and after an incoming alarm event, using dummy data] -->

## Debounced Synchronization

### Reordering After Events Settle

To keep the list order in sync, the frontend still needs to fetch the active devices from the backend. Instead of sending a request for every event, I debounced it: each new event resets a short timer, and the request is sent only after no new events have arrived for a few seconds.

For example, ten events in quick succession would previously have triggered ten full fetches, but with debouncing they result in just one. Meanwhile, the device states on screen continue to update from the websocket. The trade-off is that the list order can be temporarily outdated, and if events keep arriving without a long enough pause, the synchronization keeps being postponed.

[Flowchart: new flow. Websocket event → update UI from cache → reset timer → events settle → fetch active devices → reorder list]

## Result

### Testing with Simulated Event Storms

To see how the application behaved under pressure, we used a separate testing tool to simulate panels sending messages to the gateway. The setup consisted of three panels with eight devices each, for a total of 24 simulated devices. The tool picked events at random, which made the incoming traffic unpredictable instead of following a fixed script.

Throughout the simulation, the application kept running normally, made fewer network requests than the previous flow, and showed no issue with the active device fetch getting stuck. While this was not a test on physical hardware, it allowed us to exercise the same message flow from panel to gateway and observe how the frontend handled bursts of random events.

<!-- [Image: testing setup. Testing tool (3 panels × 8 devices) → gateway → backend → websocket → frontend] -->

::
