'use strict';

// Task, read, record, key, signal, traffic unit, burst, invariant, edge case,
// dependency failure, retry identity, design alternative, state change, and example peak.
const interviewProfiles = [
  'creating a short link|opening a short link|URL mapping|short code|redirect p99 latency|redirects|one alias goes viral|one short code has one active destination|a custom alias is already taken|the mapping store is unreachable|link creation request ID|direct database lookups|an owner changes a destination|100,000',
  'scheduling a notification|checking delivery status|delivery attempt|recipient ID|transactional delivery delay|notification requests|a bulk campaign lands during an OTP rush|a retry does not unintentionally send a second notification|a user opts out after enqueue|one SMS provider stops responding|message and channel ID|a shared delivery queue|a provider reports delivery out of order|25,000',
  'publishing a paste|opening a paste|paste metadata record|paste code|public read p99 latency|paste fetches|a public paste is shared widely|private or expired content remains inaccessible|a paste exceeds the inline size limit|object storage returns errors|paste creation request ID|storing all paste bodies in one database|a publisher deletes a cached paste|12,000',
  'admitting an API request|checking remaining quota|token bucket state|caller and route|rate decision p99 latency|quota checks|one tenant sends a sudden burst|each admitted request consumes its allotted quota|a request arrives at a refill boundary|the shared bucket store is unreachable|request or admission ID|a fixed-window counter|a tenant’s quota changes midway through a window|180,000',
  'checking out a copy|searching a catalog|loan record|physical copy ID|checkout conflict rate|catalog searches|a new release generates concurrent reservations|one physical copy has at most one active loan|a hold expires during checkout|the catalog index is stale|checkout attempt ID|a single centralized lending database|a borrowed copy is returned at a different branch|3,000',
  'assigning a parking spot|checking available spots|spot reservation|garage ID|entry gate assignment time|spot availability checks|several event venues empty at once|two active tickets do not claim the same spot|an accessible spot is the only eligible spot left|a garage loses connectivity|gate entry request ID|a city-wide central allocator|a sensor reports that a claimed spot is empty|2,000',
  'booking a stay|searching room availability|room-night reservation|hotel and stay date|booking confirmation latency|availability searches|many guests search a popular holiday weekend|each room-night is reserved within its capacity|a payment succeeds after its hold expires|the payment processor times out|booking attempt ID|booking directly from a search-index snapshot|a room changes out of service during a hold|28,000',
  'casting a vote|reading a poll tally|vote record|poll and voter|tally freshness|vote requests|one poll goes viral|a voter gets at most one effective vote per poll|a vote arrives as the poll closes|the live result stream disconnects|poll and voter ID|a single exact shared tally|a poll closes while votes are still being processed|35,000',
  'publishing an event|replaying a subscription|log record|ordering key|oldest consumer offset lag|published events|one topic partition gets a disproportionate share|events with the same ordering key preserve order|a subscriber is older than the retention window|a partition leader disappears|producer ID and sequence|a single ordered global log|a consumer group rebalances during replay|150,000',
  'incrementing a counter|reading an aggregate|counter shard|logical counter ID|aggregate freshness|counter increments|a celebrity post begins getting likes|a retried increment has the intended effect once|the shard count increases mid-day|one counter shard is unavailable|increment event ID|one counter row per key|the number of write shards changes|90,000',
  'submitting code for judging|fetching a verdict|submission record|challenge or contest ID|queue time to verdict|code submissions|a timed contest ends and submissions peak|a verdict reflects the selected test and problem version|a submission reaches a resource limit|a runner becomes unavailable before recording a verdict|submission ID|running submissions in API processes|a test suite is corrected after a contest|1,200',
  'requesting a model response|loading conversation history|conversation message|conversation ID|time to first token|generation requests|long prompts briefly dominate the queue|messages stay associated with the correct conversation and turn|a client disconnects midway through streaming|an inference pool loses capacity|conversation and turn ID|blocking generation without streaming|a model rolls out while conversations are active|18,000',
  'answering a support question|retrieving authorized evidence|retrieved document passage|tenant and document ID|unsupported-answer rate|support queries|a service outage floods support chat|responses use only evidence the customer may access|no passage supports the answer|the knowledge index becomes unreachable|conversation and turn ID|sending every question to the model without retrieval|a policy article is replaced|9,000',
  'planning a route|fetching map tiles|traffic observation|road segment ID|route query p99 latency|route queries|commuters reroute around a closure|routing respects known turn restrictions and closures|a requested location is off the road network|live traffic updates stop arriving|route request ID|a single unpartitioned graph search|a previously open road closes|18,000',
  'posting a business review|searching nearby businesses|business profile|geo cell|nearby-search latency|nearby searches|many users search a dense downtown area|published reviews remain associated with the intended business|a business sits just outside the requested radius|the geo index is temporarily stale|review submission ID|scanning the business database by distance|a business moves to a new address|12,000',
  'scheduling a recurring job|checking run status|scheduled occurrence|schedule ID|dispatch delay|job dispatches|many cron schedules become due together|one logical occurrence is identified by schedule and intended time|a clock moves across a daylight-saving boundary|a scheduler instance loses its lease|schedule and occurrence time|an in-memory timer per schedule|an operator edits a schedule just before it fires|40,000',
  'recording a shared expense|reading balances|ledger entry|group ID|time for balances to reflect a ledger entry|balance reads|a trip group uploads many receipts at once|debits and credits balance in minor units|amounts do not split evenly|balance projection falls behind the ledger|expense or settlement ID|overwriting the derived balances directly|a settled expense is corrected|6,000',
  'writing a key and TTL|reading a key|key-value record|key hash|get p99 latency|key operations|hot keys concentrate on a single node|expiry and eviction follow the promised semantics|a key expires during an update|a primary process restarts unexpectedly|conditional write or command ID|a single process without replication|the configured memory limit is lowered|450,000',
  'submitting an answer|checking quiz results|quiz attempt|attempt ID|answer submission p99 latency|answer submissions|many contestants submit just before the deadline|late responses cannot change a finalized attempt|a submission arrives as the deadline passes|the grading queue falls behind|attempt and question ID|client-side deadline enforcement|a quiz is edited while attempts are active|12,000',
  'queuing a URL for crawl|retrieving crawled content|crawl frontier entry|host|host politeness violation rate|fetches|a seed generates many URLs on one host|fetching obeys host-level scheduling limits|a canonicalized URL has already been seen|a host repeatedly returns 429|canonical URL and crawl generation|a global FIFO frontier|a host’s robots policy changes|20,000',
  'submitting a score|reading top ranks|score event|season and leaderboard|rank freshness|score submissions|a tournament final causes a write burst|score retries do not inflate totals|players tie across a pagination boundary|the ranking index falls behind accepted scores|score event ID|sorting raw scores on every read|the scoring rules change for a new season|60,000',
  'checking out a cart|reading cart contents|checkout attempt|cart or SKU ID|checkout success rate|cart operations|a popular item sells out during a sale|paid orders cannot oversell authoritative stock|the displayed price changes before checkout|the payment result is unknown|checkout idempotency key|holding complete stock as soon as a cart is edited|a guest cart merges into a signed-in cart|40,000',
  'publishing a suggestion update|fetching prefix suggestions|ranked prefix entry|prefix|suggestion p99 latency|prefix queries|most clients type the same popular prefix|the same bounded result contract applies to a prefix|one character matches millions of candidates|a new index version fails to load|index version and source ID|ranking every candidate on each keystroke|a blocked query must disappear from suggestions|180,000',
  'publishing a post|loading an unranked feed|timeline entry|author or viewer ID|post visibility delay|feed reads|an author with millions of followers posts|durable posts remain available to eligible followers|a user unfollows an author mid-pagination|fan-out workers lose capacity|post and viewer ID|fan-out on write for every author|a previously visible post is deleted|130,000',
  'uploading and finalizing a file|downloading a file|upload session|file ID|upload completion rate|part uploads|many users upload large files concurrently|a finalized object is visible only when all parts are valid|the client reconnects after its upload session expires|object storage returns intermittent failures|session and part number|proxying all bytes through web servers|an upload part is retried with different bytes|25,000',
  'placing a food order|tracking a delivery|order state record|order ID|order acceptance latency|order status requests|dinner demand surges in one city|durable order transitions follow the allowed state machine|a restaurant rejects an authorized order|the courier-location stream falls behind|order submission ID|one synchronous workflow for all participants|a courier is reassigned during delivery|16,000',
  'matching a ride|fetching nearby driver availability|trip assignment|region and driver ID|time to first driver offer|ride requests|a concert ends and riders request pickup together|an accepting driver is assigned to at most one active trip|two matching workers offer different trips to one driver|the location index misses recent updates|ride request ID|polling all nearby drivers centrally|a driver goes offline after accepting|18,000',
  'writing or invalidating a cache entry|reading a cached value|cache entry|hashed cache key|origin requests per second|cache lookups|a cache node fails during peak traffic|cache loss does not destroy authoritative data|many concurrent requests miss the same key|an origin read times out|cache key and data version|modulo hashing over all cache nodes|a node joins the cache ring|800,000',
  'sending a channel message|loading missed messages|message record|channel ID|send-to-delivery latency|chat messages|a busy room generates many slow clients|acknowledged messages can be replayed after reconnect|the client retries after an ambiguous send timeout|a WebSocket gateway restarts|client message ID|polling for every new message|a recipient joins on a second device|80,000',
  'publishing a cacheable object|fetching it from an edge location|cached object|cache key|edge hit ratio|edge requests|many regions miss a newly published object|responses respect the configured cache key and freshness rules|an origin response varies by authentication state|the origin shield stops responding|asset version and cache key|having every point of presence fetch the origin independently|an object expires during peak load|900,000',
  'authorizing a payment|checking the payment state|payment attempt|merchant and payment ID|unknown processor outcomes|payment requests|a processor degrades during checkout peak|a retry cannot charge the same payment twice|a payment authorization times out with no final status|the processor adapter loses its connection|merchant idempotency key|synchronous charging without reconciliation|a duplicate processor webhook arrives|25,000',
  'holding a seat and confirming the purchase|reading seat availability|seat hold|show and seat ID|hold conflict rate|seat availability queries|a popular event opens sales at a single instant|one seat is sold at most once per show|a payment completes after its hold expires|a lock service instance crashes|hold or purchase request ID|confirming purchases without a seat hold|a reservation expires while the buyer is in checkout|75,000',
  'reserving warehouse stock|checking SKU availability|stock movement|warehouse and SKU|inventory reconciliation lag|inventory reads|several channels sell the same scarce SKU|available stock accounts for active reservations|a stock release arrives twice|an availability projector falls behind|reservation or movement ID|one unrestricted counter per SKU|a shipment moves stock between warehouses|50,000',
  'admitting an API call|resolving tenant policy|quota decision record|tenant and route|upstream saturation rate|incoming API calls|one upstream starts returning slow responses|unadmitted calls do not enter the upstream path|tenant credentials are valid but its request exceeds quota|the policy store is temporarily unreachable|request correlation ID|charging quota after upstream execution|a route changes admission policy during a deploy|220,000',
  'enqueuing a background task|checking task status|task attempt|task queue or tenant|oldest unprocessed task age|task submissions|one customer enqueues a large batch|a retry does not incorrectly reapply a task effect|a worker finishes just after its lease expires|the broker becomes unavailable|task ID or side-effect key|synchronous background work in the request path|a poison task runs repeatedly|110,000',
  'ingesting service logs|searching indexed events|log event|service and time bucket|ingestion-to-search lag|log events|an incident triggers a fleet-wide logging spike|backpressure does not undermine application availability|a log record exceeds its size budget|indexing throughput collapses|event ID or stream offset|indexing every field synchronously|retention changes for a service|500,000',
  'applying a collaborative edit|opening document state|edit operation|document ID|operation propagation latency|editing operations|many users edit one large document|replicas converge after receiving the same operations|an offline editor returns with an outdated document revision|a document sync gateway disconnects|operation ID and document version|overwriting the document on each keystroke|two users insert at the same location|55,000',
  'publishing a tweet|loading the home timeline|timeline entry|author or viewer ID|first-page timeline p99|timeline reads|a celebrity posts to a large following|the feed can merge pushed and pulled posts without duplicates|an author crosses the fan-out threshold|the materialized timeline cache is unavailable|tweet and viewer ID|precomputing every follower timeline|a celebrity tweet is deleted|210,000',
  'uploading a photo|loading a media feed|media rendition|photo ID|time until media is ready|media fetches|new uploads and media views spike in one region|published references point to ready and authorized media|a rendition fails while the original upload succeeds|transcoding queues fall behind|photo ID and rendition profile|serving original photo bytes on every feed view|a creator deletes a published image|270,000',
  'minting a unique ID|finding the worker lease owner|worker lease|worker ID|ID allocation p99 latency|ID allocations|one worker exhausts its sequence in one timestamp tick|active workers cannot emit duplicate IDs|a node clock moves backwards|worker coordination becomes unavailable|worker lease and sequence|one central auto-increment sequence|a worker ID is returned and reused|450,000',
  'scheduling distributed crawls|retrieving fetched documents|normalized URL record|host owner|crawl freshness|URL discoveries|one host produces an enormous link graph|host ownership and politeness limits stay bounded across workers|a dedup filter reports a false positive|one frontier partition loses its leader|normalized URL and snapshot|a single exact URL set and FIFO queue|frontier ownership shifts during rebalancing|140,000',
  'issuing an access token|authorizing a resource request|token or session record|account or session ID|revocation propagation time|token validations|many clients refresh at the same moment|tokens are accepted only for their intended audience and scope|a token has expired while a client is offline|the identity provider cannot refresh sessions|authorization attempt or refresh token ID|checking every access token via a central session query|a user’s permissions are revoked|180,000',
  'ingesting a metric sample|querying a dashboard|time-series sample|series fingerprint|sample freshness|metric samples|an instrumentation change explodes label cardinality|series retain the intended label identity and timestamps|a sample arrives out of order|one ingestion partition becomes backlogged|series and sample timestamp|storing unbounded raw labels forever|a dashboard extends its time range to a year|900,000',
  'recording an ad click|querying campaign aggregates|click event|campaign ID and event date|reporting freshness|click events|one campaign becomes unexpectedly popular|duplicate click IDs do not inflate counts|a delayed click arrives after a watermark|the stream processor stops committing progress|click ID|aggregating by arrival time|a reported window receives late legitimate traffic|130,000',
  'updating a place index|finding nearby places|place record|geo cell|nearby search candidate count|proximity queries|a dense metro area causes high candidate fan-out|exact distance filtering respects the requested radius|a place lies across a cell boundary within the radius|some geo-index replicas are stale|place ID and index version|scanning all places for every request|a place moves across geo-cell boundaries|35,000',
  'deploying a build|checking rollout status|artifact record|project and environment|canary error rate|deployment events|many apps get releases during a coordinated rollout|production promotes the same immutable artifact that passed validation|a canary is healthy at first then degrades|the deployment controller stops with a partial rollout|artifact digest and deployment ID|rebuilding from a mutable branch at deploy time|a rollback starts while a rollout is still running|1,500',
  'acquiring a distributed lease|checking current ownership|lease grant|lock name|lock grant p99 latency|lock requests|many clients contend for one lock|the protected resource rejects obsolete fencing tokens|a former lease holder resumes after a long pause|the lock service loses quorum|lock request ID and fencing token|an expiring lock without fencing|a lease expires while a write is in flight|40,000',
  'publishing a durable message|replaying a partition log|partition log record|partition key|replication lag|message publishes|one partition receives most of the traffic|acknowledged messages meet their configured durability contract|a consumer falls behind retention|a partition leader fails before replication catches up|producer ID and message sequence|a single queue without partition-local ordering|a consumer group changes membership|250,000',
  'committing a regional write|reading a replicated record|record version|shard or entity ID|cross-region write p99 latency|database operations|traffic abruptly shifts to one region|the documented consistency guarantee holds during replication and failover|independent regions write conflicting values|a region is cut off from the replica group|mutation ID and record version|requiring a remote acknowledgement for every write|leadership moves to another region|150,000',
  'scoring a transaction|retrieving recent risk features|decision event|account or payment instrument ID|decision p99 latency|risk decisions|a sales event shifts normal traffic patterns|the serving decision stays inside the payment latency budget|a required signal is missing|the online feature store times out|transaction ID and model version|computing features by scanning history for every request|a new model is deployed during changing traffic|22,000',
  'transcoding a video upload|playing the next segment|video segment rendition|asset ID|rebuffering ratio|video segment requests|a live event attracts a large audience|the player selects compatible available renditions|throughput drops mid-segment|an edge region loses access to the current rendition|asset and segment rendition ID|serving one fixed bitrate|the player switches from Wi-Fi to mobile data|600,000',
  'writing a replicated block|reading a file|block metadata|file or block ID|time to restore redundancy|block operations|a rack failure triggers a repair surge|copies remain distributed across independent failure domains|the writer loses a reservation before committing metadata|a metadata leader fails|upload ID and block number|many same-rack copies with no independent failure domains|a storage node drains during a large write|120,000',
  'refreshing recommendation features|requesting recommendations|candidate or feature record|viewer ID|ranking p99 latency|recommendation requests|a new release produces many cold-start items|serving only ranks candidates eligible for the viewer|a new user has no interaction history|a feature service becomes unavailable|request or exposure ID|using the most expensive ranker across the full catalog|the online feature set and model version diverge|90,000',
  'allocating a regional quota budget|checking a regional allowance|regional quota lease|tenant and region|global quota overshoot|admission checks|demand moves rapidly from one region to another|regional allocations respect the global error tolerance|a region exhausts its share while others have spare quota|the global allocator is temporarily unreachable|lease generation and admission ID|a single cross-region counter on the request path|a region rejoins after a partition|300,000',
  'running an ad auction|reading its outcome|auction event|auction or campaign ID|auction timeout rate|ad requests|a popular event drives an impression spike|the winner meets eligibility and the response arrives by deadline|an eligible bidder replies after the cutoff|several bidders become slow|auction and bid ID|waiting for every bidder before choosing a winner|a campaign reaches its budget during an auction|250,000',
  'committing a replicated command|reading committed state|consensus log entry|replica group|time to elect a leader|replicated commands|one leader gets a sudden write burst|only quorum-backed entries can be committed|a former leader still receives writes during a partition|followers cannot form a quorum|client request ID and log term|electing a leader without a quorum|a new leader takes over with an uncommitted suffix|90,000',
  'publishing a cache purge|fetching an asset from an edge|invalidation event|asset version and cache key|purge propagation delay|edge requests|a wide purge makes many assets cold|immutable assets remain consistent with their versioned URLs|an edge misses an invalidation event|an origin shield reaches its capacity|purge event and asset version|overwriting a long-TTL asset under the same URL|a mutable asset must be removed globally|500,000',
  'advancing a saga step|checking workflow state|saga transition|saga ID|time to complete compensation|workflow events|many workflows retry the same stalled step|local updates and their outgoing events remain consistent|the step commits but its acknowledgement is lost|the outbox relay stops publishing events|saga and step ID|a distributed transaction holding all services open|a later saga action fails after earlier commits|40,000',
  'authorizing a tenant operation|reading tenant-scoped data|tenant resource record|tenant ID|per-tenant request p99|tenant requests|one large tenant consumes shared query capacity|a tenant cannot access another tenant’s data|a user belongs to several tenants with distinct roles|a noisy shard delays healthy tenants|tenant and operation ID|using one unscoped shared schema|one large tenant moves to a separate deployment|75,000',
  'applying a board edit|loading a collaborative board|board edit operation|room or object ID|edit propagation latency|board operations|many editors manipulate one object simultaneously|replicas converge on durable board objects|an offline editor updates a deleted object|the room gateway disconnects during edits|board operation ID|treating the newest full-board snapshot as the winner|one collaborator reconnects after a long gap|52,000',
  'refreshing a user session|validating a session|session record|account and session ID|cross-region revocation lag|session validations|many sessions refresh concurrently in one region|revocation is enforced within the promised propagation bound|a revoked session appears valid in another region|the revocation propagation channel slows|session and generation ID|long-lived self-contained sessions with no server checks|a compromised device is signed out remotely|220,000',
  'claiming a scheduled run|checking execution progress|scheduled run record|schedule partition|missed-run rate|due occurrences|hundreds of workflows are due on the hour|a scheduled occurrence has one stable logical identity|a scheduler resumes after missing several occurrence times|a due-run owner fails while work is leased|schedule ID and occurrence time|a singleton scheduler with local state|ownership of a schedule partition changes|52,000',
  'ingesting a data batch|querying published datasets|partition checkpoint|dataset and partition|event-to-query freshness|incoming data records|a large backfill competes with live data processing|replayed input cannot silently double-count published output|late records arrive after a partition was published|a processing checkpoint becomes inaccessible|source offset and batch ID|overwriting derived tables without retained raw input|a transformation needs a historical correction|950,000',
  'admitting buyers to a sale|checking remaining stock|reservation or admission record|sale and SKU|admission wait time|sale arrivals|buyers retry repeatedly as soon as a sale opens|checkout cannot sell more units than the inventory holds|an admission token expires during checkout|the authoritative stock ledger is unavailable|checkout or reservation ID|admitting every arrival directly to checkout|a reserved item is released back into stock|300,000',
  'propagating trace context|querying spans by trace ID|span|trace ID|collector-to-query delay|spans|a fleet incident multiplies trace volume|spans keep their causal trace and parent identity|an error arrives near the tail sampling deadline|the trace backend rejects writes|trace ID and span ID|uniform head-only sampling|a service starts emitting much larger span attributes|750,000',
  'classifying and mitigating abnormal traffic|serving legitimate requests at the edge|traffic observation|edge region or protected service|legitimate request success rate|edge requests|an abnormal traffic surge coincides with a real audience spike|mitigation preserves the legitimate availability target|normal traffic resembles a configured anomaly signature|one edge mitigation region is saturated|policy version and observation window|filtering only at the origin|false positives rise after a rule change|800,000',
  'publishing a flag change|evaluating a flag in an SDK|exposure event|experiment and stable user ID|kill-switch propagation time|flag evaluations|a large client fleet fetches config simultaneously|stable users retain consistent assignments within an experiment|an SDK loses access to the configuration service|flag propagation fails in one region|experiment assignment and exposure ID|randomizing a variant on every request|a kill switch disables a faulty rollout|700,000',
  'indexing a document update|serving a search request|index segment or tombstone|document or term shard|crawl-to-search freshness|indexing events|fresh documents arrive faster than segment merges can keep up|deleted documents are suppressed after the promised visibility delay|an older update arrives after a deletion|a shard stops accepting new segments|document ID and version|rewriting a mutable monolithic index for every change|a segment merge retires old postings|140,000',
];

function interviewRateChoices(peak) {
  const perMinute = Number(peak.replaceAll(',', ''));
  const format = new Intl.NumberFormat('en', {maximumFractionDigits: 1});
  return [60, 6, 3600, 1].map(divisor => `About ${format.format(perMinute / divisor)} per second.`);
}

function interviewQuestionGroups(topic) {
  const [task,read,record,key,signal,traffic,burst,invariant,edge,failure,retry,alternative,change,peak] =
    interviewProfiles[topic.id - 1].split('|');
  const [,entry,core,destination] = topic.flow;
  const title = topic.title;
  const pattern = topic.pattern;
  return [
    ['Requirements', [
      [`What does success mean when ${task} in ${title}?`, [
        `Acknowledge ${task} only when the promised effect is durable or the request is durably accepted. Return its actual state.`,
        'Acknowledge as complete once a gateway copies the request into process memory.',
        'Wait for all optional analytics and cache refreshes, even if the core operation has already committed.',
        'Use the same response for an accepted operation, a rejected operation, and a failed operation.'
      ]],
      [`When ${read}, what information must be returned and how fresh must it be?`, [
        `For ${read}, return the requested state and its freshness or completeness when it affects the caller’s decision.`,
        'Return only an operation ID, and require a separate request to discover whether any result exists.',
        'Return the freshest value found on any cache, even if it belongs to a different caller or version.',
        'Always wait for every region to synchronize before returning any read.'
      ]],
      [`What system guarantee would you write down to ensure ${invariant}?`, [
        `Make “${invariant}” an explicit invariant and enforce it at the authoritative transition or consistency boundary.`,
        'Describe the guarantee in the interface documentation and reconcile any violations at the end of the day.',
        'Enforce the guarantee through the front end and trust internal clients to follow the same rules.',
        'Update an asynchronously replicated reporting view first and treat it as the coordination point.'
      ]],
      [`What service-level objective would you set for ${signal}?`, [
        `Set a threshold and time window for ${signal}, specify how it is measured, and tie the allowed misses to the user experience.`,
        'Average the metric over the lifetime of the service so temporary spikes have little influence.',
        'Measure only the fastest successful requests to establish a target the service can always meet.',
        'Set the same numeric target for every tier regardless of the metric or the request path.'
      ]],
      [`How should the system behave when ${edge}?`, [
        `Define the valid outcomes when ${edge}. Return the precise result, keep any committed state consistent, and show the supported next action.`,
        'Return success and let a scheduled reconciliation job decide whether the user should be notified.',
        'Treat the case as a transient crash and retry indefinitely without exposing its state.',
        'Accept the request into a separate path that skips the normal validation rules.'
      ]],
      [`Which permissions do you need for ${task} and ${read}?`, [
        `Authorize both ${task} and ${read} against the caller and resource scope. Recheck on sensitive actions when credentials or grants can change.`,
        'Check identity when a session starts and assume all operations in that session are allowed.',
        'Authorize writes while allowing reads for anyone who can guess the resource key.',
        'Let clients declare their required permissions and trust the values in their requests.'
      ]],
      [topic.question, [topic.answer, ...topic.distractors, 'Make every downstream dependency synchronous to simplify coordination.']],
    ]],
    ['Estimates', [
      [`Assume a peak of ${peak} ${traffic} per minute. What is the design rate per second?`, interviewRateChoices(peak)],
      [`How would you estimate storage for each ${record} and its indexes?`, [
        `Estimate retained ${record} bytes plus index overhead, multiply by record count, and then account for replicas and operational headroom.`,
        'Multiply peak requests per second by average record size and use that number directly as disk capacity.',
        'Use the serialized body size alone because indexes and replication affect throughput only.',
        'Size the database from the number of active clients, with no assumption about retention or record size.'
      ]],
      [`Which dimensions of ${traffic} are likely to skew by ${key}?`, [
        `Measure ${traffic} by ${key}. A key carrying 10% of total traffic adds at least that share to its owner before other keys are counted.`,
        'Divide the total rate equally among partitions even if one key accounts for a large share.',
        'Use the median request latency as a direct measure of the busiest key’s traffic rate.',
        'Assume adding replicas reduces the write demand from that key equally on all replicas.'
      ]],
      [`How would you estimate resource demand for ${task} versus ${read}?`, [
        `Measure ${task} and ${read} separately. Multiply each arrival rate by its measured CPU, I/O, and downstream work per operation.`,
        'Use one blended latency average as both the CPU and I/O estimate for all requests.',
        'Size both paths from whichever operation has the larger request body.',
        'Assume both paths need the same number of instances whenever they share an API.'
      ]],
      [`What is the peak bandwidth cost of ${traffic} as payload sizes grow?`, [
        `Multiply peak ${traffic} per second by bytes transferred per operation, then include protocol overhead and any fan-out across links.`,
        'Use average payload size as the bandwidth estimate without converting it to a rate.',
        'Use the number of requests per minute as the number of bytes per second.',
        'Estimate peak bandwidth from the compressed archive size stored on disk.'
      ]],
      [`How would you estimate concurrent work at ${core} from arrival rate and time in system?`, [
        `Multiply the arrival rate at ${core} by the average time an operation spends there. At the same rate, 3× the time implies about 3× the in-flight work in steady state.`,
        'Divide the arrival rate by service time. Longer processing reduces the number in flight.',
        'Use the arrival rate alone because latency has no effect on work in flight.',
        'Use peak CPU utilization as the number of in-flight requests without measuring arrival or time.'
      ]],
      [`Suppose ${burst}. Where would you measure saturation first?`, [
        `During the burst, compare utilization, queue depth, and latency across partitions. See whether the hottest ${key} explains the saturation.`,
        'Start with the system-wide CPU average; it identifies both individual hot keys and queue backlogs.',
        'Measure disk size per node and use the largest disk as evidence of the busiest partition.',
        'Load-test only evenly distributed keys and infer that any production burst must behave the same way.'
      ]],
    ]],
    ['API & data contract', [
      [`Design the API or command for ${task}. What must the caller provide?`, [
        `Accept the inputs needed for ${task}, including the resource identity and a retry identity where needed. Validate them and return a server-owned ID or status.`,
        'Let the caller supply the final internal state and commit it without checking transitions.',
        'Put all inputs in an untyped object and let every downstream consumer decide which fields are required.',
        'Generate a different request identity every time a caller retries the same operation.'
      ]],
      [`Design the interface for ${read}. What fields belong in the response?`, [
        `For ${read}, return stable IDs, the requested data, and relevant freshness, completeness, or pagination metadata.`,
        'Return an entire internal database row, including fields unrelated to the caller’s request.',
        'Return an empty success response during an upstream failure so clients see uniform results.',
        'Use different response fields for the same query depending on which replica serves it.'
      ]],
      [`Would ${retry} be enough to identify retries when ${task}?`, [
        `Scope the ${retry} to the logical operation, persist the original outcome, and reject changed input for the same identity.`,
        'Use the retry timestamp so each network attempt gets a separate identity.',
        'Compare request sizes and treat all requests of the same size as duplicates.',
        'Store the identity only in the caller’s local cache after it receives a successful response.'
      ]],
      [`What should the API return when ${edge}?`, [
        `When ${edge}, return a documented outcome that distinguishes a domain conflict or invalid request from a retryable dependency problem.`,
        'Return a generic internal error and ask the caller to retry regardless of the cause.',
        'Return success and place the reason for rejection in server logs only.',
        'Use a timeout for all rejected requests so clients cannot distinguish different outcomes.'
      ]],
      [`What fields, timestamps, and version information belong in the ${record}?`, [
        `Define a stable identity, the required domain fields for the ${record}, relevant timestamps, and a version for concurrent updates. Index known access patterns.`,
        'Use the current timestamp as the sole identifier and index only when production searches become slow.',
        'Store every field from the request unvalidated and index all fields equally.',
        'Use the row’s position in a list as both its durable ID and its version.'
      ]],
      [`When ${change}, how would your contract let a client discover the new state?`, [
        `Expose a documented read or event contract for the new state, with an identity and version so clients can reconcile delayed or reordered updates.`,
        'Publish an event with no version and assume every client observes updates in order.',
        'Change the response structure immediately and let older clients infer its meaning.',
        'Require all clients to refresh their local state on every unrelated request.'
      ]],
      [`Where should a caller supply or discover the ${key}?`, [
        `Carry the ${key} explicitly or derive it on the server, and authorize accesses to the resolved resource even when its key is known.`,
        'Treat the secrecy of the key as sufficient access control.',
        'Allow clients to choose the internal partition and trust that ownership is appropriate.',
        'Attach the current server IP as the identifier so every client can locate the resource.'
      ]],
      [`How would you version the API used for ${task} while existing clients remain deployed?`, [
        `Use additive changes or an explicitly versioned contract for ${task}. Test old and new clients during a staged rollout.`,
        'Rename a required field in place and ask all clients to upgrade at the same moment.',
        'Reuse an existing field for a different meaning whenever the type is unchanged.',
        'Test the newest client only because older versions can infer the new semantics.'
      ]],
    ]],
    ['Architecture', [
      [`Trace the path for ${task} through ${entry}, ${core}, and ${destination}.`, [
        `Validate at ${entry}, perform correctness-critical work at ${core}, and commit or hand off according to the contract before responding.`,
        `Route every request through ${destination} before validating its inputs.`,
        'Acknowledge success as soon as the request reaches the first network hop.',
        'Wait for every optional downstream job to complete before responding.'
      ]],
      [`Which system owns the authoritative ${record}?`, [
        `Choose the durable store or log that owns updates and enforces the ${record} contract. Derive caches and views from that state.`,
        'Treat the first cache hit as the source of truth, even if it is older than the underlying state.',
        'Treat the most recently rebuilt report as authoritative for all active writes.',
        'Have each service update its own independent source of truth and resolve conflicts manually.'
      ]],
      [`How should you decide where to apply “${pattern}” in ${title}?`, [
        `Apply “${pattern}” where the chapter’s requirements need it. Validate that placement using access patterns, latency, and the correctness contract.`,
        `Apply “${pattern}” uniformly in every layer regardless of the work that layer is doing.`,
        'Put the design pattern in the UI and rely on clients to enforce its guarantees.',
        `Apply ${alternative} automatically as soon as any request slows down.`
      ]],
      [`What state must ${core} keep between requests, if any?`, [
        `Keep only necessary local state at ${core}; persist state required for recovery or ownership outside ephemeral instances.`,
        'Store all authoritative progress in instance memory and route future calls to the same address indefinitely.',
        'Recreate every earlier operation after a restart, even previously acknowledged ones.',
        'Force all state into client storage and accept whatever progress a caller presents.'
      ]],
      [`How does ${key} route work to a shard, worker, or owner?`, [
        `Route by ${key} to the owner responsible for its ordering or consistency, and use a planned handoff for ownership changes.`,
        'Randomly select a different owner on every attempt even when the key requires serialization.',
        'Switch owners and immediately discard the old partition before verifying its data transferred.',
        'Route by client IP regardless of the state that needs to stay together.'
      ]],
      [`Where would you place a queue or buffer, if any, in the path for ${task}?`, [
        `Buffer work that can safely be asynchronous after its required state is durable. Bound the queue and propagate backpressure when demand exceeds capacity.`,
        'Buffer every operation in an unlimited in-memory queue, including those that require a synchronous result.',
        'Queue only after the caller is told the operation finished; use process memory as the only recovery mechanism.',
        'Add enough workers on every surge to keep the queue empty, regardless of downstream capacity.'
      ]],
      [`Which criteria should guide storage design for ${destination}?`, [
        `Choose storage for ${destination} from consistency requirements, query shape, write rate, and retention. Benchmark the real access patterns.`,
        'Choose the store with the highest published peak read throughput regardless of the workload.',
        'Use object storage for every transactional mutation because it scales horizontally.',
        'Use an in-memory cache as the sole durable store because it minimizes latency.'
      ]],
      [`How would you deploy ${title} in a second region?`, [
        `Define regional routing, write ownership, replication, and failover against the consistency contract for ${title}.`,
        'Allow both regions to overwrite all state independently and assume their clocks settle conflicts.',
        'Always route reads and writes through whichever region was deployed first.',
        'Treat asynchronous replicas as fully up-to-date during any failover.'
      ]],
      [`How would you find which hop dominates latency when ${read}?`, [
        `Instrument the path with traces and per-hop latency histograms. Check queueing, dependency calls, and work performed during ${read}.`,
        'Use the slowest CPU clock among the servers as the dominant latency hop.',
        'Measure only browser-visible elapsed time and attribute all variation to the first gateway.',
        'Sum the p99 latency of every service and assume that identifies the dominant hop for every request.'
      ]],
    ]],
    ['Deep dives', [
      [`How would you evaluate “${pattern}” against ${alternative}?`, [
        `Compare “${pattern}” with ${alternative} using the real workload, ${signal}, operational cost, and the invariant each design must hold.`,
        'Choose whichever implementation needs the fewest source files.',
        'Choose based only on the average latency of an isolated request with an empty dataset.',
        'Keep the current design until a complete outage proves another design is necessary.'
      ]],
      [`What happens if two workers process requests for the same ${key} while ${task}?`, [
        `Coordinate competing updates for the same ${key} using an atomic condition, an appropriate lease, or serialized ownership where correctness requires it.`,
        'Let both workers read the same state, then write updates independently without checking versions.',
        'Use a separate random lock key for every worker so there is no contention.',
        'Use the worker that receives a faster network reply as the owner of both operations.'
      ]],
      [`How do you uphold the rule that ${invariant} after a timeout at the acknowledgement boundary?`, [
        `Persist the operation identity and outcome at the authoritative boundary so an ambiguous retry can safely recover the result and uphold the invariant.`,
        'Assume a timeout means the operation failed and repeat it with a new identity.',
        'Trust a success flag from the client when it asks whether its operation finished.',
        'Disable all retries and discard any state whose acknowledgement was delayed.'
      ]],
      [`What must be ordered when ${change}?`, [
        `Order changes that conflict on the same state or ${key}. Use version or sequence rules, and avoid global ordering where local ordering is sufficient.`,
        'Require all independent updates anywhere in the system to share one global timestamp ordering.',
        'Use arrival order at each client even if replicas see different event sequences.',
        'Discard any event that does not arrive in the order it was transmitted over the network.'
      ]],
      [`If you cache or precompute results for ${read}, how would you choose a freshness policy?`, [
        `Set a freshness bound for ${read} based on user impact. Use explicit invalidation or bounded expiry, and define a safe source-of-truth fallback.`,
        'Cache results forever unless the caller explicitly refreshes its browser.',
        'Invalidate every cached result system-wide on every state change.',
        'Set the TTL from server uptime rather than the required data freshness.'
      ]],
      [`Design protection specifically for the case where ${burst}.`, [
        `Identify the hot ${key}, preserve its required semantics, and absorb the burst with isolated capacity, caching, sharding where safe, or admission limits.`,
        'Increase all server capacity evenly and leave the hot partition unchanged.',
        'Assign new random keys to requests targeting the same state so they no longer coordinate.',
        'Disable backpressure and grow the downstream queue without a limit.'
      ]],
      [`How would you handle an older ${record} arriving after a more recent update?`, [
        `Use an application version, sequence, or conflict-resolution rule for the ${record}. Reject or reconcile updates that would revert newer state.`,
        'Always let the last-arriving update overwrite the current value.',
        'Use client wall-clock timestamps as a total order without handling clock skew or ties.',
        'Reject every late message even if it carries an update that has not been applied.'
      ]],
      [`What work can be replayed in ${title} after a repair?`, [
        `Replay durable inputs from a known checkpoint, with deduplication and a controlled policy for external effects in ${title}.`,
        'Replay everything from the beginning and repeat all side effects without using identities.',
        'Skip the stored log and rebuild from the last status shown by the UI.',
        'Mark every queued item complete before recovering its result.'
      ]],
      [`What changes to your design when ${task} is far more frequent than you initially assumed?`, [
        `Profile the main costs of ${task}, then scale or redesign the bottleneck while measuring ${signal} and correctness under the new load.`,
        'Scale the smallest service first because its instance count is the lowest.',
        'Remove all synchronization and see whether throughput improves before checking correctness.',
        'Increase the client timeout and treat the slower response as increased processing capacity.'
      ]],
      [`How would you migrate from the initial design to a production version of ${title} without downtime?`, [
        `Migrate ${title} incrementally. Backfill and validate state, shadow or compare traffic, then shift a subset with a rollback plan.`,
        'Cut over all writes in one step and validate the new state afterward.',
        'Run both versions against shared state without a compatibility plan or ownership rule.',
        'Copy only the most recent records and assume older data is never needed.'
      ]],
    ]],
    ['Failure handling', [
      [`What behavior do you expose to users when ${failure}?`, [
        `If ${failure}, isolate that dependency and keep safe functionality available. Report degraded or unavailable operations accurately.`,
        'Return success for all operations to keep the frontend responsive.',
        'Take the entire system offline even if some operations safely bypass the dependency.',
        'Retry requests immediately until the dependency comes back, with no caller feedback.'
      ]],
      [`How would you bound retries if ${failure}?`, [
        `Use timeouts, bounded retries with jitter, and a retry budget. Reuse the same logical identity if you retry ${task}.`,
        'Retry at every tier immediately and let all tiers choose their own unlimited budgets.',
        'Remove deadlines during the outage so every request can finish eventually.',
        'Retry every failed input with a new identity, including validation errors.'
      ]],
      [`What is your failover plan for the component responsible for the ${record}?`, [
        `Restore from a replica or durable log within stated recovery and data-loss bounds, and reconcile the ${record} before resuming unsafe writes.`,
        'Promote whichever replica responds first, without checking how far behind it is.',
        'Restore only derived cache entries and treat them as complete authoritative state.',
        'Write updates in both old and new owners during failover and discard conflicts when they appear.'
      ]],
      [`What happens if an operation succeeds just before a client loses its response when ${task}?`, [
        `Look up the operation using ${retry} and its durable state. Return the recorded result or an explicit pending status.`,
        'Submit a new operation with a new identity and assume the earlier effect did not happen.',
        'Report a permanent failure as soon as the response is lost.',
        'Infer success or failure from whether the original network connection remains open.'
      ]],
      [`What signals alert you that ${signal} is degrading?`, [
        `Alert on sustained breaches of ${signal}, and break down the metric by dependency, region, and ${key} where cardinality allows.`,
        'Alert on host CPU alone and interpret any CPU spike as a failure of the user-facing objective.',
        'Use the average over all topics and customers without looking at outliers.',
        'Wait for user complaints because telemetry collected during failures cannot be useful.'
      ]],
      [`How would you recover when ${failure} and queued work has accumulated?`, [
        `Recover the dependency, drain work at a safe rate, deduplicate replays, and check that ${invariant} before returning to normal.`,
        'Release all queued work as soon as the first health check succeeds.',
        'Drop all queued work silently so the queue age looks healthy again.',
        'Restart the same jobs with new identities and defer reconciliation indefinitely.'
      ]],
      [`When ${burst}, which work would you shed first?`, [
        `Protect correctness-critical work first, then defer optional work or apply fair limits and retry guidance when ${burst}.`,
        'Disable protections for the hottest key so its requests make progress faster.',
        'Reject the oldest work first without considering the user impact or deadlines.',
        'Accept everything and lower the acknowledgement timeout to shorten reported latency.'
      ]],
      [`How would you release a change to the behavior when ${edge}?`, [
        `Roll the behavior out in stages, test the case where ${edge}, compare ${signal} and outcomes, and keep a rollback path.`,
        'Roll out everywhere at once and judge the result from deployment status alone.',
        'Use production traffic as the first test and bypass existing validation for the rollout.',
        'Remove rollback support to ensure all callers converge on the new behavior quickly.'
      ]],
      [`Which fault-injection exercise would best validate ${title} before launch?`, [
        `Inject a controlled failure where ${failure}, then measure ${signal}, recovery, and whether ${invariant}.`,
        'Turn off alerts during testing so false positives do not affect the result.',
        'Test only the healthy path and use normal throughput as evidence of recovery behavior.',
        'Define success as restarting every service, with no checks on data or user outcomes.'
      ]],
    ]],
  ];
}

function interviewQuestionItem(topicId, position, question, options) {
  const order = options.map((_, index) => index);
  let seed = (topicId * 256 + position) ^ 0x9e3779b9;
  for (let index = order.length - 1; index > 0; index--) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const swap = (seed >>> 0) % (index + 1);
    [order[index], order[swap]] = [order[swap], order[index]];
  }
  const letters = 'ABCD';
  const correctLetter = letters[order.indexOf(0)];
  return `<li class="interview-question">
    <fieldset class="interview-options">
      <legend>${plainText(question)}</legend>
      ${order.map((option, index) => `<label class="interview-option"${option === 0 ? ' data-correct' : ''}>
        <input type="radio" name="interview-${topicId}-${position}" value="${letters[index]}">
        <span class="interview-letter">${letters[index]}.</span>
        <span>${plainText(options[option])}</span>
      </label>`).join('')}
    </fieldset>
    <details class="interview-answer" data-interview-question="${topicId}/${position}">
      <summary>${Object.hasOwn(progress.readInterview, topicId + '/' + position) ? '✓ Answer reviewed' : 'Reveal answer'}</summary>
      <p><strong>Correct answer</strong> · ${correctLetter}. ${plainText(options[0])}</p>
    </details>
  </li>`;
}

function interviewQuestionsView(topic) {
  const sections = interviewQuestionGroups(topic);
  const total = sections.reduce((count,[,questions]) => count + questions.length,0);
  let position = 0;
  return `<section class="revision-panel-cards interview-panel" aria-label="Interview questions">
    <div class="chapter-card-heading">
      <div><h2 id="interview-title">Interview questions</h2><span class="interview-count">${total} multiple-choice questions</span></div>
      <label class="chapter-jump"><select id="interview-jump" aria-label="Jump to question section">
        <option value="" selected disabled>Jump to section</option>
        ${sections.map(([title],index) => `<option value="${index}">${plainText(title)}</option>`).join('')}
      </select></label>
    </div>
    <div class="chapter-fragment interview-content" role="region" aria-labelledby="interview-title" tabindex="0">
      ${sections.map(([title,questions],index) => `<section class="interview-section" id="interview-section-${index}" tabindex="-1">
        <h3>${plainText(title)}</h3>
        <span data-question-section-progress>${progressMeter(studyTally(questions, (_, offset) =>
          Object.hasOwn(progress.readInterview, topic.id + '/' + (position + offset + 1))), title + ' questions reviewed')}</span>
        <ol class="interview-list" start="${position+1}">
          ${questions.map(([question,options]) => interviewQuestionItem(topic.id, ++position, question, options)).join('')}
        </ol>
      </section>`).join('')}
    </div>
  </section>`;
}
