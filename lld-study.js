'use strict';

// Keep the order stable: reading positions and completed lessons use each card's index.
{
  const solidExamples = [
    ['S · Single Responsibility', 'Separate rules that change for different reasons. Here the pricing team can change how a total is calculated, and the receipt writer can change its wording independently.', `def total_cents(items):
    return sum(price * quantity for price, quantity in items)

def receipt(total):
    return f"Amount due: {total} cents"

print(receipt(total_cents([(250, 2), (100, 1)])))`, 'Amount due: 600 cents'],
    ['O · Open/Closed', 'Let checkout accept a pricing rule. Adding a member discount then requires one new function; the checkout algorithm already knows how to apply it.', `def amount_due(subtotal, pricing_rule):
    return pricing_rule(subtotal)

def regular(cents):
    return cents

def member(cents):
    return cents * 90 // 100

print(amount_due(2000, regular), amount_due(2000, member))`, '2000 1800'],
    ['L · Liskov Substitution', 'Every implementation must honor the guarantees its callers rely on. For these payment quotes, any nonnegative price is valid and the result must lie between zero and that price. A coupon must still work when its face value exceeds the purchase.', `class FullPrice:
    def quote(self, cents):
        return cents

class Coupon(FullPrice):
    def quote(self, cents):
        return max(0, cents - 500)

def check_contract(policy):
    for cents in (0, 300, 1000):
        assert 0 <= policy.quote(cents) <= cents

for policy in (FullPrice(), Coupon()):
    check_contract(policy)
    print(policy.quote(300))`, '300\n0'],
    ['I · Interface Segregation', 'A receipt screen only needs to look up payment status. A small read interface lets a read-only archive serve that screen without implementing charge or refund operations.', `from typing import Protocol

class StatusReader(Protocol):
    def status(self, payment_id: str) -> str: ...

class ReceiptArchive:
    def __init__(self, records):
        self.records = records

    def status(self, payment_id: str) -> str:
        return self.records[payment_id]

def receipt_status(reader: StatusReader, payment_id: str):
    return reader.status(payment_id)

print(receipt_status(ReceiptArchive({"p42": "paid"}), "p42"))`, 'paid'],
    ['D · Dependency Inversion', 'Checkout defines the authorization contract it needs. Supply a concrete adapter when assembling the application. In a test, a fake can return a decline or an unknown outcome without contacting a provider.', `from typing import Protocol

class PaymentPort(Protocol):
    def authorize(self, cents: int) -> str: ...

class Checkout:
    def __init__(self, payments: PaymentPort):
        self.payments = payments

    def pay(self, cents):
        return self.payments.authorize(cents)

class FakeGateway:
    def authorize(self, cents: int) -> str:
        return "approved" if cents <= 5000 else "declined"

checkout = Checkout(FakeGateway())
print(checkout.pay(1200), checkout.pay(6000))`, 'approved declined'],
  ].flatMap(([title, explanation, code, output]) => [
    ['heading', title], ['paragraph', explanation], ['code', code], ['output', output], ['pattern-diagram', title],
  ]);

  const lessons = [
    ['Modeling objects and behavior', [
      ['From requirements to objects', 'Start with one user action and trace it through the model. Give each rule to the object that has enough information to enforce it.', 'For a library checkout, Book describes a title, Copy identifies a physical item, and Loan records who borrowed that copy. Two copies of the same title can have different due dates.', 'Trace a second checkout of the same copy. Which object or storage constraint rejects it?'],
      ['Entities, value objects and invariants', 'An entity keeps its identity as its attributes change. A value object is interchangeable with another instance holding the same values. Validate an invariant wherever state first enters the model.', 'A transfer has an ID and changes status. Its Money amount carries currency and minor units. Adding USD and INR must fail before either account balance changes.', 'Can editing an amount after posting change a historical transfer? Make posted amounts immutable.'],
      ['Encapsulation, composition and inheritance', 'Expose operations that preserve rules. Use composition when one behavior varies independently of the containing object. Use inheritance when clients can rely on the same contract for every subtype.', 'A parking ticket delegates pricing to a RatePolicy. A weekend policy can replace the weekday policy without creating WeekendCarTicket and WeekendBikeTicket classes.', 'Write a caller that only knows RatePolicy. Can every implementation accept the same valid inputs?'],
      ['Class and sequence diagrams', 'Use a class diagram to show ownership and cardinality. Use a sequence diagram to show which object calls which operation for one scenario. Draw failure paths as well as success.', 'A reservation owns one or more seat holds. During checkout the service asks the reservation to confirm, persists its new state, then schedules a receipt after commit.', 'If persistence fails, can a receipt still be sent? Show the commit boundary in the sequence.'],
    ]],
    ['Interfaces and design patterns', [
      ['SOLID through a checkout example', 'Separate calculation, persistence, and delivery when they change for different reasons. Keep interfaces small and express them in the language of their callers.', 'Checkout asks a PaymentPort to authorize an amount. A provider adapter translates the request and maps provider errors to approved, declined, or unknown. Tests can supply a fake port.', 'A timeout is an unknown outcome. Does every implementation preserve that distinction?', solidExamples],
      ['Strategy, Factory and Adapter', 'Strategy selects how an operation works. A factory builds the selected implementation. An adapter translates between incompatible interfaces.', 'For a parcel quote, a rate strategy computes the price. A factory selects the carrier integration. An adapter converts grams to the units expected by that carrier.', 'Add a carrier with a different weight unit. Which existing classes need to change?'],
      ['State machines and legal transitions', 'Name each state, allowed transition, and guard. Make invalid transitions explicit, and decide how repeated commands behave.', 'An order can move from draft to paid to shipped. Canceling a paid order starts a refund. Canceling a shipped order requires a separate return workflow.', 'Enumerate every state for cancel(). Test duplicate cancel and cancel racing with dispatch.'],
      ['Observer, Command and event delivery', 'A command asks one owner to do something. An event records something that already happened. Observers react without becoming owners of the original change.', 'PlaceOrder reserves stock once. OrderPlaced can trigger a receipt and analytics independently. Consumers record processed event IDs so retries do not send duplicate receipts.', 'If one observer fails, should another observer or the order itself be rolled back?'],
      ['Composite, Decorator and Chain of Responsibility', 'Composite represents a tree with a common operation. Decorator wraps an operation to add behavior. A chain lets handlers process or forward a request in order.', 'A folder totals child sizes recursively. A timed file reader wraps a reader. A validation chain checks file type then quota before accepting an upload.', 'Which operation depends on traversal order? Can two wrappers change a result when swapped?'],
    ]],
    ['Correctness and interview technique', [
      ['Repositories and transaction boundaries', 'A repository loads and saves domain objects. The application service defines which changes must succeed together. Keep network calls outside long-lived database locks.', 'A transfer writes debit and credit entries in a single transaction. A unique transfer ID prevents retrying the operation from posting both entries again.', 'Force a failure after the debit. Verify that balances and ledger entries still agree.'],
      ['Concurrency, ownership and locking', 'Identify shared mutable state. Pick the smallest boundary that protects the invariant. A process-local lock protects only writers in that process.', 'For seat holds, conditionally change the seat from available to held inside storage. A second writer sees zero rows updated and returns a conflict.', 'Start two requests for the final seat at the same instant. Exactly one should succeed.'],
      ['Idempotency, timeouts and retries', 'Give repeated attempts a stable operation ID. Record the request parameters and outcome together. Reusing the same ID with different parameters should fail.', 'A payment retry after a timeout looks up the original transaction. If its outcome is unknown, reconcile with the provider using the original key before charging again.', 'Simulate success followed by a lost response. How many external effects occur after retry?'],
      ['Testing designs with clocks and fakes', 'Inject a clock, ID generator, and external dependencies where their behavior matters. Test observable outcomes and invariants rather than implementation call counts.', 'For an expiring hold, advance a fake clock to one instant before expiry, exactly expiry, and one instant after. Decide whether the expiry instant is exclusive.', 'Can the suite test expiry deterministically without sleeping?'],
      ['Walking through an LLD interview', 'Clarify actors and scope, write two use cases, name the invariants, sketch objects and interfaces, then trace one request. Reserve time for failure cases and extension points.', 'For a vending machine, trace insertion of money, a valid selection, and a jam. This exposes inventory, credit, and dispensing responsibilities more clearly than listing classes alone.', 'Add one new requirement, such as cashless payment. Explain what changes and which contracts survive.'],
    ]],
  ];
  const patternRoutes = new Map();
  let nextCard = lessons.reduce((total, [,cards]) => total + cards.length, 0) + 1;
  for (const [group, patterns] of lldPatternGroups) {
    lessons.push([group, patterns.map(([name, when, example, code, output, check]) => {
      patternRoutes.set(name, '#lld/guide/' + nextCard++);
      return [name, when, example, check, [['code', code], ['output', output], ['pattern-diagram', name]]];
    })]);
  }
  lessons.push(['LLD foundations in practice', lldFoundationLessons]);
  function patternLinks(names) {
    return [['study-links', names.map(name => ({title:name, href:patternRoutes.get(name)}))]];
  }
  const relatedPatterns = {
    'Strategy, Factory and Adapter': ['Strategy', 'Factory Method', 'Abstract Factory', 'Adapter'],
    'State machines and legal transitions': ['State'],
    'Observer, Command and event delivery': ['Observer', 'Command'],
    'Composite, Decorator and Chain of Responsibility': ['Composite', 'Decorator', 'Chain of Responsibility'],
  };
  for (const [,cards] of lessons) {
    for (const card of cards) {
      if (Object.hasOwn(relatedPatterns, card[0])) card.push(patternLinks(relatedPatterns[card[0]]));
    }
  }
  // Each exercise specifies a concrete boundary, object model, operation trace and checks.
  const exercises = [
    ['Reservations and scheduling', [
      ['Design a parking lot', 'Support motorcycles and cars, multiple entry gates, and payment on exit. A vehicle must never hold two active tickets.', 'Lot owns floors and spots. AllocationPolicy selects a compatible spot. Ticket captures entry time and spot ID. RatePolicy prices the stay.', 'enter(vehicle) claims an available spot and creates its ticket atomically. exit(ticketId) prices the stay and records payment before releasing the spot.', 'Race two gates for the last car spot. Retry exit after payment succeeds but the gate fails to open.'],
      ['Design a movie ticket booking system', 'Users select adjacent seats for one show and have five minutes to pay. Seats are inventory per show.', 'ShowSeat holds availability, Hold stores owner and expiry, Booking stores the confirmed seats, and PaymentPort handles authorization.', 'hold(show, seats) claims all selected seats or none. confirm(holdId) checks ownership and expiry, then converts the hold to a booking. Void or refund late payment.', 'At the expiry boundary, race confirmation with another hold. Neither a split booking nor a double sale is valid.'],
      ['Design a meeting room scheduler', 'Find a room by capacity and reserve a time range. Treat intervals as half-open so adjacent meetings can share a room.', 'Room owns capacity. Reservation stores room, organizer, start and end. AvailabilityIndex accelerates search while the booking store enforces exclusivity.', 'reserve(room, start, end) rejects overlap when oldStart < end and start < oldEnd. Check and insert under the same room lock or database exclusion constraint.', 'Allow 10–11 followed by 11–12. Reject an interval completely inside another booking.'],
      ['Design a hotel reservation system', 'Sell a room category across consecutive nights, then assign a physical room at check-in.', 'RoomTypeInventory tracks remaining units per night. Reservation owns the stay and quantity. RoomAssignment represents a physical room.', 'reserve(type, dates) decrements every requested night in one transaction. checkIn assigns a clean room of the booked category.', 'Fail on the final night of a three-night reservation and verify no earlier night was consumed.'],
      ['Design a car rental service', 'Reserve a vehicle, pick it up at a branch, then return it with mileage and fuel recorded.', 'VehicleCalendar guards time slots. RentalAgreement captures the agreed rate. Inspection records condition at pickup and return.', 'reserve claims a slot. pickup opens the agreement against the actual vehicle. return closes it once and calculates extra time and distance from recorded readings.', 'Handle late return overlapping the next reservation. Preserve the original rate if prices change mid-rental.'],
      ['Design an elevator controller', 'Accept hall calls with direction and cabin requests with a destination. Coordinate multiple cars without starving waiting riders.', 'Dispatcher assigns hall calls. CarController owns direction, stops, door state and motion. SchedulingPolicy chooses the next compatible stop.', 'A hall call is queued, assigned and acknowledged on pickup. The selected car processes stops in travel order and changes direction when its current sweep ends.', 'Handle simultaneous calls, a car taken offline, and requests arriving while doors close. Motion requires closed doors.'],
    ]],
    ['Transactions, inventory and fulfillment', [
      ['Design a vending machine', 'A customer inserts money, selects an item, and receives the item and change or a refund.', 'Selection maps a code to a slot. Inventory owns stock. CreditSession owns inserted funds. ChangeMaker plans denominations. Dispenser reports physical delivery.', 'Check stock and exact change before reserving both. Attempt dispensing, then settle the session. Reconcile uncertain hardware outcomes before retrying.', 'Enough total cash may still be insufficient for exact change. Test cancellation and a jam after debit.'],
      ['Design an ATM', 'Support a cash withdrawal with authorization from a bank and limited banknote denominations.', 'WithdrawalSession coordinates BankPort, CashDispenser and a durable WithdrawalRecord. CashInventory plans how many notes to reserve.', 'Reserve notes, authorize the amount, dispense, and record the confirmed amount. Reverse or reconcile the authorization if physical delivery fails.', 'Simulate a timeout after dispense. Reconciliation must distinguish an unknown delivery from a confirmed failure.'],
      ['Design an expense splitter', 'Support equal, exact, and percentage splits in one currency per expense. Every split must sum exactly to the amount paid.', 'Expense owns payer and immutable shares. SplitPolicy produces shares in minor units. Ledger posts the resulting obligations and Settlement records repayments.', 'addExpense validates participants, allocates rounding remainders deterministically and posts entries once. A settlement reduces the outstanding balance.', 'Split 100 cents among three people. Verify the total is 100 and a repeated request changes no balances.'],
      ['Design a shopping cart and checkout', 'Users add quantities and apply a coupon. Stock and prices can change before checkout.', 'Cart holds desired items. PricingPolicy calculates a quote. Order stores the accepted price snapshot. InventoryReservation and PaymentPort handle fulfillment.', 'checkout recalculates the quote, confirms price changes, reserves inventory, and authorizes payment with an operation ID. Persist the accepted order before issuing a receipt.', 'Race two checkouts for one remaining item. Release the reservation if authorization is declined.'],
      ['Design a food delivery order', 'A restaurant accepts an order, prepares it, and hands it to a courier. Customers can cancel under a stated policy.', 'Order governs lifecycle, MenuItemSnapshot fixes purchased prices, DeliveryAssignment owns courier allocation and RefundPolicy computes reimbursement.', 'accept moves a placed order to preparing. markReady enables pickup. pickup requires the assigned courier and transitions delivery to in transit.', 'Reject pickup before readiness. Resolve cancellation racing with pickup using a single versioned transition.'],
      ['Design a wallet and transfer ledger', 'Move funds between wallets of the same currency. Prevent overdrafts and keep a complete posting history.', 'Wallet owns spending rules. Transfer identifies an operation. Two immutable LedgerEntry records represent the debit and credit.', 'transfer locks wallets in stable ID order, verifies funds and posts both entries atomically. A retry finds the transfer by its unique key.', 'Opposite-direction transfers must avoid deadlock. Verify the combined balance before and after each successful transfer.'],
      ['Design an auction', 'Accept bids until a fixed deadline and declare one winner. Define minimum increments and what happens at the exact closing instant.', 'Auction owns state, deadline and highest accepted bid. Bid records bidder and amount. BidPolicy checks the increment against the current leader.', 'placeBid checks server time and updates the winning bid under version control. close finalizes the winner once and emits the sale result.', 'Submit two bids from the same starting version. A stale bid must be revalidated against the new leader.'],
    ]],
    ['Reusable components and data structures', [
      ['Design an LRU cache', 'Provide bounded get and put operations with constant-time recency updates.', 'A hash map finds a node by key. A doubly linked list orders those same nodes by recency; its tail is the eviction candidate.', 'get moves a hit to the front. put updates or inserts at the front, then removes the tail from both structures when over capacity.', 'At capacity two, put A, put B, get A, put C must evict B. Define behavior at capacity zero.'],
      ['Design a rate limiter', 'Allow an average request rate with bounded bursts. Start with one process and independent clients.', 'TokenBucket owns capacity, available tokens and last refill time. Clock supplies monotonic time. LimiterRegistry maps client keys to buckets.', 'allow(key, cost) refills by elapsed time up to capacity, then consumes cost if available. Protect refill and consumption as one operation.', 'Two calls compete for one token. Test idle periods, a cost above capacity, and cleanup of inactive buckets.'],
      ['Design a logging framework', 'Emit records at configured levels to multiple destinations. A slow sink should have an explicit failure policy.', 'Logger creates immutable records, Filter decides eligibility, Formatter renders a record and Sink writes it. Each sink can choose its own formatter.', 'log filters early, captures timestamp and context, then dispatches to sinks. A bounded asynchronous sink must select block, drop or fallback behavior.', 'A full queue and a failing file sink should follow the configured policy. Test flushing on shutdown.'],
      ['Design a notification service', 'Deliver a notification through email, SMS, or push according to preferences. Track delivery attempts separately by channel.', 'Notification stores intent. ChannelAdapter sends one message. DeliveryAttempt stores outcome, attempt count and provider ID. RetryPolicy classifies failures.', 'enqueue validates preferences, then creates one job per chosen channel. Workers retry transient failures with a stable delivery key.', 'If email succeeds and SMS times out, retry only SMS. Recheck opt-out before sending a delayed job.'],
      ['Design an in-memory file system', 'Create directories, read and write files, and resolve absolute paths. Decide whether a move may replace an existing entry.', 'Directory maps names to entries. File owns bytes. PathResolver walks directory entries. FileSystem coordinates moves between parents.', 'resolve /a/b one segment at a time. move checks destination conflicts and prevents moving a directory into its own descendant before updating both parents.', 'Test empty files, a file used as a directory, root deletion, and moving /a under /a/b.'],
      ['Design a task scheduler', 'Schedule one-off jobs for a future time and support cancellation until execution begins.', 'Job holds ID, due time and state. A min-heap orders due jobs. Scheduler owns the queue; Executor runs work outside the queue lock.', 'schedule wakes the waiting worker when the earliest deadline changes. On wake, claim the next due job, release the lock, then dispatch it.', 'Cancel the earliest job and insert an earlier one while the worker sleeps. Both operations must wake it when necessary.'],
      ['Design a publish–subscribe broker', 'Publish to topics and deliver to each subscription independently. Specify at-least-once delivery within one partition.', 'Topic owns a sequence of records. Subscription owns its cursor. Dispatcher sends records and tracks acknowledgments for each subscriber.', 'publish appends once. poll reads from the subscription cursor. Acknowledge advances the committed contiguous prefix so an earlier gap cannot be skipped.', 'Crash after processing but before acknowledgment. The consumer must tolerate the same event appearing twice.'],
    ]],
    ['Games and domain modeling', [
      ['Design a chess game', 'Track a two-player game, legal moves and game end. Model castling and promotion explicitly if they are in scope.', 'Board holds pieces. Position also tracks side to move, castling rights and en passant target. MoveGenerator produces candidates. Game validates and commits moves.', 'Generate a candidate, apply it to a temporary position and reject it if the mover’s king is in check. Record the resulting position and switch turns.', 'Test a pinned piece, castling through check, promotion choice, and the distinction between stalemate and checkmate.'],
      ['Design a tic-tac-toe game', 'Support two players on an N by N board where a complete row, column or diagonal wins.', 'Game owns the turn and outcome. Board validates empty cells. Row, column and diagonal counters maintain signed marks for fast win checks.', 'play checks turn and occupancy, writes the mark, updates only affected counters, then checks for a win before declaring a full-board draw.', 'Reject a repeated square and moves after victory. The center of an odd board contributes to both diagonals.'],
      ['Design snakes and ladders', 'Players take turns rolling a die and moving across a board with jumps. Agree on overshoot and chained-jump rules.', 'Board owns jump endpoints. Dice supplies rolls. Game tracks player order. MovePolicy resolves a landing under the chosen rules.', 'Advance by the roll, apply the overshoot rule, resolve any jump, then check victory. Inject a scripted die to replay complete games.', 'If chained jumps are allowed, reject cyclic board definitions. Test rolling beyond the finish line.'],
      ['Design a library lending system', 'Track physical copies, patron loans, due dates and title-level holds. Two patrons cannot borrow the same copy.', 'Book describes a title; Copy identifies one item. Loan owns checkout and return times. HoldQueue orders waiting patrons for a title.', 'checkout checks eligibility and claims a copy. return closes the loan and offers the copy to the next eligible patron with an expiry.', 'Return the same copy twice. Only one loan closes and only one hold notification is produced.'],
      ['Design a ride matching service', 'Match a rider request to an available driver and govern pickup, trip completion and cancellation.', 'RideRequest stores requirements. MatchingPolicy ranks candidates. DriverOffer expires. Trip owns the accepted driver, rider and lifecycle.', 'Offer a ride to candidates. On accept, atomically claim both driver and request. Expire outstanding offers once a trip is assigned.', 'Race two drivers accepting one request and one driver accepting two requests. At most one trip may claim each participant.'],
    ]],
    ['Additional design problems', [
      ["Design a parcel locker bank", "Accept a parcel, assign the smallest available compartment that fits, and let its recipient collect it once.", "LockerBank coordinates the assignment and keeps a lookup by pickup token. Compartment owns its size and current physical contents. Pickup binds one recipient to the assigned box and remembers whether collection succeeded.", "Pick the smallest empty box that fits. Bind the token and parcel to that box. On collection verify the permission before releasing the parcel and making the box available.", "Attempt collection at the exact expiry instant, repeat a successful pickup, and run two couriers against the last large compartment."],
      ["Design a text editor with undo and redo", "Build a single-user document where an insertion can be undone or redone. A new edit after undo starts a new history branch.", "History owns the undo and redo stacks. Insert knows the position and text needed to apply or reverse one edit. Document holds the current visible text.", "Move commands between two stacks. Clear redo only after a new command has applied successfully.", "Undo twice, redo twice, and then undo followed by a new edit. Verify the original redo branch no longer changes the text."],
      ["Design a spreadsheet formula evaluator", "Store literal numbers and formulas made of cell references. Editing an input must affect later reads of every dependent formula.", "Sheet owns the cell map and rejects cyclic assignments. Sum keeps ordered references, so reading a formula uses the latest input values.", "Track the current recursion path, evaluating each referenced cell. Encountering an active ancestor signals a cycle. Roll back the tentative assignment.", "Check duplicate references, missing cells, a direct self-reference and a cycle through a second cell. Verify the old result survives a rejected edit."],
      ["Design a feature flag evaluator", "Evaluate a named flag against customer attributes using ordered rules and a default. Publish a new ruleset without losing a concurrent edit.", "FlagStore manages versions and delegates reads to a single published flag. Flag owns the default and the order of its rules. Rule compares one attribute and supplies the boolean result for a match.", "Compare the expected version, install the snapshot, then evaluate attributes against that snapshot from the first rule onward.", "Test overlapping matches, a missing attribute, no matches and two updates based on the same version."],
      ["Design a warehouse batch allocator", "Fulfill one product from eligible stock batches, using the earliest expiry first. Reject partial fulfillment when a full order cannot be met.", "Warehouse plans the complete allocation before changing stock. Batch owns the available units for one expiring lot. Allocation records the selected batch names and quantities.", "Exclude expired lots, sort by expiry with a deterministic tie break and build a tentative plan. Debit all planned lots only if the remaining need is zero.", "Exercise an expiry boundary, equal expiry dates and a failed order where the first batch alone could partially fulfill it."],
      ["Design a subscription renewal engine", "Generate one invoice per billing period and apply a scheduled plan change at the next renewal. Retrying an old renewal must return its original invoice.", "Subscription decides whether to reuse an invoice or open the next period. Plan supplies the price that applies to the new period. Invoice freezes the selected plan and amount for the period.", "Look up the period before applying any pending change. If it is new and sequential, activate the pending plan and store its invoice.", "Retry the previous period after scheduling an upgrade. Confirm it retains the old price and the upgrade still applies to the next period."],
      ["Design a dependency-aware workflow runner", "Run tasks only when all of their prerequisites have completed. Reject invalid workflows before executing any task.", "Workflow validates the graph and computes which tasks can proceed. Task stores its stable name, prerequisites and current state.", "Validate with an active recursion path. After each successful completion, check pending tasks against their parent states.", "Test disconnected tasks, a diamond graph, an unknown parent and a two-task cycle."],
      ["Design a support ticket assignment service", "Assign each new ticket to a qualified agent with spare capacity. Repeated delivery of the same ticket must keep its original assignment.", "Router owns the ticket-to-agent assignments. Ticket captures the routing requirement and immutable operation identity. Agent supplies skill membership and its remaining capacity.", "Check for an existing assignment, filter agents by skill and spare capacity, then commit the assignment and increment the selected load together.", "Retry an assigned ticket when the agent is already full. Test a skill with zero agents separately from a skill whose agents are at capacity."],
    ]],
    ["Product workflows", [
      ["Design a bicycle docking station", "A rider takes a bicycle from one station and returns it at another. Sketch the objects, define checkout and return, then trace a trip when the destination is nearly full.", "Trip: Open a trip and keep its return receipt. Dock: Check the destination slot before ending custody. Bike: Move the same tagged bicycle from the trip into the dock.", "Follow one request from the initial decision through its retry or rejection.", "Demonstrate a full station without ending the trip, and a repeated return without charging twice."],
      ["Design a course waitlist", "A course has three seats. Students enroll, cancel, or join a waitlist. Design the handoff when someone cancels.", "Course: Promote the head of the queue when a seat opens. Offer: Reserve one seat for one named student up to an exclusive deadline.", "Follow one request from the initial decision through its retry or rejection.", "Prove active enrollments plus live offers never exceeds three. Test acceptance exactly at expiry."],
      ["Design a restaurant table coordinator", "A host seats walk-in parties and also honors reservations. Design how tables become ready, occupied and available after cleaning.", "HostDesk: Choose a compatible table or adjacent pair and claim the whole set. Table: Check seat count, readiness and the reservation owner before occupancy.", "Follow one request from the initial decision through its retry or rejection.", "Show that combining tables cannot partially seat a party. State the policy for a late reservation."],
      ["Design a package returns desk", "A customer returns some units from an order. Model receipt, inspection and refund for each accepted unit.", "ReturnDesk: Match the scan to an individual purchased unit. ReturnLine: Record the inspection decision before allowing a refund. RefundPort: Deduplicate the payment by return key.", "Follow one request from the initial decision through its retry or rejection.", "Explain what happens to stock after a damaged return. Distinguish receipt of the parcel from eligibility for refund."],
      ["Design a timed exam session", "A candidate starts an exam, saves answers, and submits once. Define how the server enforces the deadline.", "Attempt: Check the deadline and version before accepting a change. Exam: Validate the question against the exam definition. Submission: Freeze the accepted answers into a replayable receipt.", "Follow one request from the initial decision through its retry or rejection.", "Test the deadline instant. Explain whether an already-sent but late-arriving response counts and how your contract communicates that choice."],
    ]],
    ["Components and policies", [
      ["Design a configuration rollout", "Publish configurations to devices in waves. A device acknowledges the revision it applied. Design a pause and rollback.", "Rollout: Dispatch a command for the active generation and wave. Revision: Identify the immutable target configuration. DeviceStatus: Record an acknowledgment only for the active command.", "Follow one request from the initial decision through its retry or rejection.", "Show that rollback preserves history. Name which operation is safe to retry and what key identifies it."],
      ["Design a photo library with albums", "A photo can appear in several albums. Add, remove and restore photos without accidentally deleting shared image data.", "Library: Coordinate trash and restore across album memberships. Photo: Keep one identity and one retention deadline for the underlying image. Album: Keep references to photo keys so a restore can reveal the original membership.", "Follow one request from the initial decision through its retry or rejection.", "Distinguish removing a membership from deleting the image. Specify what repeated delete and restore return."],
      ["Design a print spooler", "Users submit print jobs to compatible printers and can cancel queued work. Model queues, dispatch and job status.", "Dispatcher: Choose a queued job the printer can handle. PrintJob: Record the transition from queued to claimed before dispatch. PrinterAdapter: Identify the physical job by a stable key for reconciliation.", "Follow one request from the initial decision through its retry or rejection.", "Distinguish cancellation before claim from cancellation after printing starts. Explain how to avoid printing a second copy on retry."],
      ["Design a build artifact cache", "Build workers store and reuse artifacts by build inputs. Bound storage by total bytes and support overlapping requests for the same missing artifact.", "ArtifactCache: Coordinate one builder per key and enforce a byte budget. ArtifactKey: Identify the exact input combination being requested. Entry: Expose a complete byte sequence after publication.", "Follow one request from the initial decision through its retry or rejection.", "Show why an entry-count limit is insufficient and why readers cannot observe half a file."],
      ["Design a document approval workflow", "A draft needs review by both Finance and Legal before publication. A revision may be submitted while a reviewer is reading.", "Document: Compare approvals with the current document revision. Revision: Give each edit a fresh identity. Approval: Bind a reviewer role to the version actually reviewed. Publication: Return one publication receipt per revision.", "Follow one request from the initial decision through its retry or rejection.", "Test duplicate votes, a superseded revision and a repeated publish. Explain whether the author can approve their own work."],
    ]],
    ["State and consistency", [
      ["Design an employee leave tracker", "Employees request leave against an annual allowance. Managers approve or deny, and employees can cancel.", "WorkCalendar: Convert the requested interval to chargeable working days. LeaveRequest: Carry the resulting day set through the approval decision. LeaveAccount: Check overlap and balance before recording a debit.", "Follow one request from the initial decision through its retry or rejection.", "Walk a request across a holiday and a year boundary. Explain how an amendment to an approved request is audited."],
      ["Design a leaderboard with ties", "Record match results and return the top players. Select a ranking rule for ties and explain how a corrected result changes ranks.", "ScoreLedger: Replace the prior match contribution when a newer version arrives. MatchResult: Identify the match and carry its versioned points. RankingPolicy: Sort totals and assign the same rank to tied scores.", "Follow one request from the initial decision through its retry or rejection.", "Use a three-way tie and a correction in tests. Make sorting and storage costs explicit for the expected player count."],
      ["Design a conference session check-in", "A ticket holder may enter one session at a time. Track reservations, actual attendance and capacity at the door.", "CheckInDesk: Serialize check-in and look up the scan receipt. Session: Check reservation and remaining capacity against actual attendance. Attendance: Record the admission so the scanner can replay its answer.", "Follow one request from the initial decision through its retry or rejection.", "State which guarantee you can keep during disconnection and show how duplicate scans are reconciled."],
    ]],
    ['Storage, resources and product APIs', [
      ["Design a transactional key-value store", "Let a caller group writes, inspect tentative values, and either commit or undo the group. Allow a second transaction inside the first.", "Store. Choose the newest active layer and decide where its writes belong. WriteSet. Keep only the keys changed at this depth until commit or rollback.", "Trace the example with the following state changes.", "Start with a committed value of 8. Write 4 in a parent and 2 in a child, roll back the child, and verify that the parent still reads 4."],
      ["Design a database connection pool", "Share a fixed set of reusable database connections among callers. Define what happens when all connections are busy or a borrower returns one twice.", "ConnectionPool. Reserve an idle slot under the lock and register its new borrower. Lease. Identify this particular checkout even if the physical connection is reused.", "Trace the example with the following state changes.", "Borrow, return, and borrow the same slot again. After replaying the first return, verify that a third caller still sees Pool busy."],
      ["Design a group chat with read receipts", "Send messages to a group and show how far each member has read. Handle retried sends and notifications arriving from two devices in a different order.", "Conversation. Resolve the sender’s retry key and reserve the next conversation position. Message. Preserve the original body and sequence so a retry resolves to the same message.", "Trace the example with the following state changes.", "Send the same client key from two different members. Both messages should appear because retry keys are scoped to the sender."],
      ["Design a limit order matching engine", "Build a single-instrument order book. A buy or sell may trade against several resting orders and may leave an unfilled remainder.", "OrderBook. Select crossing orders by price and arrival sequence. Order. Supply the resting price and reduce both quantities by the same fill size.", "Trace the example with the following state changes.", "Place buys at 49 and 50, then sell one unit with a limit of 49. The buy at 50 should fill before the earlier buy at 49."],
      ["Design an extensible file search", "Search a directory tree by file attributes. Let a caller combine filename and size filters and consume each result as soon as it is found.", "FileSearch. Pop the next entry from a stack and dispatch by entry type. Directory. Push children in reverse order so traversal preserves their original order. File. Pass file attributes to the predicate and yield the name only on a match.", "Trace the example with the following state changes.", "Search a tree with two identical leaf names in different directories. Verify both entries are emitted in traversal order."],
    ]],
  ];

  function collection(mode, sections, format) {
    const cards = [];
    const groups = sections.map(([title, entries]) => {
      const start = cards.length;
      for (const [name, ...parts] of entries) {
        const prompt = mode === 'interview' ? parts.shift() : undefined;
        const content = format(parts, name);
        cards.push(mode === 'interview' ? {title:name, prompt, sections:content} : {title:name, blocks:content});
      }
      return {title, start, count:entries.length};
    });
    const id = 'lld-' + mode;
    aiSourceContent.set(id, cards);
    return {id, mode, title:mode === 'guide' ? 'Low-Level Design fundamentals' : 'Low-Level Design interview questions',
      source:'LLD', groups, count:cards.length, cards:cards.map(({title, prompt}) => ({title, prompt}))};
  }

  aiSourceIndex.lld = [
    collection('guide', lessons, ([idea, example, check, examples = []]) => [
      ['paragraph',idea], ['heading','Worked example'], ['paragraph',example], ...examples, ['heading','Check your design'], ['paragraph',check],
    ]),
    collection('interview', exercises, (parts, name) => lldInterviewWalkthrough(name, parts)),
  ];
}
