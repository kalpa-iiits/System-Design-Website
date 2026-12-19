'use strict';

// Use the study reader's existing lesson blocks and interactive diagram player.
const lldFoundationLessons = [];
function foundationLesson({title, idea, example, concepts, code, output, nodes, steps, check, practice}) {
  patternDiagrams[title] = [nodes, steps];
  lldFoundationLessons.push([title, idea, example, check, [
    ['heading', 'Design decisions'], ['list', concepts],
    ['pattern-diagram', title], ['heading', 'Try the Python example'],
    ['code', code], ['output', output],
    ['heading', 'Apply it to a design question'],
    ['study-links', practice.map(([number, name]) => ({title:name, href:'#lld/interview/' + number}))],
  ]]);
}

foundationLesson({
  title: 'Python objects, attributes and method calls',
  idea: 'A class defines the data and operations a kind of object can have. Calling Ticket("C7") creates an instance, one particular ticket. Calling it again creates a second ticket with its own data.',
  example: 'Two drivers park in C7 and C8. The first pays 400 cents. If paying C7 also marks C8 paid, the model has put the payment state in the wrong place.',
  concepts: [
    '__init__ sets the starting values on each new object. self identifies the instance receiving this call. self.paid on the C7 ticket and self.paid on the C8 ticket are separate attributes.',
    'A method is a function accessed through an object. In desk.settle(first, 400), Python supplies desk as the first argument to settle. Inside settle, ticket.pay(cents) calls a method on a different object, the ticket the caller supplied.',
    'None means no payment has been recorded. An amount of zero could be a valid free stay, so checking paid is None is more precise than testing whether the amount is positive.',
  ],
  code: `class Ticket:
    def __init__(self, spot):
        self.spot = spot
        self.paid = None

    def pay(self, cents):
        if self.paid is None:
            self.paid = cents
        return self.paid

class ExitDesk:
    def settle(self, ticket, cents):
        return ticket.pay(cents)

first = Ticket("C7")
second = Ticket("C8")
desk = ExitDesk()
print(first.spot, desk.settle(first, 400))
print(second.spot, second.paid)
print("Receipt on retry:", desk.settle(first, 400))`,
  output: 'C7 400\nC8 None\nReceipt on retry: 400',
  nodes: [['ExitDesk','settle(ticket, cents)'],['C7 ticket','paid = None → 400',0,'settles'],['C8 ticket','paid = None',0,'can settle']],
  steps: [[1,'Construct the first Ticket. Its spot is C7 and its paid attribute starts as None.'],[2,'Construct the second Ticket. It has its own paid attribute, also None.'],[0,'Pass the C7 ticket and 400 to settle. The desk delegates to that particular ticket.'],[1,'pay records 400. On retry it returns the stored amount.'],[2,'Reading the second ticket still gives None because settle never received this instance.']],
  check: 'Suppose alias = first. After paying through alias, what would first.paid show? It would show 400 because both names refer to the same instance. Creating second with Ticket("C8") is what gave it independent state.',
  practice: [[1,'Design a parking lot']],
});

foundationLesson({
  title: 'Class relationships, ownership and cardinality',
  idea: 'Draw one box for each kind of object. A line tells you how two kinds are connected. Cardinality answers “how many?” Read 1 as exactly one, 0..1 as optional and at most one, and * as zero or more.',
  example: 'A floor contains parking spots. A ticket points to the spot used during one stay. Closing the ticket should make C7 available again; it should never remove C7 from the floor.',
  concepts: [
    'Composition describes a whole and its parts. In this model the floor creates and manages its spots. One floor can have many spots; each installed spot belongs to one floor.',
    'Association is a lasting reference. Each ticket refers to exactly one spot. A spot can appear in many historical tickets, while at most one stay may occupy it at a time. Those counts describe different time frames.',
    'Dependency means using a collaborator to do a job. The receipt function reads a ticket passed by the caller and keeps no reference after returning. These are model decisions; Python does not enforce ownership or cardinality for you.',
  ],
  code: `class Spot:
    def __init__(self, name):
        self.name = name
        self.occupied = False

class Floor:
    def __init__(self, names):
        self.spots = [Spot(name) for name in names]

class Ticket:
    def __init__(self, spot):
        if spot.occupied:
            raise ValueError("Already occupied")
        self.spot = spot
        self.closed = False
        spot.occupied = True

    def close(self):
        if not self.closed:
            self.spot.occupied = False
            self.closed = True

def receipt(ticket):
    return "Released " + ticket.spot.name if ticket.closed else "Still parked"

floor = Floor(["C7", "C8"])
ticket = Ticket(floor.spots[0])
ticket.close()
print(receipt(ticket))
print("Installed spots:", len(floor.spots))
print("C7 available:", not floor.spots[0].occupied)`,
  output: 'Released C7\nInstalled spots: 2\nC7 available: True',
  nodes: [['Floor','spots'],['Spot C7','occupied',0,'contains'],['Ticket','spot, closed',1,'referenced by'],['receipt','receipt(ticket)',2,'used by']],
  steps: [[0,'Floor creates two distinct spots and retains both.'],[1,'C7 starts free. It remains part of the floor throughout the example.'],[2,'The ticket refers to C7 and marks it occupied. Closing once releases occupancy.'],[3,'Read the closed ticket to print Released C7. The function never owns the physical spot.'],[0,'Count the installed spots after closing. The floor still contains both.']],
  check: 'If a second driver takes C7, should retrying close on the first ticket release it? No. The closed flag makes that old request harmless. Ownership of a physical spot and permission to end a stay are separate responsibilities.',
  practice: [[1,'Design a parking lot'],[24,'Design a library lending system']],
});

foundationLesson({
  title: 'Interfaces and service contracts',
  idea: 'An interface says which operation a caller can invoke. A contract also says which inputs are valid, what success guarantees, and what the caller can rely on after failure. A matching method name alone cannot guarantee matching behavior.',
  example: 'A customer requests movie seats B5 and B6 together. B5 is already sold. Selling B6 while returning an error would leave the customer with an unwanted partial purchase.',
  concepts: [
    'Input rule (precondition): the request names at least one seat, has no repeated IDs, and refers to known seats for this show. Report malformed input separately from a valid request for unavailable seats.',
    'Success rule (postcondition): return the requested IDs and mark all of them sold. Failure rule: if even one is unavailable, report the conflict and leave the show exactly as it was.',
    'The Protocol below describes the operation a Python caller needs. To check its behavior, run the same success and rejection scenarios against every implementation. This example handles one request at a time; concurrent writers need an atomic claim.',
  ],
  code: `from typing import Protocol

class SeatSales(Protocol):
    def book(self, seats: tuple[str, ...]) -> tuple[str, ...]: ...

class Show:
    def __init__(self, known, sold):
        self.known = set(known)
        self.sold = set(sold)

    def book(self, seats):
        requested = set(seats)
        if not seats or len(requested) != len(seats) or not requested <= self.known:
            raise ValueError("Invalid seat request")
        if requested & self.sold:
            raise ValueError("Seat unavailable")
        self.sold.update(requested)
        return seats

def reserve(service: SeatSales, seats):
    return service.book(seats)

show = Show(["B4", "B5", "B6"], ["B5"])
try:
    reserve(show, ("B5", "B6"))
except ValueError as error:
    print(error)
print("B6 still free:", "B6" not in show.sold)
print("Booked:", reserve(show, ("B4", "B6")))`,
  output: "Seat unavailable\nB6 still free: True\nBooked: ('B4', 'B6')",
  nodes: [['reserve','reserve(service, seats)'],['SeatSales','book(seats)',0,'requires'],['Show','known, sold',1,'implemented by']],
  steps: [[0,'The caller asks for B5 and B6 as one group.'],[1,'The interface specifies book. Its behavioral promise is that a group succeeds or fails together.'],[2,'Check all seats before updating the sold set. Finding B5 sold rejects the entire operation.'],[0,'Observe that B6 remains free and submit B4 with B6 instead.'],[2,'Both requested seats are now free. Mark both sold and return their IDs.']],
  check: 'Would an implementation that sells one seat at a time satisfy SeatSales? Its signature might match, but selling B6 and then failing on B5 breaks the failure guarantee. Test the state of B6 after the rejection.',
  practice: [[2,'Design a movie ticket booking system']],
});

foundationLesson({
  title: 'Choosing locks, version checks and uniqueness constraints',
  idea: 'A race occurs when two requests look valid separately but their combined result breaks a rule. Start by writing down the rule and identifying everyone who can change its state.',
  example: 'Two gates see C7 as free. Two editors start from flag version zero. Two workers receive the same renewal. All three involve two writers, but each needs a different guarantee.',
  concepts: [
    'Lock: give one caller exclusive access while it checks and changes shared state. For C7, keep the availability check and claim inside the same lock. A Python thread lock covers only callers sharing that lock in the same process.',
    'Version check: let both editors read version zero. At save time update only if the stored version still equals the expected version. A stale editor must reread the newer work. In SQL, include the expected version in the UPDATE condition and check its affected-row count.',
    'Uniqueness constraint: name the fact that can exist only once. PRIMARY KEY(subscription, period) lets the database arbitrate competing invoice inserts even across processes. On replay, read the original invoice and verify the request terms.',
  ],
  code: `import sqlite3
from threading import Lock

class Gate:
    def __init__(self):
        self.lock = Lock()
        self.owner = None

    def claim(self, driver):
        with self.lock:
            if self.owner is not None:
                return False
            self.owner = driver
            return True

gate = Gate()
print("Gate claims:", gate.claim("A"), gate.claim("B"))

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE flag (id INTEGER PRIMARY KEY, version INTEGER, enabled INTEGER)")
db.execute("INSERT INTO flag VALUES (1, 0, 0)")

def publish(expected, enabled):
    changed = db.execute(
        "UPDATE flag SET version = version + 1, enabled = ? WHERE id = 1 AND version = ?",
        (enabled, expected))
    return changed.rowcount == 1

print("Flag edits:", publish(0, 1), publish(0, 0))
db.execute("CREATE TABLE invoice (sub TEXT, period INTEGER, PRIMARY KEY(sub, period))")
for _ in range(2):
    db.execute("INSERT INTO invoice VALUES ('A', 1) ON CONFLICT(sub, period) DO NOTHING")
print("Invoices:", db.execute("SELECT COUNT(*) FROM invoice").fetchone()[0])
db.close()`,
  output: 'Gate claims: True False\nFlag edits: True False\nInvoices: 1',
  nodes: [['Two requests','competing operations'],['Gate','lock + claim',0,'claim C7'],['Flag row','conditional UPDATE',0,'publish edits'],['Invoice table','composite primary key',0,'renew twice']],
  steps: [[0,'Consider the requests in the order A then B. The demo chooses this order so its output is repeatable.'],[1,'A leaves the locked section with C7 claimed. B enters afterwards and observes the claim.'],[2,'Both editors supply version zero. The first update advances it to one. The second matches zero rows.'],[3,'Both renewal inserts use the same subscription and period. The database accepts one row.']],
  check: 'Would a lock in gate A protect a separate server at gate B? No. Put the actual claim at a shared owner, for example an atomic database update. The important question is which state all writers must consult.',
  practice: [[1,'Design a parking lot'],[29,'Design a feature flag evaluator'],[31,'Design a subscription renewal engine']],
});

foundationLesson({
  title: 'Recovering after partial failure',
  idea: 'A request and its reply are separate events. A timeout tells you the reply was missing. The operation might have failed, might still be running, or might already have succeeded.',
  example: 'Printer J7 produces a page and disconnects before acknowledging it. Repeating the print command blindly could produce a second physical copy. The spooler must preserve the identity of the uncertain job.',
  concepts: [
    'Before dispatch, give the logical job a stable ID and record the attempt. Distinguish queued, sending, unknown and confirmed. An explicit rejection before printing and a lost acknowledgment after printing need different recovery actions.',
    'Reconciliation means asking what happened to the existing attempt. Query the device using J7. With a confirmed printed result, update local status. If the device cannot answer reliably, keep the outcome unknown and escalate or wait.',
    'A retry is safe when the device guarantees deduplication for that identity and payload, or when reliable evidence proves the previous attempt could never execute. A local flag alone cannot guarantee exactly one physical page after a crash.',
  ],
  code: `class Printer:
    def __init__(self):
        self.completed = set()
        self.pages = 0

    def submit(self, key):
        self.pages += 1
        self.completed.add(key)
        raise TimeoutError("Acknowledgment lost")

    def status(self, key):
        return "printed" if key in self.completed else "unknown"

class Spooler:
    def __init__(self, printer):
        self.printer = printer
        self.jobs = {}

    def run(self, key):
        if key in self.jobs:
            self.jobs[key] = self.printer.status(key)
        else:
            self.jobs[key] = "sending"
            try:
                self.printer.submit(key)
                self.jobs[key] = "printed"
            except TimeoutError:
                self.jobs[key] = "unknown"
        return self.jobs[key]

printer = Printer()
spooler = Spooler(printer)
print("First response:", spooler.run("J7"))
print("After reconciliation:", spooler.run("J7"))
print("Physical pages:", printer.pages)`,
  output: 'First response: unknown\nAfter reconciliation: printed\nPhysical pages: 1',
  nodes: [['Spooler','jobs[J7]'],['Printer','submit(J7), status(J7)',0,'calls'],['Physical page','pages = 1',1,'produces']],
  steps: [[0,'Record J7 as sending before submitting it. The example uses memory; crash recovery requires durable storage for job and attempt identity.'],[1,'The printer accepts J7 and tracks the job under that ID.'],[2,'One page is produced. Losing the reply cannot undo that physical effect.'],[0,'The spooler records unknown and later looks up the existing job.'],[1,'Status reports printed. No second submit is issued.'],[0,'Record the confirmed outcome and check that the page count remains one.']],
  check: 'Suppose the device loses its job history and reports unknown. Can you safely send J7 again? You lack evidence that printing failed. With a non-deduplicating device, keep the uncertainty visible instead of risking a duplicate page.',
  practice: [[41,'Design a print spooler'],[8,'Design an ATM']],
});

foundationLesson({
  title: 'Choosing data structures inside a class',
  idea: 'List the questions your class must answer quickly. A map answers “where is this key?” An ordered sequence answers “which item was used least recently?” A cache with limited capacity needs both answers.',
  example: 'A cache holds A and B. Reading A refreshes it. When C arrives, B should be evicted even though A was inserted first. The order tracks use, not just insertion.',
  concepts: [
    'A plain list stores order, but locating an arbitrary key may scan every entry. A dictionary finds a key in expected constant time. In a hand-built LRU, map each key to a node in a doubly linked list so you can unlink that exact node and move it to the recent end.',
    'Keep one invariant: every resident key appears once in the lookup structure and once in recency order. A successful get changes order. Eviction must remove the victim from both views; otherwise an evicted key might still be found.',
    'Python’s OrderedDict packages lookup and reordering behind one interface. The oldest item is at the left here. move_to_end marks a hit as newest, and popitem(last=False) removes the oldest. With capacity K, storage is O(K); these operations take expected O(1) time.',
  ],
  code: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        if capacity < 1:
            raise ValueError("Capacity must be positive")
        self.capacity = capacity
        self.items = OrderedDict()

    def put(self, key, value):
        self.items[key] = value
        self.items.move_to_end(key)
        if len(self.items) > self.capacity:
            self.items.popitem(last=False)

    def get(self, key):
        value = self.items[key]
        self.items.move_to_end(key)
        return value

cache = LRUCache(2)
cache.put("A", 1)
cache.put("B", 2)
print("Oldest first:", list(cache.items))
print("Read A:", cache.get("A"))
print("After hit:", list(cache.items))
cache.put("C", 3)
print("After eviction:", list(cache.items))
try:
    cache.get("B")
except KeyError:
    print("B: miss")`,
  output: "Oldest first: ['A', 'B']\nRead A: 1\nAfter hit: ['B', 'A']\nAfter eviction: ['A', 'C']\nB: miss",
  nodes: [['LRUCache','get / put'],['Key lookup','items[key]',0,'finds value'],['Recency order','oldest → newest',0,'updates order']],
  steps: [[0,'Insert A and B. Capacity is two, so both entries fit.'],[1,'Look up A and return its stored value, 1.'],[2,'Move A to the recent end. B is now oldest.'],[0,'Insert C. Three entries exceed the limit of two.'],[2,'Remove B from the oldest end, leaving A then C.'],[1,'A subsequent lookup for B raises KeyError. Lookup and eviction agree.']],
  check: 'What happens if put updates A’s value but never refreshes its position? If writes count as use, the next eviction may remove the just-updated key. Test a write hit separately from a read hit.',
  practice: [[14,'Design an LRU cache'],[42,'Design a build artifact cache']],
});
