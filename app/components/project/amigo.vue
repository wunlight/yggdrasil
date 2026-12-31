<script setup lang="ts">
import cashier from "@/assets/images/projects/amigo/cashier.png";
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="flex flex-col">
      <p class="blog-section-title">Project Background</p>
      <h3 class="blog-title">Digitizing Sales Records in a Conventional Motorcycle Repair Shop</h3>
    </div>
    <p>
      The workshop primarily focuses on motorcycle repair services, with spareparts usually sold as
      part of the repair process rather than as standalone retail products. Its existing sales
      workflow relies on manual calculations using a calculator, followed by writing transaction
      details on paper receipts. Physical receipts are only provided when customers request them,
      often using available scrap paper.
    </p>
    <p>
      Although this workflow has been sufficient for daily operations, I saw an opportunity to
      introduce a more structured way of recording sales transactions and reduce reliance on
      paper-based records. The goal was not to replace the existing workflow entirely, but to
      provide a digital alternative that could accommodate the workshop's everyday operations.
    </p>
    <p>
      One important consideration was the nature of the workshop's pricing. Service charges and
      sparepart prices can vary depending on the actual work performed and the condition of the
      items. Additionally, spareparts are primarily used for repair services rather than standalone
      sales, and are sometimes purchased only when needed. These characteristics influenced the
      initial scope of Amigo POS, focusing on service-oriented sales transactions and flexible
      pricing instead of implementing a comprehensive inventory management system.
    </p>
    <p>
      Amigo POS was developed specifically for a single workshop, with a straightforward cashier
      workflow as its primary use case. Beyond exploring how to digitize its sales records, the
      project also provided an opportunity to develop a full-stack application using Go for the
      backend, covering API development, authentication, database design, and frontend integration.
    </p>

    <div class="flex flex-col mt-4.5">
      <p class="blog-section-title">Designing the Interface</p>
      <h3 class="blog-title">Translating Workshop Operations into a Digital Workshop</h3>
    </div>
    <p>
      The main challenge in designing the cashier interface was to accommodate the way transactions
      are handled in a conventional motorcycle repair shop. Unlike a typical retail POS, most
      transactions involve repair services, while spareparts are usually added as supporting items
      during the repair process.
    </p>
    <p>
      To reflect this workflow, I designed the cashier page as a single workspace where the item
      catalog and current transaction are accessible at the same time. The catalog is placed on the
      left, while the transaction cart remains visible in a side panel on the right. This layout
      allows the cashier to browse available services and spareparts while keeping track of the
      current transaction without switching between separate screens.
    </p>
    <img :src="cashier" class="self-center max-w-2xl border-4 border-black rounded-lg" />

    <h3 class="blog-title mt-4.5">Supporting Flexible Transaction Pricing</h3>
    <p>
      One characteristic of the workshop's sales process is that prices are not always fixed. The
      final service charge may depend on the actual work performed, while sparepart prices can vary
      depending on the item and transaction context. To accommodate this, I added the ability to
      override an item's default price directly within the transaction cart. The cashier can adjust
      the price for the current transaction without changing the default price stored in the
      catalog. This keeps the catalog useful as a reference for commonly used prices while allowing
      each transaction to reflect the actual amount agreed upon with the customer.
    </p>

    <div class="flex flex-col mt-4.5">
      <p class="blog-section-title">Backend Architecture</p>
      <h3 class="blog-title">Organizing the Code Around Domains</h3>
    </div>
    <p>
      As the application grew, I wanted to keep related business logic grouped together instead of
      organizing the entire codebase solely by technical responsibility. I used a domain-oriented
      module structure. For example, the <span class="code-wrap">catalog</span> module groups the
      <span class="code-wrap">operations</span> and
      <span class="code-wrap">spareparts</span> domains because both represent items that can be
      selected during a transaction.
    </p>

    <ul class="list-disc">
      <p>Each domain follows a similar internal structure, consisting of three main components:</p>
      <li class="ml-6">
        <span class="font-semibold">Handler</span>: Receives HTTP requests, handles request parsing
        and response formatting, and delegates operations to the service layer.
      </li>
      <li class="ml-6">
        <span class="font-semibold">Service</span>: Contains the application's business logic and
        coordinates the operations required to fulfill a request.
      </li>
      <li class="ml-6">
        <span class="font-semibold">Repository</span>: Handles database interactions and provides
        the data required by the service layer.
      </li>
    </ul>
    <!-- [Image: Backend project folder structure showing catalog, operations, and spareparts modules] -->

    <p>
      The <span class="code-wrap">catalog</span> module also contains a module.go file that acts as
      an orchestrator for its child domains. It initializes and groups the operations and spareparts
      components, exposing them through a single module entry point. At the application level, the
      <span class="code-wrap">app</span> package is responsible for assembling the main modules.
      This keeps the application setup separate from the implementation details of each domain.
    </p>
    <!-- [Image: Module initialization flow from app to catalog module and its child domains] -->

    <h3 class="blog-title mt-4.5">Separating Authentication from Business Domains</h3>
    <p>
      Although Amigo POS is designed for a single cashier, I implemented an authentication flow as
      part of my backend exploration. The authentication mechanism uses JWT stored in an
      <span class="code-wrap">HttpOnly</span> cookie. Protected endpoints are handled through
      authentication middleware, while an <span class="code-wrap">/auth/me</span>
      endpoint allows the frontend to retrieve the current authentication state. Logout invalidates
      the client session by clearing the authentication cookie. Authentication was not introduced to
      address a multi-user or role-management requirement. Instead, it was an opportunity to learn
      how to implement authentication, middleware, and session-related API flows in a Go backend.
    </p>

    <h3 class="blog-title mt-4.5">Connecting the Backend to the Frontend</h3>
    <p>
      The backend exposes HTTP APIs consumed by the Vue frontend. This separation allows the
      frontend to focus on presenting the cashier workflow while the backend handles application
      logic, authentication, and persistent data. Building this integration also gave me practical
      experience with the complete request lifecycle: receiving an HTTP request, passing it through
      the relevant handler and service, accessing data through a repository, and returning a
      response to the frontend.
    </p>
    <p>
      Through Amigo POS, I became more familiar with structuring a Go application around business
      domains and separating HTTP handling, business logic, and data access. The project served as a
      practical starting point for understanding how these pieces fit together in a full-stack
      application.
    </p>

    <div class="flex flex-col mt-4.5">
      <p class="blog-section-title">Transaction Integrity</p>
      <h3 class="blog-title">Handling Flexible Pricing</h3>
    </div>
    <p>
      One characteristic of the workshop's transactions is that item prices are not always fixed.
      Service charges can vary depending on the actual work performed, while sparepart prices may
      also differ depending on the transaction.
    </p>
    <p>
      To accommodate this, Amigo POS allows the cashier to override an item's default price when
      adding it to a transaction. The adjusted price is only applied to the current transaction and
      does not modify the original catalog price.
    </p>
    <p>
      From the backend perspective, this means a transaction needs to preserve the actual price
      agreed upon at checkout rather than relying on the catalog's default price as the final
      amount.
    </p>
    <!-- [Image: Example of a transaction containing an item with an overridden price] -->

    <h3 class="blog-title mt-4.5">Preventing Duplicate Transactions</h3>
    <p>
      Another consideration during checkout was handling repeated requests. A checkout request might
      be submitted more than once, for example, if the frontend retries after a failed or
      interrupted request.
    </p>
    <p>
      To reduce the risk of creating duplicate sales, I implemented an idempotency mechanism using a
      UUID generated by the frontend. Each checkout attempt includes this identifier, which the
      backend uses to recognize repeated submissions of the same transaction.
    </p>
    <p>
      This allows the backend to distinguish a repeated request from a new transaction, helping
      prevent duplicate sales when the same checkout request is retried.
    </p>
    <!-- [Image: Checkout request flow illustrating the idempotency key] -->

    <h3 class="blog-title mt-4.5">Persisting Transaction Data</h3>
    <p>
      Once checkout is submitted, the backend is responsible for persisting the sale and its
      associated items. A transaction can contain multiple services and spareparts, so the recorded
      data needs to represent the items and prices that belong to that particular sale.
    </p>
    <p>
      The payment method is also recorded as part of the transaction, with Cash and Transfer
      supported by the application. The system stores the selected method without directly
      processing or verifying the payment.
    </p>
    <!-- [Image: Database relationship between sales, sale operation items, and sale sparepart items] -->
    <p>
      These considerations shaped how I approached transaction handling in Amigo POS. Rather than
      treating checkout as a simple data submission, I wanted to account for flexible pricing,
      repeated requests, and the relationship between a sale and its associated items.
    </p>

    <div class="flex flex-col mt-4.5">
      <p class="blog-section-title">Reflection</p>
      <p class="blog-title">What I Learned and What Remains Unvalidated</p>
    </div>
    <p>
      Beyond implementing basic CRUD operations, I worked on several backend concerns, including
      authentication, database design, and transaction consistency. One of the more interesting
      challenges was handling checkout reliability through idempotency keys, ensuring that repeated
      requests would not result in duplicate sales records. I also implemented transaction history
      with a void flow, allowing recorded transactions to be reviewed and invalidated without simply
      removing their records.
    </p>
    <p>
      However, completing the implementation does not necessarily mean every part of the product is
      fully addressed. The current Dashboard and reporting capabilities are still relatively basic.
      While they provide an overview of sales activity, they have not yet been designed around
      clearly validated reporting needs from the workshop. There is still room to improve how
      transaction data is presented and how effectively it can help operators understand their
      business performance.
    </p>
    <p>
      Another limitation is that most product and interface decisions were initially based on
      assumptions about the workshop's workflow rather than continuous feedback from actual usage.
      Since the application has not yet been adopted in daily operations, its impact on transaction
      recording and operational efficiency remains unmeasured.
    </p>
    <p>
      Moving forward, I see the next step as improving the reporting capabilities based on actual
      business requirements and validating the existing cashier workflow through real-world usage.
      This would allow Amigo POS to evolve beyond a technical exploration into a more practical
      solution for everyday workshop operations.
    </p>
  </div>
</template>
