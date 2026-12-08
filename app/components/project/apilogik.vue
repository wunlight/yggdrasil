<template>
  <div class="flex flex-col gap-3">
    <h3 class="section-title">
      Building a Responsive, Event-Storm-Proof Frontend for Real-Time Fire Alarm Monitoring
    </h3>
    <p>
      <b>Apilogik Watch</b> is a real-time SaaS platform built to monitor fire alarm panels across
      different sites. Since fire alarm hardware varies widely by manufacturer, the system relies on
      an on-site gateway to translate brand-specific protocols and stream normalized events through
      WebSockets to the frontend.
    </p>
    <p>
      While the end-to-end flow-panel to gateway, gateway to WebSocket, WebSocket to browser-sounds
      simple, building a frontend that stays fast and accurate under real-world conditions comes
      with subtle challenges. As the number of registered devices grows and alarm events arrive in
      rapid bursts, naive data fetching quickly leads to sluggish screens, redundant API traffic,
      and out-of-sync UI states.
    </p>

    <h3 class="section-title">Caching Slow-Moving Data to Reduce Server Load</h3>
    <p>
      One of the clearest performance issues in the earlier implementation was repeated, uncached
      API calls. Every navigation or refresh re-fetched the same reference data, making views like
      the active devices list noticeably slow once many panels and sensors were registered—and
      adding unnecessary strain on the backend during peak traffic.
    </p>
    <ul class="section-list list-disc">
      <p>
        In the redesigned frontend, slow-moving data—such as icons, site locations, and device
        metadata—is cached client-side. By separating relatively static reference data from live
        alarm telemetry:
      </p>
      <li>Views load noticeably faster without waiting on repetitive metadata requests.</li>
      <li>
        Backend traffic stays predictable even when operators frequently switch views or when system
        activity spikes.
      </li>
      <li>Background refreshes can update cached data quietly without blocking the interface.</li>
    </ul>

    <h3 class="section-title">Surviving WebSocket Event Storms</h3>
    <p>
      In fire alarm monitoring, events rarely arrive one at a time; a single incident or gateway
      reconnect can trigger a burst of WebSocket messages within seconds. Firing a full server fetch
      on every incoming message would flood the API and risk older responses overwriting newer
      states.
    </p>
    <ol class="section-list list-decimal">
      <p>
        Instead, incoming WebSocket events pass through a three-step flow designed to keep the UI
        both immediate and eventually consistent:
      </p>
      <li>
        <b>Immediate in-memory / store update</b>: As soon as a WebSocket event arrives, the
        frontend updates its in-memory store right away so operators see status changes without
        waiting for a round-trip API call.
      </li>
      <li>
        <b>Debounced server synchronization</b>: Rather than fetching immediately on every message,
        a debounce window waits until incoming events settle down before requesting fresh state from
        the server.
      </li>
      <li>
        <b>In-flight request cancellation</b>: If a new WebSocket event arrives while a
        synchronization request is already in flight, the pending request is cancelled and replaced
        with a new one. This ensures the final response applied to the UI always corresponds to the
        latest wave of events.
      </li>
    </ol>
  </div>
</template>
