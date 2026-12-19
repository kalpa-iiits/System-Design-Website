'use strict';

// Keep mock order stable so saved links and reading progress survive additions.
const lldMocks = [
  ['Product workflows', 'Design a bicycle docking station',
    'A rider takes a bicycle from one station and returns it at another. Sketch the objects, define checkout and return, then trace a trip when the destination is nearly full.',
    'The dock locks the bike but the return response never reaches the phone. What should retrying do?',
    'Separate Bike, Dock and Trip identities. A dock owns one physical slot. A trip records custody and start time. Decide whether a reservation promises an empty dock at the destination.',
    'Trace bike B leaving slot 2 and entering slot 9. Commit one return against the trip ID after physical confirmation. A replay retrieves the same receipt. If the sensor outcome is unknown, keep a pending return instead of freeing the slot.',
    'Demonstrate a full station without ending the trip, and a repeated return without charging twice.',1],
  ['Product workflows', 'Design a course waitlist',
    'A course has three seats. Students enroll, cancel, or join a waitlist. Design the handoff when someone cancels.',
    'A promoted student has one day to accept. Another student tries to enroll while that offer is pending.',
    'Course owns capacity; Enrollment and WaitlistEntry represent different states. Offer reserves a seat for one student until a deadline.',
    'With three active students, queue D then E. One cancellation creates one offer for D. On expiry, promote E atomically. Check the deadline inside accept even if the expiry worker is late.',
    'Prove active enrollments plus live offers never exceeds three. Test acceptance exactly at expiry.',2],
  ['Product workflows', 'Design a restaurant table coordinator',
    'A host seats walk-in parties and also honors reservations. Design how tables become ready, occupied and available after cleaning.',
    'A party of six needs two adjacent tables; the second table is claimed by another host.',
    'Keep Party, Table, Reservation and Seating separate. The allocator proposes a compatible table set. A successful seating owns all selected tables.',
    'For a six-person party, tentatively choose a four-top and a two-top. Commit both claims or neither. After departure move both to cleaning; only a cleaning confirmation makes them allocatable.',
    'Show that combining tables cannot partially seat a party. State the policy for a late reservation.',4],
  ['Product workflows', 'Design a package returns desk',
    'A customer returns some units from an order. Model receipt, inspection and refund for each accepted unit.',
    'Two clerks scan the same returned unit. A refund provider times out after accepting its refund.',
    'Use a ReturnAuthorization, identifiable return lines, Inspection and RefundAttempt. Cap accepted quantity by purchased quantity less previously accepted returns.',
    'For an order of three mugs, accept two and reject a duplicate scan. Issue one refund per accepted line or group under a stable key. On timeout reconcile that key before issuing another refund.',
    'Explain what happens to stock after a damaged return. Distinguish receipt of the parcel from eligibility for refund.',10],
  ['Product workflows', 'Design a timed exam session',
    'A candidate starts an exam, saves answers, and submits once. Define how the server enforces the deadline.',
    'Autosave and final submission arrive out of order from two browser tabs.',
    'Exam defines the questions. Attempt owns server deadline, answer versions and final state. A Submission is a frozen snapshot.',
    'Save answer version 4, then submit using version 4. Reject a delayed save for version 3 and any edit after submission. Retrying submit returns the original snapshot.',
    'Test the deadline instant. Explain whether an already-sent but late-arriving response counts and how your contract communicates that choice.',13],
  ['Components and policies', 'Design a configuration rollout',
    'Publish configurations to devices in waves. A device acknowledges the revision it applied. Design a pause and rollback.',
    'An old acknowledgment arrives after a rollback starts.',
    'Separate immutable Revision, Rollout and DeviceStatus. A rollout step has a generation ID; each device records the last applied revision and generation.',
    'Roll out R2 to two devices. Pause after one reports a failure. Roll back by issuing a new generation targeting R1; an acknowledgment tagged with the old generation cannot complete the rollback.',
    'Show that rollback preserves history. Name which operation is safe to retry and what key identifies it.',29],
  ['Components and policies', 'Design a photo library with albums',
    'A photo can appear in several albums. Add, remove and restore photos without accidentally deleting shared image data.',
    'Two albums refer to the same image, and one album is deleted while a restore operation is pending.',
    'Photo owns image identity. Album owns memberships. A separate trash or retention record determines when the underlying asset may be deleted.',
    'Place P in A and B. Remove A; B still resolves P. Move P to trash, restore it within the retention window, then test an expired restore. Make cleanup recheck eligibility before deleting data.',
    'Distinguish removing a membership from deleting the image. Specify what repeated delete and restore return.',18],
  ['Components and policies', 'Design a print spooler',
    'Users submit print jobs to compatible printers and can cancel queued work. Model queues, dispatch and job status.',
    'The printer finishes the job, then disconnects before acknowledging it.',
    'PrintJob owns document identity and requested options. Dispatcher claims jobs. PrinterAdapter reports device job IDs and physical outcomes.',
    'Queue a color job, reject a monochrome-only printer, claim it on a color device and record the device job ID. On a lost acknowledgment query device status or flag it for reconciliation.',
    'Distinguish cancellation before claim from cancellation after printing starts. Explain how to avoid printing a second copy on retry.',19],
  ['Components and policies', 'Design a build artifact cache',
    'Build workers store and reuse artifacts by build inputs. Bound storage by total bytes and support overlapping requests for the same missing artifact.',
    'One missing artifact is larger than the whole cache and another build fails halfway through publishing.',
    'ArtifactKey identifies inputs. Entry records size and readiness. A per-key in-flight record coordinates builders while an eviction policy tracks resident bytes.',
    'On two misses for K, one worker builds and another waits. Publish the completed artifact atomically. On failure wake waiters with an error. Bypass caching an oversized result under the selected policy.',
    'Show why an entry-count limit is insufficient and why readers cannot observe half a file.',14],
  ['Components and policies', 'Design a document approval workflow',
    'A draft needs review by both Finance and Legal before publication. A revision may be submitted while a reviewer is reading.',
    'Finance approves version 2 just after the author submits version 3.',
    'Keep Document, immutable Revision, Approval and Publication distinct. Approval keys include reviewer role and revision ID.',
    'Record Finance approval for v2; v3 starts with its own set. Legal approval for v3 cannot combine with Finance approval for v2. Publish only if both valid approvals refer to the current version.',
    'Test duplicate votes, a superseded revision and a repeated publish. Explain whether the author can approve their own work.',32],
  ['State and consistency', 'Design an employee leave tracker',
    'Employees request leave against an annual allowance. Managers approve or deny, and employees can cancel.',
    'Two overlapping requests for the same employee are approved by different managers.',
    'LeaveRequest owns dates and state. A balance ledger records reservations and debits. Select an explicit working-day calendar and overlap convention.',
    'With five days remaining, accepting a three-day request reserves or deducts exactly three. Serialize overlapping approvals at the employee boundary. A cancellation releases only the days actually held.',
    'Walk a request across a holiday and a year boundary. Explain how an amendment to an approved request is audited.',12],
  ['State and consistency', 'Design a leaderboard with ties',
    'Record match results and return the top players. Select a ranking rule for ties and explain how a corrected result changes ranks.',
    'The same match result is delivered twice, then a referee corrects the score.',
    'MatchResult has an ID and version. ScoreLedger applies contributions. RankingPolicy defines competition or dense ranking and deterministic display order.',
    'Post two equal scores and show their ranks. A duplicate match version changes nothing. Replace a result by reversing its old contribution before applying the corrected one.',
    'Use a three-way tie and a correction in tests. Make sorting and storage costs explicit for the expected player count.',9],
  ['State and consistency', 'Design a conference session check-in',
    'A ticket holder may enter one session at a time. Track reservations, actual attendance and capacity at the door.',
    'Two scanners claim the last available seat and one scanner temporarily goes offline.',
    'Session owns capacity. Ticket identifies entitlement. Attendance records entry and exit; a reservation does not prove physical presence.',
    'Two attempts for the last seat meet at a conditional check-in. One succeeds. Replaying its scan returns the existing attendance. Offline scanners need an explicit policy, such as preallocated quotas or declining new claims.',
    'State which guarantee you can keep during disconnection and show how duplicate scans are reconciled.',3],
];

const lldFollowUps = {
  'Design a parking lot':['Can the free-space display be eventually consistent?', 'Yes, if it is advisory. The gate must still claim a compatible spot atomically. Test that a stale display never gives two drivers the same spot.'],
  'Design a movie ticket booking system':['Can a user renew a hold while another user claims it?', 'Condition the renewal on hold identity, ownership and the original deadline. Serialize renewal with reclaim; a stale renewal must not extend the new holder’s seats.'],
  'Design a meeting room scheduler':['What happens to a booking when a move fails?', 'Check and replace the interval within one reservation transaction. A conflict preserves the original interval and organizer.'],
  'Design a hotel reservation system':['Can nightly inventory be positive while no single room is available for the whole stay?', 'Yes. Split availability across rooms can satisfy nightly totals. If continuous occupancy is promised, check a physical-room calendar or explicitly allow reassignment.'],
  'Design a car rental service':['Which rate applies if prices change during the rental?', 'Freeze the agreed tariff and included allowances on the agreement at pickup. Price late time and excess distance against that version.'],
  'Design an elevator controller':['What if a car goes offline after a hall call was assigned?', 'Keep unserved hall calls distinguishable from onboard destinations. Requeue an unserved hall call after releasing the failed assignment.'],
  'Design a vending machine':['How can total cash be sufficient while change is impossible?', 'A till holding only quarters cannot return 35 cents. Plan the exact combination before committing stock or customer credit.'],
  'Design an ATM':['How should a restart handle an uncertain dispense?', 'Match the durable withdrawal ID against device and bank records. Keep it pending until delivery can be reconciled; blindly dispensing again can duplicate cash.'],
  'Design an expense splitter':['How do you correct an expense after someone has partly settled?', 'Add a referenced reversal and a corrected expense. Keep settlements as independent postings, then recompute the net obligations.'],
  'Design a shopping cart and checkout':['What if authorization succeeds but creating the order times out?', 'Find the original checkout attempt by key. Reconcile authorization and stock before creating the order or compensating either operation.'],
  'Design a food delivery order':['Can a replacement courier use the original pickup confirmation?', 'Version the assignment. Accept pickup only from the current courier on the current assignment, while the order is ready.'],
  'Design a wallet and transfer ledger':['How would you detect a balance that drifted from its ledger?', 'Rebuild balances from postings up to a consistent checkpoint. Compare against the balance snapshot at that same checkpoint; investigate discrepancies without deleting entries.'],
  'Design an auction':['How do you enforce a bid near the deadline when clients have different clocks?', 'Use authoritative server time inside the serialized bid decision. Document whether the deadline instant is exclusive and test bids on both sides.'],
  'Design an LRU cache':['What changes if capacity is measured in bytes?', 'Track entry weight. On insertion or replacement, adjust total bytes and evict from the tail until under budget. Define a bypass or rejection policy for oversized entries.'],
  'Design a rate limiter':['How do you evict idle buckets without giving clients extra tokens?', 'Remove a bucket only after it would have refilled completely. Coordinate removal with concurrent consumption so a stale bucket and a new one cannot both admit requests.'],
  'Design a logging framework':['What if the application shuts down while a sink is blocked?', 'Stop new admissions, drain accepted records up to a deadline and report any undelivered count. Keep the error path independent of the blocked sink.'],
  'Design a notification service':['Can a user unsubscribe after a message has been queued?', 'Recheck channel consent before dispatch. Record suppression as a terminal outcome while preserving the original intent and other channels’ outcomes.'],
  'Design an in-memory file system':['How do you move a directory without introducing a cycle?', 'Resolve both parents before changing links. Reject a destination inside the moving subtree, then relink under a single write boundary.'],
  'Design a task scheduler':['What happens when an earlier job arrives while a worker sleeps?', 'Wake the worker when the minimum deadline changes. Recheck the heap after waking because cancellation or another insertion may have changed the next job.'],
  'Design a publish–subscribe broker':['Can a consumer commit offset 12 before 11?', 'It may record the acknowledgment separately. Advance its durable cursor only over a contiguous acknowledged prefix so a restart cannot skip 11.'],
  'Design a chess game':['Why is board occupancy alone insufficient for undo?', 'Undo must also restore turn, castling rights and en passant state, plus any draw-related counters used by the game. Store a position snapshot or a complete reversible delta.'],
  'Design a tic-tac-toe game':['Would row counters still work for four in a row on a larger board?', 'A row total cannot distinguish contiguous from separated marks. Check neighboring runs through the new move or maintain segment information.'],
  'Design snakes and ladders':['How can you replay a game after changing the dice implementation?', 'Persist the actual rolls and the board and rule versions. Drive the same transition function with recorded rolls, including extra-turn rules.'],
  'Design a library lending system':['Who gets the copy if a pickup offer expires as the patron arrives?', 'Use one deadline rule in both pickup and promotion. Atomically claim the live offer or advance it once, so two patrons cannot acquire one copy.'],
  'Design a ride matching service':['Can the same driver accept two different rides at once?', 'Guard driver availability and request ownership in one assignment. Uniqueness only on the request would still permit the driver to own two trips.'],
};

function lldFollowUpBlock(title, extension) {
  if (lldFollowUps[title]) return ['lld-follow-up', lldFollowUps[title]];
  const cut = extension.indexOf('?') + 1;
  return ['lld-follow-up', [extension.slice(0, cut), extension.slice(cut).trim()]];
}

function lldMockSource() {
  const cards = [], groups = [];
  for (const [category, title, prompt, twist, model, trace, check, related] of lldMocks) {
    let group = groups.at(-1);
    if (!group || group.title !== category) {
      group = {title:category, start:cards.length, count:0};
      groups.push(group);
    }
    group.count++;
    cards.push({title, prompt, twist, blocks:[
      ['heading','Object model'], ['paragraph',model],
      ['heading','Trace and follow-up'], ['paragraph',trace],
      ['heading','Check your answer'], ['paragraph',check],
      ['list',['Name the object that enforces the key rule.','Walk through one success and one rejected request using concrete values.','Show a test that would fail if the rule were broken.']],
      ['heading','Worked problem to revisit'],
      ['study-links',[{title:aiSourceIndex.lld.find(source => source.mode === 'interview').cards[related - 1].title,
        href:'#lld/interview/' + related}]],
    ]});
  }
  aiSourceContent.set('lld-mock', cards);
  return {id:'lld-mock', mode:'mock', source:'LLD', title:'LLD mock interviews', count:cards.length, groups,
    cards:cards.map(({title,prompt,twist}) => ({title,prompt,twist}))};
}
