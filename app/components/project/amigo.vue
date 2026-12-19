<script setup lang="ts">
import cashier from "~/assets/images/projects/amigo/cashier.png";
import dashboard from "~/assets/images/projects/amigo/dashboard.png";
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
    <p>
      Because of that, I built a <b>Point of Sale (POS) system</b> focused specifically on recording
      services. It is designed to cut out repetitive mental math so serving customers and logging
      sales becomes faster and more accurate. As a practical touch for everyday use, it also
      generates <b>digital receipts</b> that can be shared straight to WhatsApp using a
      <span class="code-wrap">wa.me</span>
      URI-giving the shop an easy workflow without over-engineering or setting up complex APIs from
      day one.
    </p>

    <h3 class="section-title">Cashier Workflow - Designing the Transaction Experience</h3>
    <p>
      The Cashier page is designed as a unified workspace that minimizes screen navigation and
      simplifies transaction recording at the workshop counter. Rather than focusing on warehouse or
      inventory management, the system prioritizes a straightforward sales workflow: selecting
      services and spareparts, reviewing transaction details, adjusting prices when necessary, and
      completing payments.
    </p>
    <img
      :src="cashier"
      class="self-center max-w-3xl border-4 border-black rounded-lg shadow-[4px_4px_0_0_var(--color-lime-400),8px_8px_0_0_var(--color-zinc-950)]"
    />

    <h3 class="section-title">Designing the Cashier Interface</h3>
    <p>
      The interface is organized into three main areas that work together within a single workspace.
    </p>
    <p>
      The <b>Catalog Area</b> occupies most of the left side of the screen and is divided into
      Operations and Spareparts. Operations are displayed in a horizontal scrollable rail at the
      top, while Spareparts use a multi-column grid to accommodate their wider variety. This layout
      gives more space to spareparts without making the service catalog unnecessarily large.
    </p>
    <p>
      The <b>Transaction Cart</b> is positioned as a side panel on the right, separating item
      selection from transaction review. This allows cashiers to monitor selected items and their
      respective prices while continuing to browse the catalog.
    </p>
    <p>
      At the bottom of the cart, the <b>Checkout Area</b> displays separate totals for Operations
      and Spareparts, followed by the Grand Total and a prominent Checkout button. Keeping these
      elements together makes the transaction summary and final action easy to access throughout the
      process.
    </p>

    <h3 class="section-title">Selecting and Managing Catalog Items</h3>
    <p>
      The catalog is divided into two categories: Operations and Spareparts. Both use a simple
      structure consisting of a name and a default price.
    </p>
    <p>
      Operations represent workshop services, such as oil changes or carburetor servicing, while
      Spareparts represent physical products sold by the workshop, such as engine oil, spark plugs,
      and brake pads.
    </p>
    <p>
      Cashiers can search for items using the filter available in each catalog section. If an item
      is not yet registered, they can create one directly through the <b>+ Add New Operation</b> or
      <b>+ Add New Sparepart</b> buttons. Once successfully created, the new item is automatically
      added to the current transaction, eliminating the need to manually find and select it again.
    </p>
    <p>
      Each catalog card displays the item name and default price, with a compact layout to maximize
      the number of visible items. Selecting an item through the + button immediately adds it to the
      Transaction Cart with an initial quantity of one.
    </p>
    <p>
      The interaction differs slightly between the two categories. Spareparts display - / + controls
      after being added, allowing cashiers to adjust quantities directly from the catalog.
      Operations, on the other hand, display a removal icon instead of quantity controls.
    </p>
    <p>
      This distinction is intentional. Although workshop services can occasionally be charged more
      than once within a transaction, such cases are relatively rare. Providing quantity controls on
      every Operation card would introduce unnecessary visual complexity to an interface designed
      around compact catalog cards. Cashiers can still manage the selected operation through the
      Transaction Cart when adjustments are needed.
    </p>

    <h3 class="section-title">Managing Transaction Details</h3>
    <p>
      The Transaction Cart acts as the central place for reviewing and adjusting selected items
      before checkout.
    </p>
    <p>
      Each cart item displays its name, quantity, active price, and line subtotal. Cashiers can
      increase or decrease quantities using the - / + controls or remove items entirely using the
      trash icon.
    </p>
    <p>
      One important consideration in conventional workshop transactions is pricing flexibility. The
      price displayed in the catalog represents the default selling price, but actual transaction
      prices may occasionally differ. To accommodate this, the cart supports an
      <b>Inline Price Override</b> interaction. By clicking an item's displayed price, cashiers can
      open a numeric input popover and adjust the selling price directly. These changes only affect
      the current transaction's cart state. The original default price in the master catalog remains
      unchanged. This allows cashiers to handle transaction-specific price adjustments without
      unintentionally modifying the standard price used for future sales. Every change to an item's
      quantity or price immediately updates its line subtotal. The system then recalculates Total
      Operations, Total Spareparts, and the Grand Total automatically.
    </p>
    <p>
      To prevent transaction data from being lost due to accidental page refreshes or browser
      closures, every cart modification is persisted in local storage. When the Cashier page is
      reopened, the previously saved cart can be recovered, allowing the cashier to continue an
      unfinished transaction instead of starting over.
    </p>

    <h3 class="section-title">Completing the Checkout Process</h3>
    <p>
      Once the cashier has reviewed the cart, selecting the Checkout button initiates the payment
      confirmation process.
    </p>
    <p>
      The frontend prepares the transaction data, including the selected Operations and Spareparts,
      their quantities, active selling prices, category subtotals, and Grand Total. A checkout
      dialog then allows the cashier to select the payment method, either Cash or Transfer, and
      optionally provide a transaction note.
    </p>
    <p>
      The system focuses on recording which payment method was used rather than handling the actual
      payment process. There is no integrated payment gateway or automated payment verification
      within this workflow.
    </p>
    <p>
      After the cashier confirms the transaction, the frontend submits the prepared payload to the
      backend. To protect against duplicate sales caused by failed requests or repeated submissions,
      the frontend generates a unique UUID using the browser's cryptographic API for each checkout
      attempt. This UUID is included as an <b>idempotency key</b> in the request.
    </p>
    <p>
      The backend stores and uses this key to identify previously processed checkout requests. If
      the same transaction request is retried, the idempotency mechanism prevents the same sale from
      being recorded more than once.
    </p>
    <p>
      This approach helps maintain transaction consistency even when network interruptions or
      unexpected request failures occur.
    </p>
    <p>
      Ultimately, the Cashier workflow is designed to keep everyday sales operations simple. By
      combining catalog browsing, flexible cart management, persistent transaction state, and
      protected checkout submission into one workspace, the system reduces unnecessary interactions
      while accommodating the practical needs of a conventional motorcycle workshop.
    </p>

    <h3 class="section-title">Dashboard Overview - Understanding Workshop Sales Performance</h3>
    <p>
      The Dashboard is designed to provide a quick overview of the workshop's sales performance,
      allowing owners or operators to understand daily business activity without having to inspect
      individual transaction records.
    </p>
    <p>
      The interface organizes sales information into four main areas: daily performance indicators,
      revenue and payment method visualizations, top-performing catalog items, and recent
      transaction activity. Each section provides a different perspective on workshop operations,
      helping users understand not only how much revenue is generated but also where it comes from.
    </p>
    <img
      :src="dashboard"
      class="self-center max-w-3xl border-4 border-black rounded-lg shadow-[4px_4px_0_0_var(--color-rose-400),8px_8px_0_0_var(--color-zinc-950)]"
    />

    <h3 class="section-title">Monitoring Daily Performance</h3>
    <p>
      At the top of the Dashboard, four KPI cards summarize the workshop's daily sales activity.
    </p>
    <p>
      <b>Total Revenue</b> displays the accumulated revenue generated from completed transactions
      today. This provides an immediate indication of the workshop's daily sales performance.
    </p>
    <p>
      <b>Total Transactions</b> shows the number of completed transactions, helping users understand
      sales volume alongside revenue. Reading these two metrics together provides better context: a
      higher revenue figure could result from fewer high-value transactions or a larger number of
      smaller purchases.
    </p>
    <p>
      <b>Average Sale</b> represents the average transaction value, calculated by dividing today's
      total revenue by the number of completed transactions. This metric helps users understand the
      typical value of each sale and observe whether customers tend to purchase multiple services
      and spareparts together or make smaller individual purchases.
    </p>
    <p>
      <b>Total Items Sold</b> summarizes the total quantity of items sold today, combining
      Operations and Spareparts. Unlike the transaction count, this metric provides additional
      context about the volume of services and products recorded across completed sales.
    </p>

    <h3 class="section-title">Revenue Trends, Payment Distribution, & Top-Performing Items</h3>
    <p>
      The <b>Revenue Bar Chart</b> displays daily revenue across a selected date range. By
      visualizing revenue fluctuations over several days, users can identify differences between
      busier and quieter business days and observe general sales patterns over time.
    </p>
    <p>
      The <b>Payment Method Donut Chart</b> illustrates the distribution of transactions across
      available payment methods, such as Cash, QRIS, and Transfer. This visualization provides a
      quick overview of how customers pay for their purchases and helps workshop operators
      understand the proportion of cash and non-cash transactions.
    </p>
    <p>
      <b>Top Operations</b> highlights workshop services based on their recorded quantities and
      generated revenue. This helps operators identify frequently performed services and understand
      which services contribute most to sales. Similarly, <b>Top Spareparts</b> displays the
      products with the highest recorded sales quantities and revenue contributions. These insights
      can help operators recognize popular products and make more informed decisions when managing
      their sparepart catalog and purchasing priorities.
    </p>
    <p>
      At the bottom of the Dashboard, <b>Recent Transactions</b> provides a quick reference to the
      latest recorded sales. Instead of navigating directly to the full transaction history, users
      can use this section to monitor recent activity and access transaction information more
      conveniently. Overall, the Dashboard brings together daily sales indicators, revenue trends,
      payment distribution, and item-level performance into a single overview. The goal is to help
      workshop owners and operators understand their sales activity at a glance and make operational
      decisions based on recorded transaction data.
    </p>
  </div>
</template>
