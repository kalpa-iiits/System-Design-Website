'use strict';

// Class entries follow the example request in execution order. The parent and
// relationship describe the static object model, independently of that order.
const lldClassModels = {
  'Design a parking lot': ['Park and pay', [
    ['Lot','enter(vehicle)','Receive the vehicle at a gate and start a ticket transaction.'],
    ['AllocationPolicy','select(vehicle, spots)','Choose a free spot compatible with the vehicle size.',0,'uses'],
    ['Floor','spots','Locate the floor containing the selected spot.',0,'owns'],
    ['Spot','claim(vehicle)','Claim the spot conditionally so two gates cannot allocate it.',2,'contains'],
    ['Ticket','close(paidAt)','Record entry and spot identity. At exit, request a price before closing the ticket and releasing the spot.',0,'issues'],
    ['RatePolicy','price(ticket, time)','Calculate the charge from the recorded stay. A successful payment permits ticket closure.',4,'uses'],
  ]],
  'Design a movie ticket booking system': ['Hold and confirm seats', [
    ['BookingService','hold(show, seats)','Start one reservation for all requested seats in this show.'],
    ['ShowSeat','tryHold(owner, until)','Claim every seat or roll back all claims when any seat is unavailable.',0,'reserves'],
    ['Hold','expiresAt','Keep the selected seat IDs, owner and a single expiration time.',0,'creates'],
    ['PaymentPort','authorize(amount)','Authorize payment for the hold. A late authorization must be voided or refunded.',0,'calls'],
    ['Booking','confirm(hold)','Recheck the hold and atomically convert the seats to a confirmed booking.',0,'creates'],
  ]],
  'Design a meeting room scheduler': ['Reserve a room', [
    ['Scheduler','reserve(start, end)','Accept the interval and required capacity. Reject an empty or reversed interval.'],
    ['AvailabilityIndex','findFree(interval)','Return candidate rooms. Concurrent requests may still claim one of them.',0,'queries'],
    ['Room','capacity','Check the selected room fits the attendees and acquire its booking boundary.',0,'selects'],
    ['Reservation','start, end','Insert the half-open interval only if it still has no overlap for this room.',2,'has'],
  ]],
  'Design a hotel reservation system': ['Reserve and check in', [
    ['Hotel','reserve(type, dates)','Request units of one room category for every night of the stay.'],
    ['RoomTypeInventory','claim(nights, count)','Decrement every night in one transaction. Roll back if any night is full.',0,'checks'],
    ['Reservation','stay, category','Persist the successful claim and its confirmation number.',0,'creates'],
    ['RoomAssignment','assign(room, stay)','At check-in, attach a clean physical room in the reserved category to this stay.',2,'receives'],
  ]],
  'Design a car rental service': ['Reserve, collect and return', [
    ['RentalService','reserve(vehicle, slot)','Accept a vehicle, branch and requested rental interval.'],
    ['VehicleCalendar','claim(slot)','Reserve the interval only if the vehicle has no conflicting rental.',0,'queries'],
    ['RentalAgreement','close(returnTime)','At pickup, freeze the agreed rate and identify the vehicle. Keep the agreement open until return.',0,'opens'],
    ['Inspection','mileage, fuel','Compare pickup and return readings. Supply the differences to the agreement for a single final charge.',2,'records'],
  ]],
  'Design an elevator controller': ['Dispatch a hall call', [
    ['Dispatcher','request(floor, direction)','Record the hall call and choose an available car traveling a compatible route.'],
    ['CarController','accept(call)','Queue the pickup and take responsibility for reporting arrival.',0,'assigns'],
    ['SchedulingPolicy','nextStop(stops)','Select the next stop using direction, outstanding stops and waiting time.',1,'uses'],
    ['Door','openAt(floor)','Once stationary at the chosen floor, open for pickup. Interlock motion until the door is closed.',1,'controls'],
  ]],
  'Design a vending machine': ['Buy one item', [
    ['VendingMachine','buy(code)','Coordinate credit, stock, change and dispensing for this purchase.'],
    ['Selection','slotFor(code)','Resolve the entered product code to its slot and price.',0,'reads'],
    ['CreditSession','balance','Verify the inserted funds cover the price and retain the credit until settlement.',0,'tracks'],
    ['Inventory','reserve(slot)','Reserve a unit before releasing any product.',0,'checks'],
    ['ChangeMaker','plan(amount)','Reserve a feasible combination of denominations. Release the stock if exact change is unavailable.',0,'uses'],
    ['Dispenser','deliver(slot)','Report physical delivery. Settle the reserved stock and change after success; reconcile an uncertain result.',0,'calls'],
  ]],
  'Design an ATM': ['Withdraw cash', [
    ['WithdrawalSession','withdraw(amount)','Create a withdrawal ID that can be reused when a response is lost.'],
    ['WithdrawalRecord','status','Persist the requested amount and track authorization and cash delivery separately.',0,'writes'],
    ['CashInventory','reserveNotes(amount)','Reserve available notes whose values add up to the exact amount.',0,'uses'],
    ['BankPort','authorize(id, amount)','Ask the bank to approve this withdrawal ID before commanding the dispenser.',0,'calls'],
    ['CashDispenser','dispense(notes)','Report the amount actually delivered. Use the durable record to reconcile partial or unknown delivery.',0,'calls'],
  ]],
  'Design an expense splitter': ['Split and settle', [
    ['Expense','add(total, payer)','Capture the payer, currency and participants of one expense.'],
    ['SplitPolicy','allocate(total, people)','Produce shares in minor units. Assign rounding remainders deterministically.',0,'uses'],
    ['Share','participant, amount','Validate that the immutable shares add up to the original total.',0,'owns'],
    ['Ledger','post(expense)','Post each participant’s obligation exactly once using the expense ID.',0,'posts to'],
    ['Settlement','payer, payee, amount','Record a later repayment in the ledger to reduce the outstanding obligation.',3,'records'],
  ]],
  'Design a shopping cart and checkout': ['Place an order', [
    ['Checkout','placeOrder(cart)','Start checkout with a stable operation ID.'],
    ['Cart','lineItems','Supply current item IDs and desired quantities.',0,'reads'],
    ['PricingPolicy','quote(items, coupon)','Reprice the items and obtain acceptance for any changed quote.',0,'uses'],
    ['InventoryReservation','claim(items)','Hold all required quantities or reject the checkout.',0,'creates'],
    ['PaymentPort','authorize(key, total)','Authorize the accepted total once. Release the inventory hold on decline.',0,'calls'],
    ['Order','acceptedQuote','Store the confirmed items and price snapshot before scheduling a receipt.',0,'creates'],
  ]],
  'Design a food delivery order': ['Place, prepare and dispatch', [
    ['Order','place(items)','Start the order and validate the restaurant and selected items.'],
    ['MenuItemSnapshot','item, price','Freeze the purchased items and prices. Restaurant acceptance can now move the order into preparation.',0,'owns'],
    ['DeliveryAssignment','pickup(courierId)','On the normal path, accept pickup only from the assigned courier after the food is ready.',0,'has'],
    ['RefundPolicy','refundFor(state)','On a later cancellation request, use the committed order state to decide eligibility and amount.',0,'uses'],
  ]],
  'Design a wallet and transfer ledger': ['Transfer funds', [
    ['TransferService','transfer(key, amount)','Begin one transaction and look up the client’s operation key.'],
    ['Transfer','id, currency, amount','Capture the requested terms. A completed transfer with identical terms can supply the previous result.',0,'creates'],
    ['Wallet','checkDebit(amount)','Lock source and destination in stable ID order. Validate currency and available funds.',0,'locks'],
    ['LedgerEntry','walletId, signedAmount','Commit equal and opposite entries with the transfer. Either both entries persist or neither does.',1,'owns'],
  ]],
  'Design an auction': ['Accept and finalize a bid', [
    ['Auction','placeBid(bidder, amount)','Read the current leader, deadline and auction version.'],
    ['BidPolicy','validate(leader, bid)','Reject late bids and amounts below the minimum increment.',0,'uses'],
    ['Bid','bidder, amount','Record the bid and conditionally replace the leader at the checked version.',0,'accepts'],
    ['AuctionResult','winner, finalPrice','At close, freeze the highest accepted bid as the result exactly once.',0,'issues'],
  ]],
  'Design an LRU cache': ['Insert at capacity', [
    ['LRUCache','put(key, value)','Accept a new entry in a full cache with positive capacity.'],
    ['KeyIndex','find(key)','Check the hash map. An existing key is updated and promoted without evicting a second key.',0,'owns'],
    ['CacheNode','key, value, prev, next','For a miss, create the node and index this exact instance by key.',1,'indexes'],
    ['RecencyList','pushFront(node)','Insert the node at the most recent end. Remove the least recent tail and delete its key from the index.',0,'owns'],
  ]],
  'Design a rate limiter': ['Admit one request', [
    ['LimiterRegistry','allow(client, cost)','Find or create the independent bucket for this client.'],
    ['TokenBucket','consume(cost)','Enter the bucket’s critical section before calculating available tokens.',0,'owns'],
    ['Clock','monotonicNow()','Supply elapsed time for refill. The bucket caps tokens at capacity, then subtracts cost only when it can admit the request.',1,'reads'],
  ]],
  'Design a logging framework': ['Write a log record', [
    ['Logger','log(level, message)','Accept the call with its severity and context.'],
    ['Filter','accept(level)','Drop disabled levels before building the full record.',0,'uses'],
    ['LogRecord','level, time, context','Capture immutable event data so delayed sinks see the original context.',0,'creates'],
    ['Sink','write(record)','Dispatch the record to the configured destination, respecting its queue policy.',0,'calls'],
    ['Formatter','format(record)','Render the record for this destination; the sink writes the resulting bytes.',3,'uses'],
  ]],
  'Design a notification service': ['Deliver through one channel', [
    ['Notification','enqueue(recipient)','Capture message intent and select permitted channels from recipient preferences.'],
    ['DeliveryAttempt','channel, deliveryKey','Create a separate job for each selected channel with a stable delivery key.',0,'has'],
    ['ChannelAdapter','send(message, key)','Recheck recipient preferences and submit to the channel provider. Record the outcome on this attempt.',1,'calls'],
    ['RetryPolicy','nextDelay(outcome)','On a transient failure, reschedule only this attempt. Permanent failures stop here.',1,'uses'],
  ]],
  'Design an in-memory file system': ['Read a file by path', [
    ['FileSystem','read(path)','Receive an absolute path such as /notes/design.txt.'],
    ['PathResolver','resolve(path)','Split the path into segments and begin at the root directory.',0,'uses'],
    ['Directory','lookup(name)','Follow each segment in its parent’s child map; reject traversal through a file.',1,'traverses'],
    ['File','readBytes()','Return the final file’s contents. A missing entry or directory at the target is an error.',2,'contains'],
  ]],
  'Design a task scheduler': ['Run a due job', [
    ['Scheduler','schedule(job)','Insert the job and wake the worker if the earliest deadline changes.'],
    ['DeadlineQueue','popDue(now)','Use the minimum due time to select the next executable job.',0,'owns'],
    ['Job','claim()','Change pending to running under the queue lock. A canceled job cannot be claimed.',1,'orders'],
    ['Executor','run(job)','Run the claimed job outside the queue lock, then record completion or failure.',0,'calls'],
  ]],
  'Design a publish–subscribe broker': ['Publish and acknowledge', [
    ['Broker','publish(topic, event)','Route the incoming event to its topic partition.'],
    ['Topic','append(event)','Append a record and assign its position in the partition.',0,'owns'],
    ['Dispatcher','poll(subscription)','Read available records from the subscriber’s committed cursor and deliver them.',0,'uses'],
    ['Subscription','ack(offset)','Advance over the contiguous acknowledged prefix. Unacknowledged records remain eligible for redelivery.',2,'tracks'],
  ]],
  'Design a chess game': ['Validate and apply a move', [
    ['Game','move(from, to)','Receive a move from the player whose turn it is.'],
    ['Position','sideToMove, rights','Supply the side to move, castling rights, en passant target and board state.',0,'owns'],
    ['Board','pieceAt(square)','Identify the moving piece, occupied squares and possible capture.',1,'owns'],
    ['MoveGenerator','legalMoves(position)','Test the candidate on a temporary position and reject moves that leave the mover’s king in check. Return the legal move for Game to commit.',0,'uses'],
  ]],
  'Design a tic-tac-toe game': ['Play a move', [
    ['Game','play(player, cell)','Reject moves after the game ends or from the wrong player.'],
    ['Board','mark(cell, player)','Require an in-bounds empty cell before writing the player’s mark.',0,'owns'],
    ['LineCounters','record(row, column)','Update the affected row, column and applicable diagonals. A signed total of magnitude N means a win.',0,'updates'],
    ['GameOutcome','win, draw, ongoing','Record a win before checking for a full-board draw. Otherwise pass the turn.',0,'sets'],
  ]],
  'Design snakes and ladders': ['Resolve a turn', [
    ['Game','takeTurn(player)','Identify the current player and their starting square.'],
    ['Dice','roll()','Return the step count; a scripted die can reproduce the turn in tests.',0,'rolls'],
    ['MovePolicy','resolve(start, roll)','Apply the chosen overshoot rule and request the landing square’s jump.',0,'uses'],
    ['Board','jumpFrom(square)','Return the jump destination if present. Once the landing is resolved, Game checks victory or advances the turn.',2,'queries'],
  ]],
  'Design a library lending system': ['Return a borrowed copy', [
    ['LendingService','returnCopy(loanId)','Find the active loan. A repeated return must reuse the existing outcome.'],
    ['Loan','close(returnedAt)','Record the return time once in the same transaction as the copy status change.',0,'closes'],
    ['Copy','markReturned()','Release the particular physical copy associated with this loan.',1,'references'],
    ['Book','titleId','Identify the shared title so another copy of the same work uses the same waiting list.',2,'copy of'],
    ['HoldQueue','offerNext(copy)','Offer the returned copy to the next eligible patron and record the offer expiry.',3,'has'],
  ]],
  'Design a ride matching service': ['Match and accept', [
    ['RideRequest','pickup, requirements','Open the request for matching while it has no assigned trip.'],
    ['MatchingPolicy','rank(drivers)','Rank available drivers by the request’s pickup and eligibility requirements.',0,'uses'],
    ['DriverOffer','accept(driverId)','Validate the offer and expiry, then atomically claim the driver and request.',0,'issues'],
    ['Trip','driver, rider, status','Create the trip for the winning acceptance and expire outstanding offers for this request.',0,'starts'],
  ]],
  "Design a parcel locker bank": ["deposit(), collect()", [["LockerBank", "deposit(), collect()", "LockerBank coordinates the assignment and keeps a lookup by pickup token."], ["Compartment", "size, parcel", "Compartment owns its size and current physical contents.", 0, "owns"], ["Pickup", "owner, expiry", "Pickup binds one recipient to the assigned box and remembers whether collection succeeded.", 0, "issues"]]],
  "Design a text editor with undo and redo": ["edit(), undo(), redo()", [["History", "edit(), undo(), redo()", "History owns the undo and redo stacks."], ["Insert", "apply(), revert()", "Insert knows the position and text needed to apply or reverse one edit.", 0, "records"], ["Document", "text", "Document holds the current visible text.", 1, "edits"]]],
  "Design a spreadsheet formula evaluator": ["set(), value()", [["Sheet", "set(), value()", "Sheet owns the cell map and rejects cyclic assignments."], ["Sum", "refs", "Sum keeps ordered references, so reading a formula uses the latest input values.", 0, "evaluates"]]],
  "Design a feature flag evaluator": ["publish(), enabled()", [["FlagStore", "publish(), enabled()", "FlagStore manages versions and delegates reads to a single published flag."], ["Flag", "evaluate(attributes)", "Flag owns the default and the order of its rules.", 0, "stores"], ["Rule", "matches(attributes)", "Rule compares one attribute and supplies the boolean result for a match.", 1, "orders"]]],
  "Design a warehouse batch allocator": ["allocate(quantity, day)", [["Warehouse", "allocate(quantity, day)", "Warehouse plans the complete allocation before changing stock."], ["Batch", "expiry, units", "Batch owns the available units for one expiring lot.", 0, "holds"], ["Allocation", "lines", "Allocation records the selected batch names and quantities.", 0, "returns"]]],
  "Design a subscription renewal engine": ["renew(period)", [["Subscription", "renew(period)", "Subscription decides whether to reuse an invoice or open the next period."], ["Plan", "name, cents", "Plan supplies the price that applies to the new period.", 0, "selects"], ["Invoice", "period, cents", "Invoice freezes the selected plan and amount for the period.", 0, "issues"]]],
  "Design a dependency-aware workflow runner": ["ready(), finish(name)", [["Workflow", "ready(), finish(name)", "Workflow validates the graph and computes which tasks can proceed."], ["Task", "requires, state", "Task stores its stable name, prerequisites and current state.", 0, "owns"]]],
  "Design a support ticket assignment service": ["assign(ticket)", [["Router", "assign(ticket)", "Router owns the ticket-to-agent assignments."], ["Ticket", "key, skill", "Ticket captures the routing requirement and immutable operation identity.", 0, "reads"], ["Agent", "skills, capacity, active", "Agent supplies skill membership and its remaining capacity.", 0, "selects"]]],
  "Design a bicycle docking station": ["checkout(dock)", [["Trip", "checkout(), return_to()", "Open a trip and keep its return receipt."], ["Dock", "name, bike", "Check the destination slot before ending custody.", 0, "uses"], ["Bike", "tag", "Move the same tagged bicycle from the trip into the dock.", 0, "uses"]]],
  "Design a course waitlist": ["join(student, day)", [["Course", "refresh(), join()", "Promote the head of the queue when a seat opens."], ["Offer", "student, expires", "Reserve one seat for one named student up to an exclusive deadline.", 0, "uses"]]],
  "Design a restaurant table coordinator": ["seat(party, size)", [["HostDesk", "seat(), depart()", "Choose a compatible table or adjacent pair and claim the whole set."], ["Table", "number, seats", "Check seat count, readiness and the reservation owner before occupancy.", 0, "uses"]]],
  "Design a package returns desk": ["receive(unit)", [["ReturnDesk", "receive(), inspect()", "Match the scan to an individual purchased unit."], ["ReturnLine", "unit, state", "Record the inspection decision before allowing a refund.", 0, "uses"], ["RefundPort", "refund()", "Deduplicate the payment by return key.", 0, "uses"]]],
  "Design a timed exam session": ["save(question, answer, version, now)", [["Attempt", "check_edit(), save()", "Check the deadline and version before accepting a change."], ["Exam", "questions", "Validate the question against the exam definition.", 0, "uses"], ["Submission", "answers", "Freeze the accepted answers into a replayable receipt.", 0, "uses"]]],
  "Design a configuration rollout": ["publish(revision, wave)", [["Rollout", "publish(), acknowledge()", "Dispatch a command for the active generation and wave."], ["Revision", "name", "Identify the immutable target configuration.", 0, "uses"], ["DeviceStatus", "generation, applied", "Record an acknowledgment only for the active command.", 0, "uses"]]],
  "Design a photo library with albums": ["trash(key, today)", [["Library", "add(), trash()", "Coordinate trash and restore across album memberships."], ["Photo", "key, trash_until", "Keep one identity and one retention deadline for the underlying image.", 0, "uses"], ["Album", "members", "Keep references to photo keys so a restore can reveal the original membership.", 0, "uses"]]],
  "Design a print spooler": ["dispatch(printer)", [["Dispatcher", "dispatch(), cancel()", "Choose a queued job the printer can handle."], ["PrintJob", "key, color", "Record the transition from queued to claimed before dispatch.", 0, "uses"], ["PrinterAdapter", "submit()", "Identify the physical job by a stable key for reconciliation.", 0, "uses"]]],
  "Design a build artifact cache": ["request(key)", [["ArtifactCache", "request(), finish()", "Coordinate one builder per key and enforce a byte budget."], ["ArtifactKey", "inputs", "Identify the exact input combination being requested.", 0, "uses"], ["Entry", "data", "Expose a complete byte sequence after publication.", 0, "uses"]]],
  "Design a document approval workflow": ["revise(text)", [["Document", "revise(), approve()", "Compare approvals with the current document revision."], ["Revision", "number, text", "Give each edit a fresh identity.", 0, "uses"], ["Approval", "revision, role", "Bind a reviewer role to the version actually reviewed.", 0, "uses"], ["Publication", "revision", "Return one publication receipt per revision.", 0, "uses"]]],
  "Design an employee leave tracker": ["days(start, end)", [["WorkCalendar", "days()", "Convert the requested interval to chargeable working days."], ["LeaveRequest", "key, days", "Carry the resulting day set through the approval decision.", 0, "feeds"], ["LeaveAccount", "approve(), cancel()", "Check overlap and balance before recording a debit.", 0, "feeds"]]],
  "Design a leaderboard with ties": ["post(result)", [["ScoreLedger", "post()", "Replace the prior match contribution when a newer version arrives."], ["MatchResult", "key, version", "Identify the match and carry its versioned points.", 0, "uses"], ["RankingPolicy", "rank()", "Sort totals and assign the same rank to tied scores.", 0, "uses"]]],
  "Design a conference session check-in": ["check_in(ticket, session, scan_id, online)", [["CheckInDesk", "check_in(), exit()", "Serialize check-in and look up the scan receipt."], ["Session", "name, capacity", "Check reservation and remaining capacity against actual attendance.", 0, "uses"], ["Attendance", "ticket, session", "Record the admission so the scanner can replay its answer.", 0, "uses"]]],
  "Design a transactional key-value store": ["begin()", [["Store", "begin(), finish()", "Choose the newest active layer and decide where its writes belong."], ["WriteSet", "values", "Keep only the keys changed at this depth until commit or rollback.", 0, "uses"]]],
  "Design a database connection pool": ["acquire()", [["ConnectionPool", "acquire(), release()", "Reserve an idle slot under the lock and register its new borrower."], ["Lease", "slot", "Identify this particular checkout even if the physical connection is reused.", 0, "uses"]]],
  "Design a group chat with read receipts": ["send()", [["Conversation", "send(), mark_read()", "Resolve the sender’s retry key and reserve the next conversation position."], ["Message", "seq, text", "Preserve the original body and sequence so a retry resolves to the same message.", 0, "uses"]]],
  "Design a limit order matching engine": ["place()", [["OrderBook", "place()", "Select crossing orders by price and arrival sequence."], ["Order", "price, remaining", "Supply the resting price and reduce both quantities by the same fill size.", 0, "uses"]]],
  "Design an extensible file search": ["find()", [["FileSearch", "find()", "Pop the next entry from a stack and dispatch by entry type."], ["Directory", "children", "Push children in reverse order so traversal preserves their original order.", 0, "uses"], ["File", "name, size", "Pass file attributes to the predicate and yield the name only on a match.", 0, "uses"]]],
};

function lldClassDiagram(question, pattern = false) {
  if (pattern) {
    const [participants, trace] = patternDiagrams[question];
    const classes = participants.map(([name, detail, parent, relation]) => [name, detail, '', parent, relation]);
    return classDiagramLayout(question, classes, trace.map(([index]) => index), trace.map(([,note]) => note));
  }
  const [scenario, classes] = lldClassModels[question];
  return classDiagramLayout(scenario, classes, classes.map((_,i) => i));
}

function classDiagramLayout(scenario, classes, steps, stepNotes) {
  const nodeWidth = 212, nodeHeight = 68, column = 318, row = 92, margin = 18;
  const depth = [], centerY = [];
  let leaves = 0;
  function place(index, level) {
    depth[index] = level;
    const children = classes.flatMap((entry, child) => entry[3] === index ? [child] : []);
    children.forEach(child => place(child, level + 1));
    centerY[index] = children.length ? (centerY[children[0]] + centerY[children.at(-1)]) / 2
      : margin + nodeHeight / 2 + row * leaves++;
  }
  place(0, 0);
  const components = classes.map(([name,,note], i) =>
    [margin + column * depth[i], centerY[i] - nodeHeight / 2, nodeWidth, nodeHeight, name, note]);
  const accents = ['mint','blue','violet','amber'];
  const nodes = classes.map(([,detail],i) => ({detail, accent:accents[depth[i] % accents.length]}));
  const edges = classes.slice(1).map((entry,i) => {
    const to = i + 1, from = entry[3];
    const start = components[from][0] + nodeWidth, end = components[to][0], bend = start + 18;
    return {from, to, accent:nodes[to].accent, label:entry[4], labelAt:[bend + 5, centerY[to] - 12],
      points:[[start,centerY[from]],[bend,centerY[from]],[bend,centerY[to]],[end,centerY[to]]].map(p => p.join(',')).join(' ')};
  });
  return {title:'Class diagram · ' + scenario, size:[2 * margin + column * Math.max(...depth) + nodeWidth,
    2 * margin + nodeHeight + row * (leaves - 1)], components, canvas:{nodes, edges},
    stepNotes, routes:[[scenario, steps]]};
}
