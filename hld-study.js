'use strict';

const hldStudyTopic = {id:'topics', nav:'HLD', title:'HLD', tone:'mint'};

// Append new lessons after existing IDs so bookmarks and reading progress remain stable.
const hldLessonGroups = [
  ["Framing the interview and sizing the system", [
    {
      id: 1, title: "Requirements, actors and scope", caseTitle: "URL Shortener",
      idea: "Identify who triggers the request, what they must receive, and which promises would make an answer incorrect. Pick one write and one read to trace before adding supporting services.",
      example: "A creator submits a destination and receives a short code. A visitor later opens the code and must reach the intended destination. Ask whether creators can edit links and whether deleted links must stop resolving immediately.",
      tradeoff: "Click analytics can arrive later; redirect lookup is on the visitor’s critical path. If editing is allowed, cached mappings need an expiry or invalidation rule.",
      followUp: ["What changes if every link is immutable?", "Cache entries can live much longer. Deletion and abuse takedowns still need an explicit removal path."],
    },
    {
      id: 2, title: "SLIs, SLOs and latency percentiles", caseTitle: "Metrics & Dashboards",
      idea: "An indicator is a measurement; an objective is its target over a window. Define where timing starts, which requests count, and what makes a request good.",
      example: "For 1,000,000 eligible reads a month, a 99.9% success objective leaves a budget of 1,000 failures. Separately, a p99 latency target of 200 ms addresses the slow tail that an average hides.",
      tradeoff: "Measure user-visible outcomes at the edge. A fast internal handler does not prove a fast experience if requests spent seconds queued upstream.",
      followUp: ["Can latency improve while the product gets worse?", "Yes. Rejecting slow requests can improve the latency of successes. Track errors and latency together."],
    },
    {
      id: 3, title: "QPS, concurrency and peak load", caseTitle: "Flash-Sale Traffic Handling",
      idea: "Estimate requests per second from actions per user. Use a separate peak assumption and estimate concurrent work from arrival rate times average time in the system under stable load.",
      example: "8.64 million checkout requests a day average 100 per second. A 20× peak means 2,000 per second. At a mean of 0.25 seconds, roughly 500 requests are in flight at that rate.",
      tradeoff: "Size the bottleneck, not just the web tier. If the inventory store safely handles 800 writes per second, autoscaling the frontend alone cannot admit 2,000 purchases per second.",
      followUp: ["What if every failed checkout retries immediately?", "Demand rises precisely when capacity falls short. Bound admissions and retry attempts before estimating the next tier."],
    },
    {
      id: 4, title: "Storage, bandwidth and cost estimates", caseTitle: "Video Streaming",
      idea: "Calculate bytes per object, objects per day, retention and copies separately. For delivery, estimate simultaneous viewers times bitrate. State whether units are decimal or binary.",
      example: "At 10,000 uploads a day averaging 50 MB, originals grow by 500 GB/day or 15 TB over 30 days in decimal units. Three full copies require 45 TB before renditions and metadata.",
      tradeoff: "A small catalog can still have enormous egress. Ten thousand simultaneous viewers at 4 Mb/s need around 40 Gb/s of delivery bandwidth before overhead.",
      followUp: ["Would extra database replicas solve this bandwidth problem?", "Media bytes should be served from object storage and edge caches; metadata replicas address a different bottleneck."],
    },
    {
      id: 5, title: "API design, pagination and idempotency keys", caseTitle: "E-Commerce Cart & Checkout",
      idea: "Define the request, success response, failure response and retry semantics. A resource identifier names a thing; an idempotency key identifies one intended operation.",
      example: "A shopper sends checkout key K for a 900-cent cart. Store its parameters and order result. A repeated K with the same terms returns the original order. Reject a replay with different terms.",
      tradeoff: "For order history, paginate by a stable cursor such as creation time plus order ID. Offset pagination can skip or repeat rows when new orders arrive.",
      followUp: ["Does a unique key alone prevent a second charge?", "Only if order creation, the stored result and the payment provider’s operation identity are coordinated across failures."],
    },
    {
      id: 6, title: "From a simple architecture to a bottleneck", caseTitle: "URL Shortener",
      idea: "Draw the smallest end-to-end path that satisfies the contract. Then change one assumption and identify the first resource that runs out.",
      example: "Start with a redirect service and a durable mapping table keyed by code. Trace one create, then one lookup. Add a read cache when repeated lookups dominate storage work.",
      tradeoff: "A cache helps repeated reads; it cannot enforce unique code creation. Keep a conditional insert at the authoritative mapping store.",
      followUp: ["How would you defend adding a new component?", "Name the workload, metric or failure it addresses, then describe the new invalidation, ownership or recovery work it introduces."],
    },
  ]],
  ["Networking and request routing", [
    {
      id: 7, title: "DNS, HTTP and the request lifecycle", caseTitle: "Content Delivery Network",
      idea: "DNS helps the client find a service address. A connection carries HTTP requests; TLS protects the connection. Routing, connection establishment and application processing each consume latency.",
      example: "A browser resolves a media hostname, connects to an edge location and asks for a segment. On a cache hit, the edge can reply without contacting the origin.",
      tradeoff: "Connection reuse avoids repeated handshakes. DNS caching speeds lookup but can delay traffic movement after a regional address changes.",
      followUp: ["Does changing DNS instantly remove a failed region?", "No. Cached answers and existing connections can persist. Combine routing changes with endpoint health checks and client recovery."],
    },
    {
      id: 8, title: "Load balancing and horizontal scaling", caseTitle: "Rate-Limited API Gateway",
      idea: "Vertical scaling gives one machine more resources. Horizontal scaling adds instances and a load balancer to distribute work. Define what makes an instance ready to receive traffic.",
      example: "If one instance sustains 250 requests/s at target latency, 1,000 requests/s requires at least four at that measured rate. Allow spare capacity for bursts, deployments and losing an instance.",
      tradeoff: "Round robin works best when requests cost similar amounts. Long-lived connections or expensive requests may justify a load-sensitive selection policy.",
      followUp: ["Why can CPU look healthy during an outage?", "Instances may be waiting on exhausted database connections. Measure queue time, saturation and downstream latency as well as CPU."],
    },
    {
      id: 9, title: "Stateless services, sessions and gateways", caseTitle: "Global Session Management",
      idea: "A stateless request handler can serve a request on any healthy instance. Durable user or session state still exists; the question is who owns it and how it is accessed.",
      example: "A user signs in through instance A and the next request lands on B. B needs a trusted way to resolve the session and check whether the user can still access the resource.",
      tradeoff: "Sticky routing reduces some lookups but ties a session to one instance. Centralized session lookup simplifies revocation but adds a dependency to the request path.",
      followUp: ["What happens if the session store is unavailable?", "Choose a documented behavior based on the operation’s sensitivity. Protect private actions and track the impact of refusing otherwise valid requests."],
    },
    {
      id: 10, title: "RPC, streaming, polling and WebSockets", caseTitle: "Real-Time Chat",
      idea: "Match the connection to the interaction. Request/response suits a single lookup. Polling asks repeatedly. Server-sent events stream server updates; WebSockets permit messages in both directions.",
      example: "A chat gateway keeps a connection for live messages. A reconnecting client supplies the last seen sequence and fetches missed history before resuming live updates.",
      tradeoff: "A live socket is a delivery channel, not a durable mailbox. Track message identity and resume position separately from connection identity.",
      followUp: ["What changes if a user opens a phone and a laptop?", "Model multiple sessions per user. Deduplicate displayed messages by their stable IDs across reconnects."],
    },
    {
      id: 11, title: "CDNs, edge caching and origin protection", caseTitle: "Global CDN & Invalidation",
      idea: "A CDN keeps copies close to readers. An origin shield consolidates misses from many edge locations. Decide what identifies a cached representation and who may share it.",
      example: "Publish image-v2 under a new name and switch the page reference. Edges can safely retain image-v1 for existing readers while fetching v2 on demand.",
      tradeoff: "Immutable URLs simplify updates. Removing private or revoked content needs access controls and a purge policy even if an edge still has the bytes.",
      followUp: ["Why would origin traffic spike after a purge?", "Many edges miss at once. Coalesce fetches, limit origin concurrency and prewarm selected hot content where justified."],
    },
    {
      id: 12, title: "Service boundaries, discovery and synchronous fan-out", caseTitle: "Food Delivery",
      idea: "Start with responsibilities and ownership. A modular application can keep order and catalog code separate without independent deployments. Split a service when scaling, ownership or failure isolation justifies the network boundary.",
      example: "Order placement needs inventory and payment decisions. Courier dispatch can follow the accepted order asynchronously. Service discovery maps a stable service name to healthy instances as they move or scale.",
      tradeoff: "Every synchronous dependency adds latency and another failure mode. Parallel calls reduce total wait only if results are independent and the caller can meet its deadline.",
      followUp: ["What happens when courier matching is slow?", "Persist the accepted order and display a pending assignment. Do not keep an order transaction open while waiting for a driver."],
    },
  ]],
  ["Data modeling and storage", [
    {
      id: 13, title: "Access patterns, SQL and NoSQL", caseTitle: "E-Commerce Cart & Checkout",
      idea: "Write the queries before choosing a store. Relational tables help with joins, constraints and transactions. Key-value, document and wide-column models suit different primary access paths.",
      example: "Checkout needs one order, its line items and an authoritative stock decision. A user’s shopping history needs orders ordered by user and time. These can share a database while using different indexes.",
      tradeoff: "A document containing an order snapshot makes historical reads easy. Copying a live product description into every order is useful only if its historical meaning is intentional.",
      followUp: ["When would you introduce a second database?", "When a measured access pattern or isolation requirement warrants the cost of keeping two representations consistent."],
    },
    {
      id: 14, title: "Indexes, query plans and read amplification", caseTitle: "Library Management System",
      idea: "An index gives the database another route to matching rows. It can reduce scanned records while adding storage and write work. Composite index order should match filters and sorting.",
      example: "To list a patron’s recent loans, index patron ID followed by checkout time and a stable tie-breaker. Fetch the next page after the last returned tuple.",
      tradeoff: "Indexing checkout time alone may require scanning many other patrons. Check the plan and rows examined using realistic distributions before adding indexes.",
      followUp: ["Why not index every column?", "Maintaining each index slows writes and consumes memory and storage. Keep indexes that support actual queries."],
    },
    {
      id: 15, title: "Blob storage, metadata and multipart uploads", caseTitle: "File Upload / Storage",
      idea: "Separate large content bytes from small searchable metadata. A multipart upload lets a client retry one failed part instead of restarting the entire object.",
      example: "Create an upload session, authorize bounded access to its parts, upload them, and finalize a manifest. Mark the file visible only when its expected parts and integrity checks agree.",
      tradeoff: "A crashed client can leave uploaded parts with no visible file. Expire abandoned sessions and reclaim those parts after a safe interval.",
      followUp: ["What if finalization is called twice?", "Use a stable upload ID and persist the resulting object version so a retry retrieves the original outcome."],
    },
    {
      id: 16, title: "Cache-aside, TTLs and invalidation", caseTitle: "Distributed Cache",
      idea: "A cache holds reusable copies. With cache-aside the application reads the cache, retrieves missing data from the store, and fills the cache. A TTL limits how long a copy is retained.",
      example: "A redirect hotspot serves 10,000 reads/s. At a 95% hit rate about 500 reads/s reach storage in steady state, ignoring refreshes. A cold restart can send nearly all traffic there.",
      tradeoff: "TTL trades freshness for origin load. After a write, decide how to invalidate or version the cached value and how to handle concurrent stale fills.",
      followUp: ["What if thousands of callers miss the same key?", "Let one caller refresh while others wait or serve an allowed stale value. Bound the number of refreshes reaching storage."],
    },
    {
      id: 17, title: "Replication, lag and read-your-writes", caseTitle: "Globally Distributed Database",
      idea: "Replication stores copies on multiple nodes. With asynchronous replication a primary can acknowledge a write before a follower receives it. Extra copies can serve reads or help recover from failure.",
      example: "After editing a profile in region A, a user immediately reads in B and sees the old name. Route the user to the primary temporarily or require a replica to reach the write’s version.",
      tradeoff: "Synchronous acknowledgment adds delay and can reduce write availability during faults. Choose the acknowledgment rule from the durability and freshness promise.",
      followUp: ["Do three replicas replace backups?", "No. Replicas can all apply the same accidental deletion. Backups preserve a recoverable earlier state."],
    },
    {
      id: 18, title: "Sharding, partition keys and rebalancing", caseTitle: "Sharded Counters",
      idea: "Sharding divides data among owners. Hash partitioning tends to distribute many distinct keys; range partitioning makes neighboring-key scans efficient. A useful key balances load and fits queries.",
      example: "Split a popular counter into 32 write buckets. Each increment touches one bucket, while an exact total reads and sums all 32. Periodic rollups reduce the read cost at the price of freshness.",
      tradeoff: "Consistent hashing or virtual partitions can limit movement when nodes change. A single viral key still needs special handling because hashing it repeatedly selects the same shard.",
      followUp: ["How do you move a shard safely?", "Copy a snapshot, catch up later changes, verify it, then change ownership using a versioned routing map and fence the old writer."],
    },
    {
      id: 19, title: "Transactions, isolation and conditional writes", caseTitle: "Ticket Booking",
      idea: "A transaction groups changes into one outcome. Isolation controls how concurrent operations may interact. State the invariant before choosing locks, uniqueness constraints or serializable execution.",
      example: "Two buyers request seat B5. A conditional update from available to held lets one claim it. For a pair of seats, check and claim the entire pair in the same transaction or roll back.",
      tradeoff: "Reading availability and later writing it in separate requests leaves a race. At stronger isolation some transactions may abort and require safe whole-transaction retries.",
      followUp: ["Would a cached availability count prevent overselling?", "No. It helps browsing. The authoritative claim at the write boundary decides whether a purchase succeeds."],
    },
    {
      id: 20, title: "Storage engines, B-trees and LSM trees", caseTitle: "In-Memory Key-Value Store",
      idea: "The storage engine determines the work behind a read or write. A B-tree maintains ordered pages; an LSM design buffers writes and flushes sorted runs that are merged in the background.",
      example: "For a write-heavy event index, sequential flushes can make ingestion efficient. Reads may consult several runs; filters can rule out many absent keys. For ordered point and range lookups, a B-tree is a useful baseline.",
      tradeoff: "Compaction consumes disk bandwidth and writes data again. Benchmark steady state with deletes, realistic key sizes and compaction running, not just an empty-store ingest test.",
      followUp: ["Why keep a write-ahead log with an in-memory write buffer?", "The log provides a recovery path for acknowledged changes that have not reached a durable sorted run. The acknowledgment policy must say when data is actually durable."],
    },
  ]],
  ["Distributed correctness", [
    {
      id: 21, title: "Consistency models, CAP and partitions", caseTitle: "Globally Distributed Database",
      idea: "Decide what a read may observe after a write. Strong guarantees can require coordination. During a network partition, maintaining linearizable access may require refusing some otherwise valid requests.",
      example: "Let an isolated region serve a slightly stale catalog, but route a last-seat purchase to the authorized inventory owner or refuse it when that owner cannot be reached.",
      tradeoff: "CAP concerns behavior during communication failure. It does not choose the right consistency level for every operation in a product.",
      followUp: ["Can one application make different choices?", "Yes. A product description and a final inventory claim can have different correctness requirements and routes."],
    },
    {
      id: 22, title: "Quorums, consensus and leader election", caseTitle: "Leader Election & Consensus",
      idea: "Consensus allows a group to agree on a sequence of decisions despite some nodes failing. In a majority-based three-voter group, two votes form a quorum.",
      example: "When a leader loses contact with two voters, the other two may elect a new leader. Safe protocols track terms and committed log entries so an old leader cannot invent committed history.",
      tradeoff: "Majorities overlap, but overlap alone is not a complete protocol. Use an established consensus system and understand its write availability and latency costs.",
      followUp: ["What if two of three voters are unavailable?", "The remaining voter cannot form a majority. Preserve committed state and stop accepting writes requiring consensus."],
    },
    {
      id: 23, title: "Leases, distributed locks and fencing", caseTitle: "Distributed Lock Manager",
      idea: "A lease gives a holder temporary permission to work. Expiry cannot force an old process to stop running. A fencing token gives the protected resource an ordering it can enforce.",
      example: "Worker A gets token 7 and pauses. After expiry B gets token 8 and writes. When A resumes, storage rejects token 7 because it has already accepted a newer owner.",
      tradeoff: "A lock service helps only when the actual resource honors the ownership rule. Use an atomic comparison at the write destination.",
      followUp: ["Is a lease long enough to guarantee exclusive external effects?", "No. Pauses can exceed the lease. Use enforceable tokens or a destination operation that safely deduplicates effects."],
    },
    {
      id: 24, title: "Unique IDs, clocks and ordering", caseTitle: "Distributed Unique ID Generator",
      idea: "Uniqueness, chronological sorting and a gap-free sequence are separate requirements. Clarify which ones callers actually rely on.",
      example: "A timestamp, worker ID and per-tick sequence can produce sortable IDs if worker assignment is unique and sequence capacity is enforced. Decide how a worker handles a clock that moves backward.",
      tradeoff: "A central sequence is easier to reason about but may constrain throughput or availability. Locally generated IDs reduce coordination but do not establish universal causal order.",
      followUp: ["Can chat use wall-clock timestamps as its only order?", "Two hosts can disagree about time. Assign a per-conversation sequence at the owner when the product requires an unambiguous stream."],
    },
    {
      id: 25, title: "Distributed transactions, sagas and outbox", caseTitle: "Distributed Transactions",
      idea: "Across independent stores, define what the user sees while a workflow is pending. A saga coordinates local commits and compensating actions. An outbox records an event alongside its local state change.",
      example: "Reserve stock, authorize payment, then confirm the order. If payment is declined, release the reservation. Store the order change and its outbound event in one database transaction.",
      tradeoff: "A relay may publish an outbox event twice. Consumers need a stable event ID and an idempotent effect. Compensation itself can fail and require reconciliation.",
      followUp: ["What if payment succeeds but its response disappears?", "Keep the order pending. Query the payment operation by its original key before charging again or releasing inventory."],
    },
    {
      id: 26, title: "Multi-region placement and failover", caseTitle: "Global Session Management",
      idea: "Active-passive keeps a standby ready; active-active serves traffic from multiple regions. Decide where each entity accepts writes, where users read, and what happens during isolation.",
      example: "Give each account a home region for session changes. Regional reads may be fast, but logout must meet a defined revocation delay. Sensitive requests can require a fresher decision.",
      tradeoff: "Failing over without fencing the former owner can create two writers. Moving traffic, transferring ownership and restoring data are separate actions.",
      followUp: ["How do you test the regional plan?", "Exercise isolation and return of the old region, verify ownership and data lag, and measure recovery as seen by users."],
    },
  ]],
  ["Queues, streams and background processing", [
    {
      id: 27, title: "Queues, worker pools and backpressure", caseTitle: "Job Queue / Task Processing",
      idea: "A queue separates acceptance from completion. Workers pull work at the rate they can finish it. Backpressure means slowing or refusing incoming work when consumers cannot keep up.",
      example: "If producers enqueue 1,200 jobs/s and workers finish 1,000/s, backlog grows by 12,000 jobs per minute. When arrivals slow to 800/s, spare capacity of 200/s drains that backlog in one minute.",
      tradeoff: "Queueing absorbs a burst but cannot fix sustained overload. Monitor the age of the oldest job and set a maximum acceptable delay.",
      followUp: ["Would adding more workers always help?", "Only until a shared dependency saturates. Protect the database or downstream provider with bounded concurrency."],
    },
    {
      id: 28, title: "Pub/sub, consumer groups and durable logs", caseTitle: "Pub/Sub System",
      idea: "A work queue distributes tasks among competing workers. A retained log lets independent consumer groups read the same events and track their own progress.",
      example: "Append OrderPaid once. Inventory and analytics each advance their own offset. If analytics stops for ten minutes, inventory can continue, and analytics can replay while the events are retained.",
      tradeoff: "Ordering typically applies within one partition. Choosing order ID as the key preserves per-order locality but does not order all orders globally.",
      followUp: ["What if a consumer returns after retention expires?", "Detect the missing range, rebuild from an authoritative snapshot, and resume from a known offset."],
    },
    {
      id: 29, title: "Delivery guarantees, deduplication and dead letters", caseTitle: "Notification System",
      idea: "At-most-once delivery can lose work. At-least-once delivery can repeat it. Define the guarantee at the user-visible effect, including any external provider.",
      example: "A worker sends notification N7, then crashes before acknowledging the job. The broker redelivers N7. Reuse a stable provider key or reconcile the earlier attempt before sending again.",
      tradeoff: "Persistently invalid events should be quarantined after bounded attempts. A dead-letter queue needs monitoring, a reason for failure, and a controlled replay procedure.",
      followUp: ["Does exactly-once stream processing imply one email?", "No. An external email provider is outside the stream transaction unless its effect participates in an appropriate deduplication protocol."],
    },
    {
      id: 30, title: "Scheduling, delayed jobs and recurring work", caseTitle: "Distributed Job Scheduler",
      idea: "A scheduler decides when work becomes eligible. A queue handles execution. Identify a scheduled occurrence independently from attempts to run it.",
      example: "For a daily report, use customer plus scheduled instant as the occurrence ID. Two schedulers recovering after failover may discover the same due report; the durable claim allows one logical occurrence.",
      tradeoff: "Define time zones, daylight-saving behavior and missed schedules. A worker crash after an external effect still needs reconciliation even with a unique occurrence ID.",
      followUp: ["After a one-hour outage, should every missed task run?", "Decide per task: replay billing occurrences, but coalesce obsolete dashboard refreshes. Bound catch-up load."],
    },
    {
      id: 31, title: "Batch, streams, CDC and replay", caseTitle: "Petabyte Data Pipeline",
      idea: "Batch processes bounded input. Streaming processes continuing events. Change data capture reads committed changes to keep another representation up to date.",
      example: "Build a daily revenue report from immutable orders and show a provisional live total from events. Store offsets or checkpoints with output progress so processing can resume after a crash.",
      tradeoff: "Events can arrive late or out of order. Use event time, a lateness policy and correction records. Reconcile provisional results against a trusted batch total.",
      followUp: ["How do you backfill a changed transformation?", "Write the rebuilt dataset to a separate version, compare totals and sample records, then switch readers atomically."],
    },
  ]],
  ["Common product architecture patterns", [
    {
      id: 32, title: "Feeds, fan-out and celebrity accounts", caseTitle: "Social Media Feed",
      idea: "Fan-out on write pushes references to follower inboxes when a post is created. Fan-out on read retrieves candidates when a reader opens the feed.",
      example: "A normal account with 200 followers is inexpensive to fan out. A celebrity with 20 million followers creates a huge burst. Merge celebrity posts at read time with prebuilt inbox entries.",
      tradeoff: "Pushing favors fast reads but amplifies writes. Pulling saves write work but increases read latency and complicates ranking and cursor stability.",
      followUp: ["How do private or deleted posts disappear?", "Apply current visibility at read time and clean stale inbox references asynchronously. A copied candidate is not permission to display it."],
    },
    {
      id: 33, title: "Messaging, presence and collaboration", caseTitle: "Collaborative Whiteboarding",
      idea: "Separate durable edits from ephemeral signals. Users need strokes after reconnecting; a cursor position from ten minutes ago has little value.",
      example: "Sequence edits per board or use a defined merge model. Persist operations and periodically snapshot. A reconnecting client loads a snapshot and applies later operations, deduplicated by ID.",
      tradeoff: "Keep cursor updates cheap and disposable. Concurrent edits to shared objects require explicit conflict rules such as a server order, operational transformation or a suitable CRDT.",
      followUp: ["Would last-write-wins for the entire board work?", "It could discard one user’s independent stroke. Merge at the granularity promised by the product."],
    },
    {
      id: 34, title: "Search indexing, autocomplete and crawling", caseTitle: "Search Indexing Pipeline",
      idea: "A search index reorganizes documents for a query. An inverted index maps terms to matching documents; an autocomplete index serves prefixes. Both lag the authoritative content.",
      example: "A crawler fetches a changed page, normalizes text, writes a new index segment, then publishes a searchable version. An update is durable before it necessarily appears in search.",
      tradeoff: "Track freshness and delete propagation. A fast search result can still be wrong if it returns an item the user may no longer view.",
      followUp: ["How do you prevent rebuilding an index from interrupting search?", "Build a new index beside the active version, validate it, switch an alias, and keep rollback possible."],
    },
    {
      id: 35, title: "Geospatial queries and moving objects", caseTitle: "Ride-Sharing",
      idea: "A location index groups nearby positions into cells so a query can start with a small candidate set. Exact distance and eligibility checks refine the results.",
      example: "For a pickup near a cell boundary, search its cell and neighbors, discard stale driver positions, then rank by distance or travel time. Final driver assignment is a separate atomic claim.",
      tradeoff: "Smaller cells narrow scans but increase boundary work and location update churn. A dense downtown cell may need subdivision.",
      followUp: ["Why can the nearest displayed driver still be unavailable?", "Their state may have changed since indexing. The assignment owner must verify current availability."],
    },
    {
      id: 36, title: "Ranking, recommendations and online inference", caseTitle: "Recommendation Engine",
      idea: "Separate candidate retrieval from ranking. Retrieve a manageable subset quickly, then apply richer features within the response deadline.",
      example: "Imagine a catalog of one million videos. Retrieve 500 candidates from interests and popularity, rank them, filter unavailable items, and return 20. Log exposures as well as clicks for evaluation.",
      tradeoff: "A slow feature service can consume the whole latency budget. Define a simpler fallback ranking, feature freshness requirements, and a plan for new users.",
      followUp: ["Why can a model improve offline metrics but hurt the product?", "Training and serving features may differ, exposure is biased, or extra latency can drive abandonment. Compare online outcomes with guardrails."],
    },
    {
      id: 37, title: "Counters, leaderboards and analytics", caseTitle: "Leaderboard",
      idea: "Choose whether the user needs an exact current value, an ordered ranking, or a recent approximation. Each has a different write and query cost.",
      example: "Keep authoritative match results with a stable match ID. Update a ranking view asynchronously. Replacing a corrected score must remove the earlier contribution before adding the new one.",
      tradeoff: "Sharded increments reduce write contention but make exact reads more expensive. Approximate summaries are suitable only when the product tolerates error.",
      followUp: ["How can an analytics view recover from duplicate or missing events?", "Deduplicate by event identity and periodically rebuild or compare the view against the source of truth."],
    },
    {
      id: 38, title: "Reservations, inventory and flash sales", caseTitle: "Flash-Sale Traffic Handling",
      idea: "Browsing needs high read capacity. The sale itself needs a strict inventory invariant. Admission control limits how many buyers reach the constrained purchase path.",
      example: "For 100 units and 10,000 interested buyers, a waiting room meters traffic. Each admitted checkout conditionally reserves stock with an expiry and an operation ID.",
      tradeoff: "A waiting-room ticket is permission to attempt checkout, not a purchase guarantee. Coordinate late payment and reservation expiry before reselling the same unit.",
      followUp: ["If stock reaches zero, can you instantly reject everyone?", "Reject new reservations, but allow already-confirmed purchases and retries to retrieve their original results."],
    },
    {
      id: 39, title: "Media processing and adaptive playback", caseTitle: "Video Streaming",
      idea: "Process uploaded media once into multiple encodings. A playback manifest tells the client what segments and bitrates are available.",
      example: "A creator uploads a video. Workers transcode segments, validate the renditions and publish the manifest. A viewer on a slow link selects a lower bitrate and fetches segments from the CDN.",
      tradeoff: "Transcoding increases storage and processing cost but makes playback resilient to bandwidth changes. Never publish a manifest pointing to missing segments.",
      followUp: ["What if the encoding worker crashes halfway through?", "Use versioned intermediate output and idempotent jobs; publish only a validated set and clean abandoned artifacts later."],
    },
    {
      id: 40, title: "Retrieval, LLM serving and evaluation", caseTitle: "LLM Support Bot",
      idea: "For a grounded support answer, retrieve authorized material, assemble a bounded prompt, generate a response and record which evidence supported it. Separate conversational history from authoritative product facts.",
      example: "For a returns question, retrieve the current policy version for the right tenant. Stream the answer once generation starts. If the retrieval step finds no relevant policy, ask for clarification or hand off instead of guessing.",
      tradeoff: "Measure retrieval quality, answer quality, time to first token, total latency and cost per resolved request. Batch inference can raise throughput while increasing wait for the first token.",
      followUp: ["Can two customers share a cached answer?", "Only if the data permissions, relevant inputs and policy versions allow the same answer. Otherwise scope the cache to the applicable context."],
    },
  ]],
  ["Reliability and operating the system", [
    {
      id: 41, title: "Timeouts, retries, backoff and circuit breakers", caseTitle: "Payment Gateway",
      idea: "A deadline bounds how long the caller can wait. A retry may fix a transient problem but consumes more capacity. A circuit breaker temporarily avoids a failing dependency and probes for recovery.",
      example: "A checkout has 800 ms remaining. Allocate a smaller budget to payment and reserve time to return a pending result. A payment timeout is an unknown outcome; retry under the same operation identity.",
      tradeoff: "Use bounded attempts, exponential backoff and jitter. Retrying at several layers multiplies traffic, so choose one owner and a retry budget.",
      followUp: ["Would a circuit breaker tell you whether payment succeeded?", "No. It protects the caller and dependency from further load. Resolve the existing payment separately."],
    },
    {
      id: 42, title: "Rate limiting, quotas and load shedding", caseTitle: "Multi-Region Rate Limiter",
      idea: "A rate limit controls how quickly a client may spend capacity. A quota caps usage over an interval. Load shedding protects a saturated service by deliberately refusing lower-priority work.",
      example: "Give a tenant a bucket of 100 tokens refilling at 10/s. It can burst 100 immediately, then sustain 10/s. Regional budgets avoid a cross-region round trip per request.",
      tradeoff: "Independent full buckets in three regions can allow triple the intended burst. Allocate and rebalance budgets or coordinate when the limit must be exact.",
      followUp: ["During overload what would you shed first?", "Protect accepted transactions and essential reads; defer expensive optional work such as fresh recommendations."],
    },
    {
      id: 43, title: "Availability zones, backups and disaster recovery", caseTitle: "Distributed File Storage",
      idea: "Availability handles component loss while serving. Recovery restores data and service after larger failures. RPO bounds acceptable data loss; RTO bounds time to restore service.",
      example: "A daily backup alone may lose nearly a day of writes. If the business requires a five-minute recovery point, retain frequent log segments as well as base snapshots and test restoration to a chosen instant.",
      tradeoff: "Redundancy across zones helps with hardware faults. It does not undo a bad deletion replicated to every copy. Restore drills must verify correctness, dependencies and actual duration.",
      followUp: ["Would an hourly backup meet a one-hour RTO?", "Backup frequency concerns the recovery point. Restoration speed, data volume and available infrastructure determine recovery time."],
    },
    {
      id: 44, title: "Metrics, logs, tracing and alerting", caseTitle: "Distributed Tracing",
      idea: "Metrics show trends, logs describe events, and a trace links timed spans for one request. Start from a user-visible symptom and follow it to the resource causing delay.",
      example: "Checkout p99 rises while CPU stays flat. A trace shows a 300 ms connection-pool wait before a 20 ms database query. Investigate pool saturation and connection hold time before optimizing SQL.",
      tradeoff: "Trace sampling can hide rare failures; unbounded metric labels can overwhelm monitoring. Put request IDs in traces or logs rather than creating one time series per request.",
      followUp: ["Which alert should wake an engineer?", "Prefer sustained user-impact or fast error-budget burn. Use resource saturation as supporting diagnosis and leading indicators where actionable."],
    },
    {
      id: 45, title: "Safe releases, schema migration and rollback", caseTitle: "CI/CD Pipeline",
      idea: "A rolling release serves old and new versions together. Design API, event and database changes so either version can operate during the transition.",
      example: "To replace a customer field, add the new field, deploy compatible writers, backfill, validate, switch reads, then remove the old field after old code is gone. Canary a small traffic fraction first.",
      tradeoff: "Rolling code back cannot reconstruct deleted data. Separate irreversible migrations from feature enablement and watch both user and business metrics.",
      followUp: ["What if the backfill saturates the database?", "Checkpoint and throttle it, prioritize live traffic, and resume from the last verified range."],
    },
    {
      id: 46, title: "Capacity testing, autoscaling and cost controls", caseTitle: "Metrics & Dashboards",
      idea: "Estimate capacity, then test with realistic key popularity, request sizes and failure conditions. Autoscaling reacts with delay, so keep capacity for the interval before new instances become ready.",
      example: "If one worker safely completes 40 jobs/s and arrivals peak at 400/s, ten workers merely keep pace. To drain a backlog of 12,000 jobs in five minutes, add another 40 jobs/s plus operating headroom.",
      tradeoff: "A cheaper instance is not necessarily cheaper per successful request. Include utilization, storage, replication, network egress and managed-service charges when comparing alternatives.",
      followUp: ["Why load-test with one zone removed?", "Steady-state success may hide insufficient spare capacity to serve the same peak during a zone failure."],
    },
    {
      id: 47, title: "Graceful degradation, bulkheads and dependency budgets", caseTitle: "Real-Time Ad Bidding",
      idea: "A bulkhead reserves resources for one class of work so a slow dependency cannot exhaust every worker. A fallback defines the useful result the product can still deliver.",
      example: "An ad decision has a hard deadline. Run a bounded number of bidder calls, discard late bids, and return an eligible fallback or no ad. Give background analytics its own queue and connection budget.",
      tradeoff: "Extra parallel calls raise the chance of finding a better bid but consume connections and can amplify tail latency. Cancel unnecessary work and preserve the deadline for returning the result.",
      followUp: ["Which features should never silently degrade?", "Any promise tied to money, permission or inventory needs an explicit safe outcome. Dropping an optional recommendation is different from silently bypassing a spending limit."],
    },
  ]],
  ["Security, tenancy and completing the interview", [
    {
      id: 48, title: "Authentication, authorization and tenant isolation", caseTitle: "Multi-Tenant SaaS",
      idea: "Authentication establishes identity; authorization decides whether that identity may perform this operation on this resource. Carry verified tenant context through data access, async jobs and cache keys.",
      example: "Two shops both have invoice 42. Scope the query to the trusted tenant and invoice ID, check the caller’s permission, then key the cached response by tenant and relevant visibility rules.",
      tradeoff: "Give services the minimum permissions they need, deny unauthorized operations by default and record sensitive access decisions. A client-supplied tenant label cannot grant access.",
      followUp: ["How would you verify isolation?", "Use two test tenants with overlapping resource IDs. Exercise reads, writes, background jobs and cache hits and verify each stays in its intended scope."],
    },
    {
      id: 49, title: "Privacy, retention and data deletion", caseTitle: "Instagram Photo Storage & Feed",
      idea: "Trace sensitive data through primary records, derived views, caches, events and backups. State why each copy exists and how long the product needs it.",
      example: "When a photo is deleted, immediately prevent ordinary reads; enqueue removal from thumbnails and feeds, issue edge invalidations, and track completion. Define separate retention rules for backups.",
      tradeoff: "Avoid sensitive payloads in logs when identifiers suffice. Protect stored and transmitted data with established platform controls and restrict administrative access.",
      followUp: ["What happens after a backup is restored?", "Reapply recorded deletions before reopening access so old content is not silently republished."],
    },
    {
      id: 50, title: "Architecture walkthrough and changing requirements", caseTitle: "Ticket Booking",
      idea: "Practice the interview as a sequence of decisions. Clarify the product promise, size a peak, design the API and data model, trace a success, break one component, then defend a trade-off.",
      example: "For seat booking, trace browse → hold → payment → confirm. Label the seat owner, hold deadline and payment operation ID. Next remove the payment response and explain what the client sees while the result is uncertain.",
      tradeoff: "Finish by changing one assumption. A hundredfold increase in browsing may call for caching. A hundredfold increase in conflicting purchases instead calls for admission control and careful serialization.",
      followUp: ["How would you summarize your design in one minute?", "Name the user promise, the authoritative state, the busiest path, the most damaging failure, and the first metric that would justify revisiting the design."],
    },
  ]],
  ['Partitioning, caching and storage internals', [
    {
      id: 51, title: 'Consistent hashing, hash rings and virtual nodes', caseTitle: 'Distributed Cache',
      idea: 'To route a key, map both keys and server tokens into the same numbered space. Treat the highest position as adjacent to zero. Starting at the key, walk clockwise to the first token at or after it. The physical server holding that token owns the key. All clients need the same mapping rules and membership version.',
      example: 'The diagram uses fixed hash positions from 0 to 99 so you can follow them by eye. A holds tokens 10 and 60; B holds 35 and 85. Each token is a virtual node: one physical machine can own several separate ranges. K18 initially reaches B at 35, while K95 wraps around to A at 10.',
      tradeoff: 'With hash(key) modulo the server count, changing the divisor can remap keys throughout the cluster. On this ring, adding a token transfers only the interval after its predecessor through the new token. Removing it hands that interval to its successor. More well-distributed virtual nodes generally smooth ownership and can weight larger machines, at the cost of a larger routing map and more ranges to migrate. One popular key still routes to one primary owner.',
      followUp: ['Does joining the ring automatically transfer data or create replicas?', 'The ring decides placement. A durable store still has to copy the affected ranges, catch up writes, switch the routing version and retire the old owner safely. A cache can refill on misses, but it must protect the origin during that refill. Replication is a separate policy and should choose distinct physical failure domains.'],
    },
    {
      id: 52, title: 'Hot keys, cache stampedes and request coalescing', caseTitle: 'Distributed Cache',
      idea: 'A hot key is one item that receives disproportionately many requests. A stampede happens when many misses trigger redundant loads. Adding shards spreads different keys, but cannot split a single key’s read traffic by itself.',
      example: 'A popular product page expires. At 8,000 reads per second and a 100 ms origin fetch, about 800 requests can arrive before the first refresh returns. Coalescing lets one loader fetch the page while the others wait with a deadline or receive an explicitly permitted stale copy.',
      tradeoff: 'An in-process loader coordinates only that process. With 20 replicas you might still send 20 loads. Staggering expiration across different keys helps synchronized expiry but does little for one viral key. Consider replicated reads or an edge cache; keep authorization and freshness requirements in the cache key and serving policy.',
      followUp: ['What if the refresh worker dies?', 'Bound the claim lifetime and waiting time. Allow another loader to take over after expiry, prevent an old refresh from overwriting newer data, and cap total origin traffic. Track origin QPS and oldest stale age, not only cache hit rate.'],
    },
    {
      id: 53, title: 'Bloom filters and negative lookups', caseTitle: 'In-Memory Key-Value Store',
      idea: 'A Bloom filter is a compact membership test. In a correctly maintained insert-only filter, an unset bit proves absence from the represented set. All required bits being set means “possibly present”; a lookup still has to check the real data.',
      example: 'Imagine eight bits numbered 0–7. Key A sets bits 1 and 4, and B sets 4 and 6. A lookup needing 2 and 6 can skip this file because bit 2 is clear. An absent key needing 1 and 6 gets a false positive and pays for an ordinary file lookup.',
      tradeoff: 'In an LSM storage engine, a filter per immutable sorted file can save disk reads on misses. More bits per key usually reduce false positives but consume memory. If almost every request finds its key in the first file, the extra filtering work may buy little.',
      followUp: ['Can deleting A clear bits 1 and 4?', 'Clearing bit 4 would damage B’s membership test. Rebuild the filter when replacing the immutable file, or use a deletion-capable design with the necessary bookkeeping. A stale filter must never be treated as proof that a newly written key is absent from the entire database.'],
    },
  ]],
  ['Pagination, stream time and data recovery', [
    {
      id: 54, title: 'Cursor pagination and stable ordering', caseTitle: 'Social Media Feed',
      idea: 'Define a total order and resume strictly after the final item returned. A cursor carries the boundary values. An offset carries a row count, which can shift as new items arrive.',
      example: 'Sort newest first by (created_at, id). Page one ends at (10:00, 42). Request rows with an earlier timestamp, or the same timestamp and an ID below 42, in the same descending order. A new 10:01 post cannot shift the cursor. A post at (10:00, 41) is still eligible.',
      tradeoff: 'A matching composite index supports an efficient seek. Bind the cursor to the active filter and sort definition, and enforce access checks on every page. Mutable ranking scores can move a row across the boundary; use a versioned snapshot if users require a fixed view.',
      followUp: ['What if the item at the boundary was deleted?', 'A cursor carrying the sort values still defines a comparison. The query does not need to find the deleted row. Treat an expired snapshot or a cursor for a different filter as an explicit restart condition.'],
    },
    {
      id: 55, title: 'Event time, watermarks and late data', caseTitle: 'Ad Click Analytics',
      idea: 'Event time describes when an action happened; processing time describes when your worker saw it. A watermark is an estimate of event-time progress used to decide when to emit results. It is not proof that every earlier event has arrived.',
      example: 'Count clicks for [10:00, 10:05). A click generated at 10:04:58 reaches the system at 10:07. It belongs to the earlier window. If that window already emitted 120 and still accepts late updates, deduplicate the click and publish a revised total of 121.',
      tradeoff: 'Longer allowed lateness improves completeness but keeps state longer. Set the deadline for discarding window state and decide whether later arrivals go to a correction stream or a batch reconciliation. The result consumer must distinguish replacement totals from increments.',
      followUp: ['If a dashboard receives 120 and then 121, should it add them?', 'No if these are revisions of the same window total. Upsert by window and revision. If the producer instead publishes deltas, deduplicate each delta before applying it. State the contract at both ends.'],
    },
    {
      id: 56, title: 'Change data capture and snapshot-to-stream handoff', caseTitle: 'Search Indexing Pipeline',
      idea: 'Change data capture (CDC) derives updates from the source database’s committed changes. To bootstrap a new index, combine a consistent snapshot with a log position so no write disappears between copying old rows and applying new events.',
      example: 'Take a database-supported snapshot aligned with position 100 and retain the following log. The snapshot has item P priced at 10. While copying, P changes to 12 at 101 and is deleted at 102. Load the snapshot, replay both updates in order, and verify P is absent before switching readers.',
      tradeoff: 'Checkpoint after durable application or make repeats safe by versioning sink writes. Keep enough log history for the slowest snapshot and replay. Switch the index alias only after checking lag, deletes and sampled records. The exact snapshot and log-position protocol depends on the source database.',
      followUp: ['Why not start capturing changes after the full table scan?', 'The scan could miss a change to a row it has already passed. If instead an older snapshot row is written after a newer stream update, it can resurrect stale data. Coordinate the boundary and preserve ordering or enforce source versions at the sink.'],
    },
  ]],
];

const hldCalculations = {
  51: [`from bisect import bisect_left

def owner(position, ring):
    tokens = sorted(ring)
    index = bisect_left(tokens, position) % len(tokens)
    return ring[tokens[index]]

initial = {10: "A", 60: "A", 35: "B", 85: "B"}
joined = {**initial, 22: "C", 73: "C"}
after_leave = {token: server for token, server in joined.items() if server != "B"}
keys = [5, 18, 30, 49, 67, 80, 95]

for event, old, new in [("Join C", initial, joined), ("Leave B", joined, after_leave)]:
    for key in keys:
        before, after = owner(key, old), owner(key, new)
        if before != after:
            print(f"{event}: K{key} {before} -> {after}")`,
    'Join C: K18 B -> C\nJoin C: K67 B -> C\nLeave B: K30 B -> A\nLeave B: K80 B -> A'],
  3: [`daily_requests = 8_640_000
average_qps = daily_requests / 86_400
peak_qps = average_qps * 20
print("Peak requests per second:", round(peak_qps))
print("Mean requests in flight at peak:", round(peak_qps * 0.25))`,
    'Peak requests per second: 2000\nMean requests in flight at peak: 500'],
  4: [`daily_gb = 10_000 * 50 / 1000
print("Thirty days, three copies (TB):", daily_gb * 30 * 3 / 1000)
print("Video delivery (Gb/s):", 10_000 * 4 / 1000)`,
    'Thirty days, three copies (TB): 45.0\nVideo delivery (Gb/s): 40.0'],
  8: [`from math import ceil
peak_qps = 1000
safe_qps_per_instance = 250
minimum = ceil(peak_qps / safe_qps_per_instance)
print("Minimum healthy instances:", minimum)
print("With one spare:", minimum + 1)`,
    'Minimum healthy instances: 4\nWith one spare: 5'],
  16: [`reads_per_second = 10_000
for hit_percent in [95, 80, 0]:
    origin_reads = reads_per_second * (100 - hit_percent) // 100
    print(f"{hit_percent}% hits: {origin_reads} origin reads/s")`,
    '95% hits: 500 origin reads/s\n80% hits: 2000 origin reads/s\n0% hits: 10000 origin reads/s'],
  22: [`for voters in [3, 5, 7]:
    majority = voters // 2 + 1
    print(f"{voters} voters: need {majority}, tolerate {voters - majority} unavailable")`,
    '3 voters: need 2, tolerate 1 unavailable\n5 voters: need 3, tolerate 2 unavailable\n7 voters: need 4, tolerate 3 unavailable'],
  27: [`backlog = (1200 - 1000) * 60
spare_per_second = 1000 - 800
print("Backlog after burst:", backlog)
print("Seconds to drain:", backlog // spare_per_second)`,
    'Backlog after burst: 12000\nSeconds to drain: 60'],
  46: [`from math import ceil
arrivals = 400
catch_up = 12_000 / (5 * 60)
print("Required completions/s:", int(arrivals + catch_up))
print("Minimum workers before headroom:", ceil((arrivals + catch_up) / 40))`,
    'Required completions/s: 440\nMinimum workers before headroom: 11'],
};

const hldReferences = {
  51: ['Apache Cassandra · Consistent hashing and virtual nodes', 'https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html'],
  53: ['RocksDB · Bloom filters', 'https://github.com/meta/rocksdb/wiki/RocksDB-Bloom-Filter'],
  55: ['Apache Beam · Watermarks and late data', 'https://beam.apache.org/documentation/programming-guide/#watermarks-and-late-data'],
  56: ['Debezium · PostgreSQL snapshots and streaming', 'https://debezium.io/documentation/reference/stable/connectors/postgresql.html'],
  2: ['Google SRE · Service level objectives', 'https://sre.google/sre-book/service-level-objectives/'],
  16: ['Azure Architecture Center · Cache-aside', 'https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside'],
  19: ['PostgreSQL · Transaction isolation', 'https://www.postgresql.org/docs/current/transaction-iso.html'],
  41: ['AWS Builders’ Library · Timeouts, retries and backoff', 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/'],
  48: ['OWASP · Authorization', 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html'],
};

const hldDeepDives = {5:[54], 16:[52], 18:[51], 20:[53], 31:[55,56], 34:[56]};

function buildHldStudySource() {
  const cards = [];
  const groups = hldLessonGroups.map(([title, lessons]) => {
    const start = cards.length;
    for (const lesson of lessons) {
      const caseStudy = topics.find(topic => topic.title === lesson.caseTitle);
      const calculation = hldCalculations[lesson.id];
      const reference = hldReferences[lesson.id];
      cards.push({title:lesson.title, blocks:[
        ['paragraph',lesson.idea], ['heading','Worked example'], ['paragraph',lesson.example],
        ...(lesson.id === 51 ? [['hash-ring']] : []),
        ...(calculation ? [['code',calculation[0]], ['output',calculation[1]]] : []),
        ['heading','Design trade-off'], ['paragraph',lesson.tradeoff],
        ['heading',caseStudy.title + ' architecture'], ['hld-walkthrough',caseStudy.id],
        ['table',[['Component','Role in the request'], ...caseStudy.flow.map((name, index) => [name, requestNotes[caseStudy.page][index]])]],
        ['interview-follow-up',lesson.followUp],
        ['heading','Practice the design'], ['study-links',[{title:caseStudy.title, href:'#topic/' + caseStudy.id}]],
        ...(reference ? [['hld-reference',reference]] : []),
      ]});
    }
    return {title,start,count:lessons.length};
  });
  for (const [intro, deeper] of Object.entries(hldDeepDives)) {
    cards[intro - 1].blocks.push(['heading','Explore in depth'], ['study-links',
      deeper.map(id => ({title:cards[id - 1].title, href:'#topics/guide/' + id}))]);
  }
  aiSourceContent.set('hld-guide', cards);
  return {id:'hld-guide', mode:'guide', title:'HLD study topics', groups, count:cards.length,
    cards:cards.map(({title}) => ({title}))};
}

const hldStudySource = buildHldStudySource();
aiSourceIndex.topics = [hldStudySource];

function hldStudyTabs(guide) {
  return `<nav class="topic-view-tabs" aria-label="HLD views">
    <a href="#topics" ${guide ? '' : 'aria-current="page"'}>Design questions</a>
    <a href="#topics/guide" ${guide ? 'aria-current="page"' : ''}>Study topics</a>
  </nav>`;
}
