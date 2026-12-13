<script setup lang="ts">
import cashier from "~/assets/images/projects/amigo/cashier.png";
import dashboard from "~/assets/images/projects/amigo/dashboard.png";
import receipt from "~/assets/images/projects/amigo/receipt.png";
</script>

<template>
  <div class="flex flex-col gap-3">
    <h3 class="section-title">Reducing Calculation Overhead in a Motorcycle Repair Shop</h3>
    <p>
      This project started with a simple goal at home: making day-to-day operations a bit lighter
      for my dad at motorcycle repair shop. Even though he has been <b>fixing bikes</b> and
      <b>calculating service charges</b> since he was young, adding up service items by hand during
      busy hours becomes tiring and prone to miscalculation as age catches up.
    </p>
    <ol class="section-list list-decimal">
      <p>Looking closely at how the shop runs day to day, two core problems stood out:</p>
      <li>
        <b>Speed and Accuracy in Sales Recording</b>: Manual calculation and recording slow things
        down when customers are ready to pay, while increasing the risk of math errors on service
        totals and daily sales summaries.
      </li>
      <li>
        <b>Practical Digital Receipts</b>: Customers often want a clear breakdown of what they paid
        for without relying on physical paper slips that are easy to misplace.
      </li>
    </ol>
    <img
      :src="receipt"
      alt="digital receipt"
      class="self-center w-64 border-4 border-black shadow-[4px_4px_0_0_var(--color-lime-400),8px_8px_0_0_var(--color-black)] rounded-lg"
    />
    <p>
      Because of that, I built a <b>Point of Sale (POS) system</b> focused specifically on recording
      services. It is designed to cut out repetitive mental math so serving customers and logging
      sales becomes faster and more accurate. As a practical touch for everyday use, it also
      generates <b>digital receipts</b> that can be shared straight to WhatsApp using a
      <span class="code-wrap">wa.me</span>
      URI-giving the shop an easy workflow without over-engineering or setting up complex APIs from
      day one.
    </p>

    <h3 class="section-title">Built for Speed, Simplicity, and Single-Shop Operations</h3>
    <ul class="section-list list-disc">
      <p>
        To keep the application fast and practical for everyday use, I intentionally narrowed the
        scope around how a single conventional repair shop actually operates-cutting out enterprise
        features that would only slow down the counter.
      </p>
      <li>
        <b>Single-Shop Focus</b>: The system is tailored for a single independent repair shop, with
        no multi-branch management or supplier tracking modules.
      </li>
      <li>
        <b>No Inventory / Stock Restrictions</b>: There is no stock management system enforcing item
        limits. In a real-world workshop, blocking a sale because the system thinks an item is out
        of stock creates unnecessary friction, so items can be sold freely without inventory checks
        getting in the way.
      </li>
    </ul>

    <h3 class="section-title">Core Features</h3>
    <ol class="section-list list-decimal">
      <li>
        <b>Fast Checkout & Inline Item Creation</b>: The cashier screen is designed to minimize
        clicks and context switching. If a service operation or spare part isn't in the catalog yet,
        it can be created directly from the cashier page and immediately added to the active cart
        once saved.
      </li>
      <img
        :src="cashier"
        alt="cashier page"
        class="mx-auto mt-3 mb-6 max-w-lg border-4 border-black shadow-[4px_4px_0_0_var(--color-sky-500),8px_8px_0_0_var(--color-black)] rounded-lg"
      />
      <li>
        <b>Duplicate Prevention with Idempotency Keys</b>: During rush hours or unstable
        connections, accidental double-clicks or retries shouldn't create duplicate transactions.
        Each sale row is assigned a frontend-generated idempotency key so repeated submissions are
        safely deduplicated on the backend.
      </li>
      <li>
        <b>Daily Dashboard & Flexible Reporting</b>: To give clear visibility into shop performance
        without manual end-of-day tallying, the system includes a daily report dashboard alongside a
        reporting view with custom date filters and quick weekly or monthly duration presets.
      </li>
      <img
        :src="dashboard"
        alt="dashboard page"
        class="mx-auto mt-3 mb-6 max-w-lg border-4 border-black shadow-[4px_4px_0_0_var(--color-rose-500),8px_8px_0_0_var(--color-black)] rounded-lg"
      />
    </ol>

    <h3 class="section-title">Pragmatic Stack & Checkout Flow</h3>
    <ul class="section-list list-disc">
      <p>
        For this project, I chose a stack I was already comfortable building with Nuxt on the
        frontend, Golang for the backend API, and PostgreSQL as the primary database. Beyond
        familiarity that allowed me to ship quickly, each piece fits the operational needs of a
        single-shop POS well:
      </p>
      <li>
        <b>Nuxt + Nitro (as a Request Proxy)</b>: Instead of exposing the Go backend directly to the
        browser and dealing with cross-origin setup, Nitro acts as a lightweight proxy forwarding
        API calls to the Go service. This keeps all core business rules centralized in Go while
        maintaining a clean, single-origin interface on the frontend.
      </li>
      <li>
        <b>Golang</b>: Provides fast execution, strong type safety, and predictable error handling
        for checkout validation, idempotency checks, and reporting queries.
      </li>
      <li>
        <b>PostgreSQL</b>: Guarantees ACID compliance so a sale header and all its line items commit
        atomically, while offering reliable timestamp handling (<span class="code-wrap"
          >timestamptz</span
        >) for daily, weekly, and monthly report filtering.
      </li>
    </ul>

    <h3 class="section-title">Data Model Design</h3>
    <ul class="section-list list-disc">
      <p>
        Sales data is structured around a main <span class="code-wrap">sales</span> table paired
        with two dedicated item tables <span class="code-wrap">sale_operation_items</span> for
        labor/services and <span class="code-wrap">sale_sparepart_items</span> for parts:
      </p>
      <li>
        <b>Separation of Services and Parts</b>: Keeping services and spare parts in separate tables
        reflects the shop's domain cleanly and makes it straightforward to break down revenue
        between labor and parts in reports.
      </li>
      <li>
        <b>Historical Price & Name Snapshots</b>: Both item tables store
        <span class="code-wrap">name</span> and <span class="code-wrap">unit_price</span> alongside
        nullable foreign keys (<span class="code-wrap">operation_id</span> and
        <span class="code-wrap">sparepart_id</span>). If a service tariff or part name changes
        later, past sales records remain intact.
      </li>
      <li>
        <b>Idempotency & Auditability</b>: The <span class="code-wrap">sales</span> table tracks a
        frontend-generated <span class="code-wrap">idempotency_key</span> to prevent duplicate
        entries on retries or accidental double submissions. Rather than hard-deleting mistaken
        transactions, cancellations are handled via soft-void fields (
        <span class="code-wrap">voided_at</span>, <span class="code-wrap">voided_by</span>, and
        <span class="code-wrap">void_reason</span>) to preserve an accurate audit trail.
      </li>
    </ul>

    <h3 class="section-title">End-to-End Cashier & Receipt Workflow</h3>
    <ol class="section-list list-decimal">
      <p>
        The checkout experience is built to keep the counter moving quickly without forcing
        unnecessary steps:
      </p>
      <li>
        <b>Cart Building & Inline Creation</b>: The cashier adds services and spare parts to the
        cart. If an item does not exist yet, it can be created inline on the cashier screen and
        automatically appended to the active cart upon creation.
      </li>
      <li>
        <b>Checkout & Payment Selection</b>: Once the cart is ready, a checkout form appears with a
        selector for the payment method (Cash or Transfer) and optional notes, submitting the
        payload along with its idempotency key to the backend.
      </li>
      <li>
        <b>Optional WhatsApp Receipt Generation</b>: As soon as the checkout succeeds, the frontend
        stores the saved transaction response in local state and transitions to a minimal Send
        Receipt prompt containing only a phone number input. If the customer wants a digital
        receipt, entering their number formats the stored sale summary into a text message and opens
        a wa.me URI; otherwise, the cashier can dismiss the prompt immediately and move on to the
        next customer.
      </li>
    </ol>
  </div>
</template>
