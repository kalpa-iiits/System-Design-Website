// Hit targets use the original image pixel coordinates. Routes list component indexes.
const diagramHotspots = {
  3: {
    size: [2352, 567],
    components: [
      [14, 235, 178, 96, "Client", "The browser requests a short code or submits a new long URL to shorten."],
      [273, 235, 343, 96, "CDN / Edge Cache", "The edge can serve a cached public redirect. Requests that need an origin lookup move on to the load balancer."],
      [698, 234, 286, 98, "Load Balancer", "The load balancer sends writes to the Shorten Service and redirect lookups to the Redirect Service."],
      [1070, 13, 304, 96, "Shorten Service", "The Shorten Service validates the URL and persists a mapping to a generated code or an available custom alias."],
      [1067, 333, 310, 97, "Redirect Service", "The Redirect Service looks up the code and returns an HTTP redirect with the destination in the Location header."],
      [1460, 14, 400, 95, "Key Generation Service", "The Key Generation Service reserves disjoint batches of codes so shorten workers can allocate them locally."],
      [1566, 193, 187, 130, "Redis Cache", "Redis returns a cached mapping on a hit. On a miss, the Redirect Service checks the mapping database."],
      [1505, 432, 309, 96, "Message Queue", "The message queue carries click events off the redirect’s critical path."],
      [1941, 63, 375, 193, "NoSQL: Cassandra / DynamoDB", "The database stores the authoritative code-to-URL mapping and rejects competing claims to the same alias."],
      [2023, 413, 213, 134, "Analytics Store", "The analytics store holds aggregated clicks and related dimensions for reporting."],
    ],
    routes: [["Redis hit", [0, 1, 2, 4, 6]], ["Redis miss", [0, 1, 2, 4, 6, 8]], ["Create a link", [0, 1, 2, 3, 5, 8]], ["Record a click", [4, 7, 9]]]
  },
  8: {
    size: [2352, 753],
    components: [
      [12, 210, 272, 82, "Producer Service"],
      [354, 210, 252, 83, "Notification API"],
      [722, 12, 292, 82, "Preference Service"],
      [732, 165, 273, 82, "Template Service"],
      [675, 482, 387, 119, "Message Queue - per channel"],
      [1132, 347, 234, 82, "Email Worker"],
      [1137, 501, 225, 81, "SMS Worker"],
      [1134, 654, 229, 82, "Push Worker"],
      [1436, 347, 258, 82, "SES / SendGrid"],
      [1488, 501, 152, 81, "Twilio"],
      [1453, 654, 223, 82, "FCM / APNS"],
      [1763, 508, 281, 84, "Webhook Handler"],
      [2114, 361, 204, 117, "Notification Store"],
    ],
    routes: [["Email delivery", [0, 1, 4, 5, 8, 11, 12]], ["SMS delivery", [0, 1, 4, 6, 9, 11, 12]], ["Push delivery", [0, 1, 4, 7, 10, 11, 12]]]
  },
  13: {
    size: [2352, 657],
    components: [
      [14, 234, 183, 99, "Client"],
      [282, 234, 366, 99, "CDN - public pastes"],
      [734, 234, 295, 99, "Load Balancer"],
      [1115, 232, 237, 102, "Paste API"],
      [1472, 14, 336, 152, "Redis - small/hot pastes"],
      [1437, 305, 405, 101, "Background Expiry Job"],
      [2023, 216, 198, 134, "Metadata DB"],
      [1928, 437, 388, 200, "Object Storage - large pastes"],
    ],
    routes: [["Read a public paste", [0, 1, 2, 3, 6]], ["Read a large paste", [0, 1, 2, 3, 7]]]
  },
  18: {
    size: [2352, 1167],
    components: [
      [17, 788, 226, 122, "Client"],
      [348, 787, 489, 124, "API Gateway / Service"],
      [1063, 506, 575, 176, "Rate Limiter - library or sidecar"],
      [1163, 788, 375, 122, "Business Logic"],
      [1175, 1017, 350, 122, "429 response"],
      [1869, 17, 411, 187, "Local In-Memory Cache"],
      [1836, 311, 477, 246, "Shared Cache - Redis Cluster"],
      [1908, 664, 333, 179, "Rules Config Store"],
      [1882, 950, 385, 122, "Metrics Pipeline"],
    ],
    routes: [["Allow a request", [0, 1, 2, 6, 1, 3]], ["Throttle a request", [0, 1, 2, 6, 1, 4]]]
  },
  23: {
    size: [2352, 768],
    components: [
      [15, 308, 513, 156, "Staff Terminal / Member App"],
      [623, 332, 323, 108, "Load Balancer"],
      [1041, 330, 387, 112, "Library API Service"],
      [1880, 15, 355, 166, "Primary SQL Database"],
      [1845, 276, 426, 220, "Redis - catalog search only, optional"],
      [1801, 591, 514, 156, "Queue - hold-ready notifications"],
    ],
    routes: [["Check out a copy", [0, 1, 2, 3]], ["Catalog lookup", [0, 1, 2, 4]]]
  },
  28: {
    size: [2352, 516],
    components: [
      [16, 78, 292, 115, "Gate Kiosk"],
      [408, 53, 546, 166, "Local Gate Service - per garage"],
      [521, 354, 319, 116, "Search / App"],
      [1321, 16, 337, 172, "Local Spot-State DB"],
      [1218, 320, 545, 116, "Central Aggregation Service"],
      [1862, 262, 452, 233, "Central DB - tickets, billing, reporting"],
    ],
    routes: [["Assign a parking spot", [0, 1, 3]], ["Sync garage state", [1, 4, 5]]]
  },
  33: {
    size: [2352, 924],
    components: [
      [21, 380, 279, 154, "Client"],
      [462, 21, 425, 151, "CDN / Cache"],
      [432, 561, 484, 153, "Booking Service"],
      [1112, 21, 463, 151, "Search Service"],
      [1048, 305, 591, 305, "Primary Inventory/Booking DB"],
      [1081, 743, 525, 151, "Payment Gateway"],
      [2006, 174, 303, 206, "Search Index"],
    ],
    routes: [["Search hotels", [0, 1, 3, 6]], ["Book a stay", [0, 2, 4, 2, 5]]]
  },
  38: {
    size: [2352, 681],
    components: [
      [11, 301, 141, 75, "Client"],
      [216, 301, 225, 75, "Load Balancer"],
      [504, 300, 185, 78, "Voting API"],
      [826, 11, 237, 114, "Redis - dedup SETNX"],
      [811, 191, 267, 117, "Redis - sharded counters"],
      [848, 374, 192, 108, "Durable Vote Log"],
      [817, 548, 255, 116, "Poll Metadata DB - SQL"],
      [1142, 211, 336, 76, "Aggregator - sums shards"],
      [1543, 195, 356, 108, "Pub/Sub - Results Broadcast"],
      [1962, 195, 357, 108, "Connected Viewers - WS/SSE"],
    ],
    routes: [["Cast a vote", [0, 1, 2, 3]], ["Publish live results", [2, 4, 7, 8, 9]]]
  },
  43: {
    size: [2352, 1053],
    components: [
      [118, 277, 285, 124, "Producer"],
      [17, 510, 487, 251, "Metadata / Coordination Store"],
      [612, 397, 586, 180, "Broker Cluster - Partitioned Log"],
      [1415, 17, 186, 157, "Replica 1"],
      [1414, 284, 187, 157, "Replica 2"],
      [1320, 550, 375, 124, "Pull Consumer"],
      [1306, 782, 403, 126, "Push Dispatcher"],
      [1818, 666, 494, 125, "Subscriber Endpoint A"],
      [1816, 900, 497, 124, "Subscriber Endpoint B"],
    ],
    routes: [["Pull delivery", [0, 2, 5]], ["Push delivery", [0, 2, 6, 7]], ["Replicate a publish", [0, 2, 3]]]
  },
  48: {
    size: [2352, 759],
    components: [
      [16, 295, 209, 113, "Client"],
      [323, 294, 359, 114, "Counter Service"],
      [782, 46, 149, 138, "Shard 0"],
      [782, 282, 149, 138, "Shard 1"],
      [779, 519, 155, 138, "Shard N"],
      [1148, 46, 288, 114, "Aggregator"],
      [1144, 539, 296, 163, "Durable Snapshot"],
      [1537, 16, 385, 173, "Read Cache - short TTL"],
      [2018, 46, 296, 113, "Client Read"],
    ],
    routes: [["Increment and read", [0, 1, 3, 5, 7, 8]]]
  },
  52: {
    size: [2352, 453],
    components: [
      [14, 210, 180, 98, "Client"],
      [276, 144, 254, 98, "API Service"],
      [614, 239, 350, 97, "Durable Job Queue"],
      [1047, 217, 457, 140, "Judge Worker Pool - sandboxed"],
      [1607, 14, 221, 135, "Submission DB"],
      [1588, 234, 259, 141, "Test Case Storage"],
      [1932, 209, 384, 99, "Result Stream Service"],
    ],
    routes: [["Judge a submission", [0, 1, 2, 3, 4, 6, 0]]]
  },
  57: {
    size: [2352, 630],
    components: [
      [14, 297, 181, 98, "Client"],
      [281, 296, 440, 100, "API / Gateway - streaming"],
      [980, 14, 353, 98, "Moderation Service"],
      [1020, 198, 273, 145, "Conversation Store"],
      [972, 429, 368, 98, "Prompt Construction"],
      [1426, 408, 464, 141, "Inference Serving - queue + batching scheduler"],
      [1976, 494, 340, 100, "GPU Worker Fleet"],
    ],
    routes: [["Generate a response", [0, 1, 4, 5, 6, 1, 0]], ["Persist conversation", [0, 1, 3]]]
  },
  62: {
    size: [2352, 1005],
    components: [
      [18, 579, 218, 127, "User"],
      [346, 45, 508, 126, "Knowledge Base Docs"],
      [398, 578, 403, 128, "Support Bot API"],
      [1205, 18, 599, 181, "Ingestion Pipeline - chunk, embed"],
      [1205, 310, 598, 181, "LLM Generation - grounded prompt"],
      [1359, 602, 291, 126, "Retriever"],
      [1283, 850, 443, 127, "Escalation Service"],
      [1993, 302, 240, 170, "Vector Index"],
      [1913, 850, 399, 127, "Ticketing / CRM"],
    ],
    routes: [["Ground an answer", [0, 2, 5, 7, 5, 2, 4]], ["Escalate to an agent", [0, 2, 6, 8]], ["Index support documents", [1, 3, 7]]]
  },
  67: {
    size: [2352, 1116],
    components: [
      [18, 474, 242, 132, "Client"],
      [660, 55, 338, 130, "CDN - Tiles"],
      [551, 616, 555, 130, "Traffic Ingestion Pipeline"],
      [597, 927, 463, 130, "Geocoding Service"],
      [1219, 18, 471, 203, "Pre-rendered Tile Storage"],
      [1249, 335, 411, 130, "Routing Service"],
      [1218, 579, 473, 203, "Traffic Estimates - fast KV"],
      [1272, 896, 365, 192, "Place Search Index"],
      [1802, 409, 510, 263, "Road-Network Graph - partitioned"],
    ],
    routes: [["Plan a route", [0, 5, 8]], ["Map tiles", [0, 1, 4]], ["Update live traffic", [0, 2, 6, 8]]]
  },
  72: {
    size: [2352, 672],
    components: [
      [19, 226, 249, 136, "Client"],
      [383, 261, 447, 134, "Business Service"],
      [398, 512, 416, 134, "Review Service"],
      [946, 49, 414, 134, "Search Service"],
      [1033, 331, 239, 177, "Primary DB"],
      [1821, 19, 353, 194, "Geo Search Index"],
      [1684, 440, 627, 134, "Rating Aggregation Pipeline"],
    ],
    routes: [["Find nearby businesses", [0, 3, 5]], ["Post a review", [0, 2, 4, 6]]]
  },
  76: {
    size: [2352, 216],
    components: [
      [13, 13, 363, 187, "Due-Job Index - sorted by next_run_at"],
      [603, 33, 301, 93, "Scheduler Poller"],
      [983, 33, 235, 93, "Job Queue"],
      [1296, 33, 252, 93, "Worker Pool"],
      [1724, 85, 273, 93, "Scheduler API"],
      [2076, 64, 241, 135, "Job/Execution DB"],
    ],
    routes: [["Dispatch a scheduled run", [0, 1, 2, 3, 4, 5]]]
  },
  81: {
    size: [2352, 813],
    components: [
      [13, 464, 232, 91, "Client apps"],
      [324, 464, 254, 92, "API Gateway"],
      [656, 254, 300, 94, "Expense Service"],
      [1117, 13, 183, 163, "Ledger DB Postgres, CP"],
      [1034, 255, 350, 91, "Transactional Outbox"],
      [1074, 464, 269, 91, "Group Service"],
      [1488, 255, 309, 92, "Balance Projector"],
      [1534, 426, 217, 168, "Group Metadata — DynamoDB, AP"],
      [1462, 672, 362, 93, "Balance Read Service"],
      [2072, 234, 206, 167, "Balance Cache Redis"],
      [2032, 614, 285, 177, "Materialized Balances — Postgres"],
    ],
    routes: [["Create an expense", [0, 1, 2, 4, 6, 10]], ["Read cached balances", [0, 1, 8, 9]]]
  },
  87: {
    size: [2352, 1308],
    components: [
      [18, 814, 243, 131, "Client"],
      [527, 784, 619, 190, "Client-side Router / Coordinator"],
      [1261, 265, 465, 189, "Node A primary for shard 1"],
      [1261, 786, 464, 188, "Node B primary for shard 2"],
      [1260, 1089, 466, 188, "Node C primary for shard 3"],
      [1912, 18, 327, 131, "Replica A2"],
      [1859, 265, 433, 188, "(Append-only log for recovery)"],
      [1839, 568, 473, 131, "(Periodic snapshot)"],
      [1911, 814, 329, 131, "Replica B2"],
      [1910, 1117, 331, 131, "Replica C2"],
    ],
    routes: [["Route a key to shard 1", [0, 1, 2, 5]], ["Write to shard 2", [0, 1, 3, 8]]]
  },
  93: {
    size: [2352, 645],
    components: [
      [52, 22, 217, 88, "Host client"],
      [12, 345, 297, 89, "Participant clients"],
      [554, 48, 247, 87, "API Gateway"],
      [540, 380, 274, 90, "Answer Service"],
      [890, 48, 336, 87, "Session Orchestrator"],
      [980, 230, 155, 154, "Scoring DB Postgres"],
      [944, 460, 228, 165, "Live Score Cache Redis sorted set"],
      [1362, 12, 183, 159, "Session State Redis"],
      [1300, 499, 308, 88, "Broadcast Fan-out"],
      [1682, 484, 174, 118, "Pub/Sub bus"],
      [1930, 499, 388, 88, "Gateway WS connections"],
    ],
    routes: [["Submit an answer", [1, 2, 3, 5]], ["Broadcast live scores", [3, 6, 8, 9, 10]]]
  },
  98: {
    size: [2352, 732],
    components: [
      [40, 158, 265, 84, "robots.txt Cache"],
      [12, 363, 322, 202, "URL Frontier — prioritized, per-domain queues"],
      [414, 422, 318, 84, "Politeness Scheduler"],
      [406, 576, 336, 84, "DNS Resolution Cache"],
      [814, 253, 255, 83, "Fetch Worker 2"],
      [813, 408, 258, 82, "Fetch Worker N"],
      [814, 577, 256, 83, "Fetch Worker 1"],
      [1142, 558, 390, 120, "HTML Parser / Link Extractor"],
      [1604, 12, 376, 375, "Seen URL? Bloom filter + hash store"],
      [1654, 552, 274, 162, "Object Storage raw + extracted content"],
      [2145, 158, 173, 83, "Discard"],
    ],
    routes: [["Fetch and discover", [1, 2, 6, 7, 8]], ["Skip a duplicate", [7, 8, 10]], ["Store fetched content", [6, 7, 9]]]
  },
  104: {
    size: [2352, 474],
    components: [
      [15, 208, 194, 105, "Client"],
      [298, 208, 295, 106, "API Gateway"],
      [683, 148, 305, 107, "Score Service"],
      [1079, 15, 354, 206, "Score Event Log — Kafka/Postgres, durable"],
      [1523, 66, 426, 104, "Leaderboard Rebuilder"],
      [1548, 350, 378, 105, "Rank Read Service"],
      [2040, 187, 275, 197, "Redis Sorted Sets — one per scope"],
    ],
    routes: [["Update a score", [0, 1, 2, 3, 4, 6]], ["Read ranks", [0, 1, 5, 6]]]
  },
  110: {
    size: [2352, 1281],
    components: [
      [16, 456, 214, 115, "Client"],
      [329, 455, 323, 117, "API Gateway"],
      [828, 61, 313, 115, "Cart Service"],
      [752, 706, 464, 118, "Checkout Orchestrator"],
      [1426, 16, 223, 205, "Cart Store Redis, TTL'd"],
      [1344, 322, 387, 116, "Inventory Service"],
      [1337, 539, 401, 165, "Payment Gateway external"],
      [1422, 805, 231, 207, "Order DB Postgres, CP"],
      [1316, 1113, 444, 115, "Transactional Outbox"],
      [1972, 277, 230, 206, "Inventory DB Postgres, CP"],
      [1860, 1088, 454, 165, "Fulfillment/Notification downstream"],
    ],
    routes: [["Check out", [0, 1, 3, 5, 9, 5, 3, 6, 3, 7]], ["Update cart", [0, 1, 2, 4]], ["Publish fulfillment event", [3, 8, 10]]]
  },
  116: {
    size: [2352, 492],
    components: [
      [15, 294, 243, 148, "Raw Query Log"],
      [348, 293, 460, 151, "Batch/Stream Aggregator frequency counts"],
      [937, 74, 195, 105, "Client"],
      [898, 316, 272, 105, "Trie Builder"],
      [1482, 15, 296, 105, "API Gateway"],
      [1445, 264, 371, 208, "Immutable Trie Snapshot — object storage"],
      [1907, 108, 408, 154, "Suggestion Server in-memory trie replica"],
    ],
    routes: [["Look up suggestions", [2, 4, 6]], ["Build the prefix index", [0, 1, 3, 5, 6]]]
  },
  121: {
    size: [2352, 813],
    components: [
      [16, 316, 215, 116, "Client"],
      [333, 314, 325, 119, "API Gateway"],
      [808, 206, 319, 118, "Post Service"],
      [758, 424, 418, 118, "Feed Read Service"],
      [1533, 16, 351, 225, "Post Store — sharded by author_id"],
      [1525, 349, 368, 118, "Fan-out Service"],
      [2008, 247, 291, 218, "Social Graph — follower/following"],
      [1992, 567, 322, 221, "Precomputed Feed — Redis, per-user list"],
    ],
    routes: [["Publish and fan out", [0, 1, 2, 5, 7]], ["Read a timeline", [0, 1, 3, 7]]]
  },
  126: {
    size: [2352, 522],
    components: [
      [13, 268, 167, 90, "Client"],
      [483, 161, 253, 93, "API Gateway"],
      [474, 332, 271, 174, "Blob Storage — S3-class object store"],
      [823, 232, 304, 92, "Metadata Service"],
      [1205, 70, 242, 171, "Chunk Hash Index for dedup"],
      [1235, 320, 181, 162, "Metadata DB Postgres, CP"],
      [1526, 161, 390, 93, "Sync/Notification Service"],
      [1992, 137, 325, 141, "Per-device change queue"],
    ],
    routes: [["Upload parts", [0, 2]], ["Commit metadata", [0, 1, 3, 5, 6, 7]]]
  },
  132: {
    size: [2352, 768],
    components: [
      [13, 274, 219, 94, "Customer"],
      [39, 656, 168, 93, "Rider"],
      [312, 188, 260, 95, "API Gateway"],
      [652, 50, 271, 94, "Order Service"],
      [1002, 189, 422, 94, "Dispatch/Matching Service"],
      [1003, 415, 419, 93, "Location Ingestion Service"],
      [1591, 13, 187, 167, "Order DB — Postgres, CP"],
      [1503, 261, 364, 227, "Geo-indexed Rider Locations — Redis GEO / geohash"],
      [1947, 413, 370, 94, "Tracking Push Service"],
    ],
    routes: [["Place an order", [0, 2, 3, 6]], ["Track a delivery", [1, 2, 5, 7, 8, 0]]]
  },
  138: {
    size: [2352, 567],
    components: [
      [11, 456, 134, 77, "Rider"],
      [208, 375, 210, 76, "API Gateway"],
      [481, 108, 206, 78, "Ride Service"],
      [750, 193, 250, 75, "Matching Service"],
      [1156, 11, 149, 133, "Ride DB — Postgres, CP"],
      [1085, 236, 291, 75, "Surge Pricing Service"],
      [1062, 375, 338, 75, "Location Ingestion Service"],
      [1462, 181, 291, 182, "Sharded Geo Index Redis GEO, N shards by region"],
      [1817, 235, 298, 74, "Tracking Push Service"],
      [2179, 345, 140, 77, "Driver"],
    ],
    routes: [["Match a ride", [0, 1, 2, 3, 7]], ["Track the driver", [9, 1, 6, 7, 8, 0]]]
  },
  144: {
    size: [2352, 702],
    components: [
      [16, 413, 397, 117, "Application Server"],
      [640, 249, 472, 167, "Cache Client Library consistent-hash routing"],
      [1213, 59, 343, 115, "Cache Node A"],
      [1212, 275, 345, 115, "Cache Node B"],
      [1212, 491, 346, 115, "Cache Node C"],
      [1659, 16, 201, 202, "Miss?", "A cache hit returns the value. A cache miss falls through to the primary datastore before filling the cache."],
      [2012, 289, 302, 216, "Primary Datastore — source of truth"],
    ],
    routes: [["Cache hit", [0, 1, 2, 5]], ["Cache miss", [0, 1, 2, 5, 6, 0, 1]]]
  },
  150: {
    size: [2352, 762],
    components: [
      [14, 274, 184, 99, "Client"],
      [486, 328, 329, 102, "Message Service"],
      [484, 642, 334, 99, "Presence Service"],
      [1096, 14, 316, 193, "Message Store sharded by channel_id"],
      [1048, 329, 411, 99, "Per-channel Sequencer"],
      [1156, 515, 196, 133, "Pub/Sub bus"],
      [1545, 374, 298, 101, "Gateway Node"],
      [1928, 368, 388, 242, "Connection Registry — user_id to gateway node, Redis"],
    ],
    routes: [["Send and store a message", [0, 1, 3]], ["Fan out a message", [0, 1, 5, 6, 0]]]
  },
  156: {
    size: [2352, 327],
    components: [
      [11, 156, 303, 82, "Global Control Plane"],
      [442, 11, 149, 81, "Client"],
      [383, 191, 265, 122, "Purge Propagation Bus"],
      [924, 100, 282, 82, "Nearest Edge PoP"],
      [1274, 66, 205, 150, "Edge Cache SSD/NVMe, local"],
      [1594, 84, 341, 115, "Origin Shield regional aggregation tier"],
      [2050, 80, 269, 123, "Customer Origin Server"],
    ],
    routes: [["Origin miss", [1, 3, 4, 5, 6]], ["Distribute a purge", [0, 2, 3, 4]]]
  },
  162: {
    size: [2352, 798],
    components: [
      [12, 420, 202, 89, "Merchant"],
      [289, 260, 246, 87, "API Gateway"],
      [609, 258, 329, 90, "Charge Orchestrator"],
      [1063, 84, 238, 165, "Idempotency Store Postgres"],
      [1012, 368, 341, 214, "Immutable Transaction Event Log — Postgres, append-only"],
      [1428, 56, 403, 87, "Transaction State Projector"],
      [1470, 241, 319, 125, "Processor Gateway adapter layer"],
      [1465, 511, 330, 89, "Webhook Dispatcher"],
      [1457, 689, 345, 88, "Reconciliation Service"],
      [1954, 12, 314, 174, "Current Transaction State Postgres"],
      [1906, 482, 412, 127, "External Card Network / Bank"],
    ],
    routes: [["Authorize payment", [0, 1, 2, 6, 10]], ["Record payment state", [2, 4, 5, 9]], ["Reconcile a timeout", [4, 8, 10]]]
  },
  168: {
    size: [2352, 1164],
    components: [
      [15, 212, 203, 109, "Client"],
      [310, 211, 305, 111, "API Gateway"],
      [842, 436, 418, 111, "Seat Locking Service"],
      [1421, 108, 417, 155, "Lock Expiry Sweeper TTL-driven"],
      [1416, 359, 427, 266, "Seat Inventory Postgres, CP, row-level locking"],
      [1455, 852, 349, 112, "Booking Service"],
      [1957, 161, 338, 211, "Seat Status Cache Redis, read-optimized"],
      [1936, 695, 379, 156, "Payment Gateway external"],
      [2026, 947, 199, 191, "Booking DB Postgres"],
    ],
    routes: [["Hold seats", [0, 1, 2, 4]], ["Confirm booking", [0, 1, 2, 5, 7]], ["Expire a hold", [3, 6]]]
  },
  174: {
    size: [2352, 600],
    components: [
      [12, 231, 395, 157, "Sales Channels own site, marketplace, in-store"],
      [479, 201, 237, 84, "API Gateway"],
      [786, 200, 281, 86, "Inventory Service"],
      [1140, 12, 328, 205, "Inventory Ledger — Postgres, CP, per-SKU-location"],
      [1184, 291, 241, 160, "Inventory Event Log append-only"],
      [1572, 241, 333, 84, "Channel Sync Service"],
      [1540, 398, 396, 121, "Replenishment Signal Service"],
      [2009, 353, 309, 168, "Availability Cache Redis, per-SKU aggregate"],
    ],
    routes: [["Reserve stock", [0, 1, 2, 3]], ["Publish stock changes", [2, 4, 5, 7]]]
  },
  180: {
    size: [2352, 1200],
    components: [
      [16, 589, 209, 113, "Client"],
      [322, 589, 477, 113, "Load Balancer / Anycast"],
      [896, 564, 340, 164, "Gateway Node stateless"],
      [1425, 16, 300, 213, "Auth/Policy Cache — local + Redis"],
      [1334, 327, 483, 162, "Rate Limit Engine token bucket, embedded"],
      [1368, 696, 416, 162, "Routing Table local, config-pushed"],
      [1412, 957, 327, 216, "Access Log Pipeline async"],
      [1948, 300, 331, 216, "Distributed Counters Redis"],
      [1914, 615, 399, 113, "Backend Service A"],
      [1914, 826, 400, 113, "Backend Service B"],
    ],
    routes: [["Forward an admitted request", [0, 1, 2, 4, 7, 4, 2, 5, 8]]]
  },
  186: {
    size: [2352, 846],
    components: [
      [15, 242, 243, 107, "Producer"],
      [349, 242, 238, 108, "Task API"],
      [679, 293, 415, 306, "Message Broker — Kafka/RabbitMQ-class, partitioned by priority + tenant"],
      [1187, 370, 287, 153, "Worker Pool autoscaled"],
      [1900, 15, 415, 260, "Task Metadata Store Postgres/Redis, status tracking"],
      [1961, 368, 294, 156, "Dead-Letter Queue"],
      [1940, 617, 334, 207, "Result Backend Redis/Postgres, TTL'd"],
    ],
    routes: [["Run a task", [0, 1, 2, 3, 6]], ["Record terminal failure", [0, 1, 2, 3, 5]]]
  },
  192: {
    size: [2352, 648],
    components: [
      [13, 322, 317, 134, "Local Agents on every host/pod"],
      [410, 342, 328, 94, "Ingestion Gateway"],
      [819, 304, 201, 170, "Durable Buffer Kafka"],
      [1181, 81, 247, 93, "Log Indexer"],
      [1100, 342, 408, 94, "Metric Time-Series Writer"],
      [1115, 536, 379, 94, "Streaming Alert Engine"],
      [1592, 13, 366, 229, "Log Store — inverted index, hot/warm/cold tiers"],
      [1667, 323, 217, 132, "Time-Series DB"],
      [1589, 536, 373, 94, "Notification Dispatcher"],
      [2043, 211, 274, 95, "Query Service"],
    ],
    routes: [["Ingest and query logs", [0, 1, 2, 3, 6, 9]], ["Send an alert", [0, 1, 2, 5, 8]]]
  },
  198: {
    size: [2352, 405],
    components: [
      [100, 19, 159, 86, "Client"],
      [12, 179, 334, 210, "Session Registry — which server holds which doc"],
      [716, 87, 392, 124, "Document Session Server stateful, one per active doc"],
      [1180, 63, 326, 171, "Operation Log append-only, per document"],
      [1578, 87, 405, 123, "Snapshot/Compaction Service"],
      [2057, 66, 261, 165, "Document Snapshots object storage or DB"],
    ],
    routes: [["Apply and persist an edit", [0, 2, 3, 4, 5]]]
  },
  205: {
    size: [1945, 2048],
    components: [
      [999, 19, 398, 122, "Client"],
      [999, 239, 398, 122, "API Gateway"],
      [304, 617, 398, 122, "Tweet Service"],
      [1081, 617, 398, 122, "Timeline Service"],
      [163, 1074, 398, 122, "Fan-out Queue"],
      [658, 994, 377, 227, "Tweet Store"],
      [1522, 994, 378, 281, "Celebrity Tweet Index"],
      [163, 1373, 398, 122, "Fan-out Workers"],
      [22, 1751, 377, 280, "Social Graph Service"],
      [815, 1751, 377, 280, "Timeline Cache - Redis"],
    ],
    routes: [["Fan out a tweet", [0, 1, 2, 4, 7, 9]], ["Read a timeline", [0, 1, 3, 9]]]
  },
  211: {
    size: [2048, 1779],
    components: [
      [926, 19, 346, 104, "Client"],
      [27, 483, 327, 194, "Object Storage"],
      [623, 519, 346, 104, "Post Service"],
      [1284, 537, 346, 104, "Feed Service"],
      [1308, 765, 346, 104, "Ranking Service"],
      [18, 1001, 345, 105, "Media Processing"],
      [451, 956, 328, 195, "Metadata Store"],
      [866, 1001, 346, 105, "Feed Indexer"],
      [1052, 1238, 328, 242, "Feed Candidate Cache"],
      [879, 1567, 328, 195, "CDN Origin Bucket"],
    ],
    routes: [["Upload and process media", [0, 1, 5, 9]], ["Read a feed", [0, 3, 4]]]
  },
  217: {
    size: [2048, 992],
    components: [
      [140, 14, 274, 83, "App Service"],
      [1215, 14, 274, 83, "Generator Node"],
      [423, 381, 259, 191, "Downstream DB - primary key"],
      [1222, 381, 260, 229, "Coordination Service - ZooKeeper/etcd"],
      [33, 417, 274, 122, "ID Generator Library"],
      [40, 787, 260, 192, "System Clock / NTP-synced"],
    ],
    routes: [["Generate an ID locally", [0, 4, 5, 4, 0, 2]], ["Lease a worker ID", [1, 3, 1]]]
  },
  223: {
    size: [1182, 2048],
    components: [
      [263, 22, 342, 103, "Seed URLs"],
      [263, 211, 342, 149, "URL Filter / Dedup - Bloom Filter"],
      [92, 446, 324, 285, "Distributed Frontier Queue — sharded by domain"],
      [83, 817, 342, 149, "Politeness Scheduler"],
      [17, 1188, 324, 191, "Robots Cache"],
      [428, 1241, 342, 103, "Crawler Workers"],
      [842, 1601, 325, 191, "Metadata Store"],
      [22, 1601, 324, 238, "Target Web Servers"],
      [432, 1624, 324, 191, "Content Store"],
      [423, 1925, 342, 103, "Indexing Pipeline"],
    ],
    routes: [["Crawl and index a page", [0, 1, 2, 3, 5, 8, 9]]]
  },
  231: {
    size: [2048, 1694],
    components: [
      [598, 20, 391, 118, "User/Client"],
      [481, 471, 392, 119, "Auth Server"],
      [1637, 444, 392, 173, "Downstream Service"],
      [21, 872, 372, 221, "Credential Store"],
      [492, 872, 370, 274, "Session/Token Store"],
      [961, 923, 392, 172, "Revocation Propagator"],
      [1452, 872, 371, 274, "Cached Public Keys - JWKS"],
      [1407, 1402, 371, 275, "Revocation Denylist Cache"],
    ],
    routes: [["Sign in and call an API", [0, 1, 0, 2, 6]], ["Propagate a revocation", [1, 5, 7]]]
  },
  240: {
    size: [924, 2048],
    components: [
      [59, 18, 251, 75, "Agents / Exporters"],
      [59, 256, 251, 75, "Ingest Gateway"],
      [66, 493, 238, 141, "Kafka WAL"],
      [59, 697, 251, 76, "Ingester Nodes"],
      [439, 697, 251, 76, "Compactor"],
      [336, 935, 238, 141, "Object Storage"],
      [132, 1238, 251, 76, "Querier"],
      [592, 1377, 251, 75, "Alert Evaluator"],
      [274, 1515, 237, 141, "Result Cache"],
      [267, 1719, 251, 75, "Query Frontend"],
      [662, 1719, 251, 75, "Notifier"],
      [267, 1957, 251, 75, "Dashboard UI"],
    ],
    routes: [["Write metrics", [0, 1, 2, 3, 5]], ["Query a dashboard", [11, 9, 6, 5]], ["Evaluate an alert", [5, 7, 10]]]
  },
  247: {
    size: [1080, 2048],
    components: [
      [16, 15, 300, 91, "User Click"],
      [16, 301, 300, 91, "Redirect Service"],
      [391, 301, 300, 91, "Ad Impression"],
      [391, 488, 300, 91, "Beacon Collector"],
      [767, 467, 299, 132, "Fraud Signal Service"],
      [24, 675, 284, 169, "Kafka: clicks"],
      [399, 675, 284, 169, "Kafka: impressions"],
      [391, 920, 300, 91, "Stream Processor"],
      [208, 1224, 299, 132, "Real-Time Aggregator"],
      [583, 1206, 284, 169, "Data Lake"],
      [575, 1450, 300, 132, "Batch Reconciliation Job"],
      [215, 1658, 284, 169, "Fast KV Store"],
      [583, 1658, 284, 169, "Billing Store"],
      [391, 1903, 300, 132, "Advertiser Dashboard"],
    ],
    routes: [["Aggregate a click", [0, 1, 5, 7, 8, 11, 13]], ["Reconcile billing", [7, 9, 10, 12]]]
  },
  254: {
    size: [1344, 2048],
    components: [
      [401, 16, 318, 97, "POI Write"],
      [401, 193, 318, 97, "Geo-Index Service"],
      [1025, 412, 301, 180, "POI Store"],
      [333, 673, 301, 267, "Sharded Geo Index — POIs"],
      [714, 758, 319, 97, "Ranking Service"],
      [228, 1148, 318, 96, "API Gateway"],
      [182, 1325, 318, 96, "Client"],
      [928, 1325, 318, 140, "Dynamic Entity Ping"],
      [742, 1546, 318, 184, "Live Location Index in-memory"],
      [742, 1937, 318, 97, "Stale Entry GC"],
    ],
    routes: [["Query nearby places", [6, 5, 4, 3]], ["Index a place", [0, 1, 2, 3]]]
  },
  261: {
    size: [1263, 2048],
    components: [
      [470, 18, 348, 105, "Git Webhook"],
      [470, 211, 348, 106, "Pipeline Controller"],
      [21, 589, 329, 197, "Job Queue"],
      [480, 589, 329, 197, "Run State Store"],
      [896, 611, 348, 154, "Deployment Orchestrator"],
      [128, 874, 347, 106, "Build Workers"],
      [787, 1068, 347, 105, "Target Cluster"],
      [137, 1262, 329, 196, "Artifact Registry"],
      [787, 1546, 347, 154, "Health & Metrics Service"],
      [896, 1927, 348, 105, "Rollback Controller"],
    ],
    routes: [["Build and deploy", [0, 1, 2, 5, 7, 4, 6]], ["Roll back a deployment", [6, 8, 9, 6]]]
  },
  268: {
    size: [2048, 1435],
    components: [
      [1314, 18, 353, 155, "Downstream Resource Server"],
      [1679, 262, 353, 106, "Client"],
      [577, 457, 352, 107, "Lease Reaper"],
      [1497, 457, 352, 107, "Lock API Gateway"],
      [572, 839, 352, 106, "Raft Leader"],
      [18, 1220, 353, 155, "Fencing Token Counter"],
      [459, 1220, 353, 107, "Raft Follower 2"],
      [901, 1220, 352, 107, "Raft Follower 1"],
      [1342, 1220, 334, 199, "Lock State Table"],
    ],
    routes: [["Acquire a fenced lock", [1, 3, 4, 5, 4, 3, 1, 0]], ["Expire a lease", [2, 4, 8]]]
  },
  275: {
    size: [1189, 2048],
    components: [
      [410, 16, 321, 141, "Producer / Chat Client"],
      [410, 366, 321, 141, "Gateway / API Layer"],
      [410, 716, 321, 141, "Broker Cluster - Partition Leaders"],
      [17, 1109, 321, 97, "Follower Replicas"],
      [803, 1109, 321, 141, "Coordinator - ZK/Raft"],
      [419, 1109, 303, 225, "Partitioned Commit Log"],
      [209, 1543, 321, 141, "Consumer Group: Push Fanout"],
      [611, 1543, 321, 141, "Consumer Group: Chat Delivery"],
      [611, 1893, 321, 97, "Recipient Client"],
      [209, 1893, 321, 141, "Mobile Push - APNs/FCM"],
    ],
    routes: [["Publish and deliver", [0, 1, 2, 5, 7, 8]], ["Push a notification", [2, 5, 6, 9]]]
  },
  281: {
    size: [2048, 1961],
    components: [
      [211, 26, 483, 146, "Client - US"],
      [816, 26, 483, 146, "Placement Service"],
      [1543, 26, 483, 146, "Client - EU"],
      [281, 485, 483, 211, "US-East Coordinator"],
      [1295, 485, 483, 211, "EU-West Coordinator"],
      [92, 1075, 482, 146, "Conflict Resolver"],
      [916, 1009, 483, 277, "Consensus Group: US+EU+APAC"],
      [326, 1599, 458, 338, "Regional Storage - EU"],
      [947, 1599, 458, 338, "Regional Storage - US"],
      [1526, 1599, 458, 338, "Regional Storage — APAC"],
    ],
    routes: [["Commit a US write", [0, 3, 6, 8]], ["Commit an EU write", [2, 4, 6, 7]], ["Resolve a conflict", [3, 5, 6]]]
  },
  288: {
    size: [870, 2048],
    components: [
      [334, 18, 269, 81, "Transaction"],
      [334, 166, 269, 81, "Auth Gateway"],
      [74, 421, 269, 81, "Scoring Service"],
      [78, 676, 268, 117, "Rules Engine / Blocklist"],
      [414, 694, 269, 81, "ML Model Server"],
      [416, 967, 268, 81, "Decision Service"],
      [416, 1222, 268, 80, "Txn Event Log"],
      [174, 1370, 268, 81, "Stream Processor"],
      [495, 1518, 269, 154, "Batch Feature/Model Training"],
      [262, 1881, 255, 151, "Feature Store - hot"],
    ],
    routes: [["Score a transaction", [0, 1, 2, 4, 5]], ["Refresh live features", [6, 7, 9]]]
  },
  295: {
    size: [1241, 2048],
    components: [
      [218, 18, 342, 103, "Uploader"],
      [218, 343, 342, 104, "Ingest Service"],
      [17, 533, 324, 239, "Raw Object Storage"],
      [428, 578, 341, 150, "Transcode Job Queue"],
      [428, 859, 341, 149, "Transcoding Worker Fleet"],
      [227, 1231, 324, 239, "Transcoded Object Storage"],
      [637, 1275, 342, 151, "HLS/DASH Manifest"],
      [428, 1556, 341, 104, "CDN Origin"],
      [871, 1556, 342, 104, "Viewer"],
      [529, 1882, 342, 150, "CDN Edge - Regional"],
    ],
    routes: [["Upload and transcode", [0, 1, 3, 4, 5, 7]], ["Play a video", [8, 9, 7, 9, 8]]]
  },
  302: {
    size: [1295, 2048],
    components: [
      [287, 19, 355, 108, "Client SDK"],
      [287, 216, 355, 156, "Load Balancer / Gateway"],
      [287, 461, 355, 107, "API / Proxy Layer"],
      [64, 658, 356, 204, "Metadata Service sharded, Raft-replicated"],
      [667, 706, 355, 107, "Chunking Service"],
      [18, 952, 337, 297, "Metadata Store — KV / B-tree, sharded"],
      [444, 1022, 356, 156, "Heartbeat & Replica Monitor"],
      [495, 1338, 356, 156, "Block Placement Engine"],
      [34, 1583, 355, 108, "DataNode Rack A"],
      [479, 1583, 355, 108, "DataNode Rack B"],
      [924, 1583, 355, 108, "DataNode Rack C"],
      [647, 1826, 355, 205, "Background Erasure-Coding + Compaction Job"],
    ],
    routes: [["Write distributed blocks", [0, 1, 2, 4, 7, 8]], ["Write file metadata", [0, 1, 2, 3, 5]]]
  },
  309: {
    size: [1373, 2048],
    components: [
      [485, 25, 405, 177, "Event Ingestion Kafka"],
      [949, 304, 406, 178, "Batch Training Pipeline"],
      [428, 359, 406, 123, "Client App"],
      [959, 584, 385, 227, "Model Store"],
      [428, 654, 406, 122, "Recs API Gateway"],
      [20, 987, 406, 178, "Stream Processor Flink"],
      [643, 914, 406, 288, "Candidate Generation CF + Two-Tower Retrieval"],
      [324, 1357, 385, 283, "ANN Index — vector search"],
      [811, 1383, 406, 177, "Ranking Service heavy DNN model"],
      [299, 1742, 385, 283, "Online Feature Store"],
    ],
    routes: [["Serve recommendations", [2, 4, 6, 7, 8]], ["Refresh streaming features", [0, 5, 9]]]
  },
  316: {
    size: [758, 2048],
    components: [
      [20, 17, 322, 98, "Incoming Request"],
      [20, 196, 322, 143, "Service / API Gateway"],
      [389, 421, 322, 98, "Config Service"],
      [66, 601, 321, 187, "Local Rate Limiter in-process + local Redis"],
      [66, 870, 321, 187, "Async Counter Sync batched deltas"],
      [264, 1139, 305, 316, "Global Counter Store — Redis Cluster, per-region"],
      [256, 1537, 322, 142, "Cross-Region Replicator"],
      [49, 1761, 305, 272, "Global Counter Store Region B"],
      [435, 1761, 305, 272, "Global Counter Store Region C"],
    ],
    routes: [["Check a local quota", [0, 1, 3]], ["Synchronize counters", [3, 4, 5, 6, 7]]]
  },
  324: {
    size: [2048, 1795],
    components: [
      [1256, 20, 394, 119, "Publisher / SSP"],
      [1256, 239, 394, 119, "Ad Exchange"],
      [515, 458, 394, 227, "Candidate Selection + Targeting Filter"],
      [1505, 485, 524, 173, "Event Log — impression/click/conversion", "The event log captures impressions, clicks, and conversions for downstream fraud checks and reconciliation."],
      [515, 785, 394, 173, "Bid Request Fan-out"],
      [1570, 785, 395, 173, "Async Fraud/IVT Detection"],
      [21, 1085, 394, 119, "DSP Bidder 1"],
      [515, 1085, 394, 119, "DSP Bidder 2"],
      [1009, 1085, 394, 119, "DSP Bidder N"],
      [1570, 1058, 395, 173, "Billing Reconciliation"],
      [515, 1331, 394, 173, "Auction Resolver 2nd-price clearing"],
      [885, 1604, 395, 173, "Budget Pacing Check"],
    ],
    routes: [["Run an ad auction", [0, 1, 2, 4, 7, 10, 11, 1, 0]], ["Reconcile billing", [1, 3, 5, 9]]]
  },
  331: {
    size: [2048, 1665],
    components: [
      [692, 18, 314, 95, "Client"],
      [692, 317, 314, 95, "Leader Node"],
      [1719, 573, 315, 137, "Commit once quorum acked"],
      [613, 804, 314, 94, "Follower 1"],
      [1719, 789, 315, 138, "Apply to State Machine"],
      [613, 1131, 314, 138, "Becomes Candidate"],
      [108, 1554, 314, 95, "Follower 2"],
      [502, 1554, 314, 95, "New Leader"],
      [979, 1554, 315, 95, "Follower 3"],
      [1373, 1554, 314, 95, "Follower 4"],
    ],
    routes: [["Commit with quorum", [0, 1, 3, 1, 2, 4]], ["Elect a new leader", [1, 5, 7]]]
  },
  338: {
    size: [1079, 2048],
    components: [
      [463, 20, 405, 178, "Control Plane Purge API + Config"],
      [463, 462, 405, 178, "Global Pub/Sub Bus"],
      [336, 742, 405, 233, "Edge PoP Cache + Reverse Proxy"],
      [149, 1319, 405, 122, "Client"],
      [656, 1291, 404, 178, "Regional Origin Shield"],
      [21, 1572, 405, 178, "Anycast DNS / GSLB"],
      [656, 1852, 404, 178, "Origin / Object Store"],
    ],
    routes: [["Serve an origin miss", [3, 5, 2, 4, 6, 4, 2, 3]], ["Serve an edge hit", [3, 5, 2, 3]], ["Purge a cached asset", [0, 1, 2]]]
  },
  344: {
    size: [2048, 1306],
    components: [
      [1061, 21, 415, 125, "Client"],
      [1061, 251, 415, 126, "Saga Orchestrator"],
      [22, 562, 415, 182, "Order Service + Outbox"],
      [542, 562, 414, 182, "Payment Service + Outbox"],
      [1061, 562, 415, 182, "Inventory Service + Outbox"],
      [1581, 536, 393, 233, "Saga State Store"],
      [542, 874, 414, 183, "Outbox Relay / CDC"],
      [1180, 1161, 415, 126, "Event Bus / Kafka"],
    ],
    routes: [["Run a saga", [0, 1, 2, 6, 7, 1, 3, 6, 7, 1, 4]], ["Track saga state", [0, 1, 5]]]
  },
  350: {
    size: [1860, 2048],
    components: [
      [351, 26, 515, 156, "Client"],
      [351, 312, 515, 227, "API Gateway Tenant Resolver"],
      [27, 669, 517, 368, "Tenant-Aware Cache — key = tenant_id + resource"],
      [674, 740, 515, 226, "Quota / Rate Limiter"],
      [674, 1215, 515, 155, "Tenant Router"],
      [1319, 1168, 516, 226, "Schema Migration Service"],
      [613, 1592, 489, 362, "Shared DB Pool — tenant_id column"],
      [1337, 1592, 489, 432, "Dedicated DB per enterprise tenant"],
    ],
    routes: [["Route a tenant request", [0, 1, 3, 4, 6]], ["Route a dedicated tenant", [0, 1, 3, 4, 7]]]
  },
  356: {
    size: [1308, 2048],
    components: [
      [150, 27, 499, 150, "Client A"],
      [775, 27, 499, 150, "Client B"],
      [637, 303, 499, 218, "WebSocket Gateway"],
      [637, 647, 499, 287, "Board Room Server CRDT merge"],
      [25, 1060, 499, 150, "Presence Service"],
      [650, 1060, 473, 280, "Op Log Store"],
      [786, 1466, 500, 151, "Snapshot Service"],
      [800, 1743, 473, 280, "Snapshot Store"],
    ],
    routes: [["Persist board edits", [0, 2, 3, 5, 6, 7]], ["Broadcast presence", [0, 2, 3, 4]]]
  },
  363: {
    size: [2048, 489],
    components: [
      [1085, 14, 260, 193, "Identity DB CP, primary region"],
      [362, 185, 274, 83, "Global LB"],
      [705, 166, 275, 121, "Auth Service region-local"],
      [19, 295, 274, 84, "Client"],
      [1085, 299, 274, 83, "Revocation Bus"],
      [1771, 234, 260, 193, "Session Store replicated"],
      [1428, 318, 274, 121, "Token Validator local, stateless"],
      [705, 356, 275, 121, "Any Resource Service"],
    ],
    routes: [["Sign in", [3, 1, 2, 0]], ["Check a resource token", [3, 7, 6, 5]], ["Propagate revocation", [2, 4, 6]]]
  },
  369: {
    size: [2048, 719],
    components: [
      [17, 53, 331, 100, "Client / API"],
      [432, 53, 331, 100, "Scheduler API"],
      [890, 18, 314, 231, "DAG Metadata Store"],
      [890, 333, 331, 99, "Task Queue"],
      [432, 390, 331, 190, "Scheduler Leader elected via lock service"],
      [1304, 492, 332, 100, "Worker Pool"],
      [1719, 427, 314, 231, "Execution History Store"],
      [890, 515, 331, 145, "Lock Service etcd/ZooKeeper"],
    ],
    routes: [["Dispatch a scheduled job", [0, 1, 2, 4, 3, 5, 6]], ["Elect the scheduler", [7, 4]]]
  },
  375: {
    size: [1052, 2048],
    components: [
      [481, 16, 324, 99, "OLTP DBs"],
      [132, 196, 324, 98, "Event Producers"],
      [306, 398, 325, 98, "Kafka / Event Bus"],
      [713, 376, 324, 143, "Batch Files — S3/SFTP"],
      [17, 600, 307, 228, "Metastore / Iceberg Catalog"],
      [666, 629, 324, 142, "Bronze Landing Zone"],
      [213, 910, 325, 142, "Stream Processor Flink"],
      [213, 1134, 325, 142, "Silver Tables Parquet/Iceberg"],
      [213, 1487, 325, 98, "Gold Marts"],
      [78, 1667, 324, 142, "Query Engine Trino/Presto"],
      [78, 1891, 324, 143, "BI Tools / Dashboards"],
    ],
    routes: [["Process streaming data", [1, 2, 6, 7, 8, 9, 10]], ["Land batch data", [3, 5, 7, 8]]]
  },
  381: {
    size: [1018, 2048],
    components: [
      [221, 23, 347, 104, "User"],
      [221, 214, 347, 105, "CDN / Edge Cache"],
      [221, 406, 347, 151, "Waiting Room Service"],
      [656, 644, 347, 152, "Auto-Scaler / Pre-warm"],
      [271, 883, 347, 104, "API Gateway"],
      [221, 1074, 347, 104, "Order Service"],
      [656, 1074, 347, 104, "Inventory Service"],
      [221, 1310, 347, 151, "Order Queue Kafka"],
      [665, 1265, 329, 242, "Redis Atomic Counters"],
      [221, 1594, 347, 151, "Async Order Workers"],
      [434, 1832, 347, 104, "Payment Gateway"],
      [18, 1832, 328, 195, "Order DB"],
    ],
    routes: [["Admit a buyer", [0, 1, 2, 4, 5, 7, 9, 10, 11]], ["Check inventory", [0, 1, 2, 4, 5, 6, 8]]]
  },
  387: {
    size: [852, 2048],
    components: [
      [21, 18, 361, 110, "Service A+ SDK"],
      [473, 18, 360, 110, "Service B + SDK"],
      [247, 220, 360, 159, "Local Agent/Sidecar"],
      [247, 471, 360, 109, "Trace Collector"],
      [247, 672, 360, 159, "Tail-Based Sampler"],
      [247, 923, 360, 109, "Kafka Buffer"],
      [247, 1124, 360, 109, "Span Indexer"],
      [256, 1325, 342, 254, "Columnar Trace Store"],
      [21, 1696, 361, 110, "Trace Query API"],
      [473, 1671, 360, 159, "Log/Metrics Correlation"],
      [21, 1922, 361, 110, "Tracing UI"],
    ],
    routes: [["Collect and query a trace", [0, 2, 3, 4, 5, 6, 7, 8, 10]]]
  },
  393: {
    size: [1370, 2048],
    components: [
      [416, 21, 414, 125, "Attack Traffic"],
      [935, 21, 414, 125, "Legit Users"],
      [709, 251, 414, 183, "Anycast Edge PoPs"],
      [424, 538, 414, 183, "Real-Time Anomaly Detector"],
      [905, 825, 414, 240, "Rate Limit / CAPTCHA / PoW Ladder"],
      [23, 825, 392, 291, "Flow Telemetry Store"],
      [454, 1221, 414, 182, "BGP Diversion Controller"],
      [454, 1508, 414, 126, "Scrubbing Center"],
      [454, 1904, 414, 125, "Origin Servers"],
    ],
    routes: [["Rate control at the edge", [0, 2, 3, 4, 2]], ["Divert traffic for scrubbing", [0, 2, 3, 6, 7, 8]]]
  },
  399: {
    size: [1092, 2048],
    components: [
      [450, 18, 348, 105, "Admin/PM"],
      [450, 349, 348, 105, "Flag Control Plane"],
      [137, 542, 330, 196, "Config Store"],
      [128, 826, 348, 153, "Config CDN/Pub-Sub"],
      [128, 1067, 348, 152, "Local SDK Cache in App"],
      [554, 1307, 348, 153, "Exposure Event Queue"],
      [128, 1617, 348, 105, "Local Evaluation"],
      [563, 1548, 330, 243, "Metrics Warehouse"],
      [18, 1879, 348, 153, "Application Request"],
      [663, 1879, 348, 153, "Stats/Guardrail Engine"],
    ],
    routes: [["Evaluate a flag", [8, 4, 6, 8]], ["Publish configuration", [0, 1, 2, 3, 4]], ["Measure exposure", [4, 5, 7, 9]]]
  },
  406: {
    size: [1227, 2048],
    components: [
      [303, 18, 325, 143, "Crawler / Ingest Feed"],
      [303, 243, 325, 143, "Tokenizer & Analyzer"],
      [303, 468, 325, 142, "Shard Router - hash by term/doc"],
      [303, 693, 325, 142, "Shard Builder: In-Memory Segment"],
      [311, 1047, 309, 228, "Immutable Segment Files", "Immutable segments hold indexed terms and postings. Queries read them while background workers compact them."],
      [887, 1399, 326, 99, "Query"],
      [595, 1591, 325, 98, "Query Aggregator"],
      [91, 1579, 325, 143, "Segment Merger / Compactor"],
      [595, 1934, 325, 98, "Search Results"],
    ],
    routes: [["Index a document", [0, 1, 2, 3, 4]], ["Search the index", [5, 6, 4, 6, 8]], ["Merge segments", [4, 7, 4]]]
  },
};
