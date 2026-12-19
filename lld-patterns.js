'use strict';

// Each snippet runs independently using only Python's standard library.
const lldPatternGroups = [
  ['Creational design patterns', [
    ['Factory Method', 'Use it when a shared workflow needs to create a collaborator whose concrete type varies by implementation.', 'The exporter owns the export sequence. A subclass overrides the factory method that supplies its writer.', `class CsvWriter:
    def render(self, cells):
        import csv
        import io
        stream = io.StringIO()
        csv.writer(stream).writerow(cells)
        return stream.getvalue().rstrip()

class Exporter:
    def make_writer(self):
        raise NotImplementedError

    def export(self, cells):
        return self.make_writer().render(cells)

class CsvExporter(Exporter):
    def make_writer(self):
        return CsvWriter()

print(CsvExporter().export(["tea", "hot, black"]))`, 'tea,"hot, black"', 'If the caller can pass an existing writer directly, would a constructor parameter be simpler?'],
    ['Abstract Factory', 'Use it when several products must come from the same compatible family.', 'A view requests both controls from one theme factory. Changing the factory changes the whole family together.', `class LightTheme:
    def button(self):
        return "[Save]"
    def checkbox(self):
        return "[x]"

class DarkTheme:
    def button(self):
        return "<Save>"
    def checkbox(self):
        return "<x>"

def toolbar(theme):
    return f"{theme.button()} {theme.checkbox()}"

print(toolbar(LightTheme()))
print(toolbar(DarkTheme()))`, '[Save] [x]\n<Save> <x>', 'Adding a theme is straightforward. How many factories must change if every theme needs a slider?'],
    ['Builder', 'Use it when construction has optional steps and you want to validate the finished object before exposing it.', 'Build a report specification in stages, then take an immutable snapshot of its selected columns.', `class ReportBuilder:
    def __init__(self):
        self.columns = []

    def include(self, column):
        self.columns.append(column)
        return self

    def build(self):
        if not self.columns:
            raise ValueError("Select a column")
        return tuple(self.columns)

builder = ReportBuilder().include("sku")
first = builder.build()
builder.include("units")
print(first)
print(builder.build())`, "('sku',)\n('sku', 'units')", 'Would a dataclass with named arguments be enough if construction required only one step?'],
    ['Prototype', 'Use it when new objects should start from a configured template that is costly or tedious to recreate.', 'Clone a quiz template before editing the copy. The nested question list must be independent.', `from copy import deepcopy

template = {"title": "Quiz", "questions": ["Explain LRU"]}
practice = deepcopy(template)
practice["questions"].append("Design a cache")
print(len(template["questions"]), len(practice["questions"]))`, '1 2', 'Which immutable data can copies share? Which resources, such as open files, need an explicit cloning policy?'],
    ['Singleton', 'Use it when one process should share one instance, such as a read-only configuration registry.', 'A cached, zero-argument accessor supplies the same immutable configuration to sequential callers.', `from functools import lru_cache
from typing import NamedTuple

class Config(NamedTuple):
    currency: str

@lru_cache(maxsize=1)
def config():
    return Config("INR")

print(config() is config())
print(config().currency)`, 'True\nINR', 'A process-local cache cannot enforce uniqueness across workers. Concurrent first calls can also invoke the factory twice; use explicit startup construction if identity is critical.'],
  ]],
  ['Structural design patterns', [
    ['Adapter', 'Use it when a useful component already exists but its interface or units differ from what the caller expects.', 'The shipping service quotes whole kilograms. The adapter accepts grams and rounds up according to the carrier contract.', `class Carrier:
    def cents_for_kg(self, kg):
        return kg * 80

class GramQuote:
    def __init__(self, carrier):
        self.carrier = carrier

    def cents_for_grams(self, grams):
        return self.carrier.cents_for_kg((grams + 999) // 1000)

print(GramQuote(Carrier()).cents_for_grams(1200))`, '160', 'Who owns the rounding decision? Test 999, 1000 and 1001 grams.'],
    ['Bridge', 'Use it when two dimensions vary independently, such as message format and delivery channel.', 'An alert defines the message. Its channel handles delivery, so every alert type can use the same channel implementations.', `class ConsoleChannel:
    def send(self, text):
        print("Console:", text)

class Alert:
    def __init__(self, channel):
        self.channel = channel

    def publish(self, service):
        self.channel.send(f"{service} unavailable")

Alert(ConsoleChannel()).publish("Checkout")`, 'Console: Checkout unavailable', 'Could you add a billing alert and an email channel independently, without a class for every pairing?'],
    ['Composite', 'Use it when individual items and groups form a tree and must support the same operation.', 'Files return their own size. A folder sums its children, including nested folders, through the same size method.', `class File:
    def __init__(self, count):
        self.count = count

    def size(self):
        return self.count

class Folder:
    def __init__(self, *children):
        self.children = children

    def size(self):
        return sum(child.size() for child in self.children)

print(Folder(File(5), Folder(File(2), File(3))).size())`, '10', 'If your model also permits links to ancestor folders, how will traversal avoid cycles?'],
    ['Decorator', 'Use it when callers should be able to stack optional behavior around an operation that keeps the same interface.', 'Gift wrapping adds a charge to whichever quote function it wraps. The original quote still works independently.', `def base_quote():
    return 500

def gift_wrapped(quote):
    def total():
        return quote() + 75
    return total

print(base_quote(), gift_wrapped(base_quote)())`, '500 575', 'If another decorator applies a percentage discount, should wrapping be added before or after that discount?'],
    ['Facade', 'Use it when callers repeatedly coordinate the same subsystem operations and benefit from one stable entry point.', 'The kiosk hides the sequence of recording a sale and printing its receipt.', `class Ledger:
    def record(self, cents):
        return f"sale-{cents}"

class Printer:
    def receipt(self, sale_id):
        print("Receipt", sale_id)

class Kiosk:
    def __init__(self, ledger, printer):
        self.ledger = ledger
        self.printer = printer

    def checkout(self, cents):
        sale_id = self.ledger.record(cents)
        self.printer.receipt(sale_id)

Kiosk(Ledger(), Printer()).checkout(300)`, 'Receipt sale-300', 'If printing fails after the sale is recorded, which operation should a retry repeat?'],
    ['Flyweight', 'Use it when many objects repeat the same immutable state and memory usage matters.', 'Map markers share a style by color. Position remains specific to each marker.', `from functools import lru_cache
from typing import NamedTuple

class Style(NamedTuple):
    color: str

@lru_cache(maxsize=32)
def style(color):
    return Style(color)

first = (1, 2, style("blue"))
second = (6, 8, style("blue"))
print(first[2] is second[2], first[:2], second[:2])`, 'True (1, 2) (6, 8)', 'Would sharing still help if nearly every marker had a unique style?'],
    ['Proxy', 'Use it when a stand-in should control access to a service while exposing the same operation.', 'A lazy image proxy defers loading until the first draw and reuses the loaded image afterward.', `class Image:
    def __init__(self, name):
        print("Loading", name)
        self.name = name

    def draw(self):
        print("Drawing", self.name)

class LazyImage:
    def __init__(self, name):
        self.name = name
        self.image = None

    def draw(self):
        if self.image is None:
            self.image = Image(self.name)
        self.image.draw()

preview = LazyImage("map")
preview.draw()
preview.draw()`, 'Loading map\nDrawing map\nDrawing map', 'If loading fails, should the proxy cache that failure or allow the next draw to retry?'],
  ]],
  ['Behavioral design patterns', [
    ['Strategy', 'Use it when the same task has interchangeable algorithms selected by a caller or a policy.', 'Checkout takes a pricing function. The amount and the checkout implementation stay the same while the discount rule varies.', `def regular(cents):
    return cents

def student(cents):
    return cents * 80 // 100

def checkout(cents, pricing):
    return pricing(cents)

print(checkout(500, regular), checkout(500, student))`, '500 400', 'Do the strategies agree on units, rounding and supported inputs?'],
    ['State', 'Use it when an object responds differently to the same request as its lifecycle advances.', 'An order delegates advance to its current state. Each state decides the next valid transition.', `class Draft:
    def advance(self, order):
        order.state = Paid()

class Paid:
    def advance(self, order):
        order.state = Shipped()

class Shipped:
    def advance(self, order):
        raise ValueError("Already shipped")

class Order:
    def __init__(self):
        self.state = Draft()

    def advance(self):
        self.state.advance(self)

order = Order()
for _ in range(2):
    order.advance()
    print(type(order.state).__name__)`, 'Paid\nShipped', 'In a real checkout, which payment confirmation must arrive before a draft can become paid?'],
    ['Observer', 'Use it when several independent listeners should react to one event and the publisher should not need to know their specific types.', 'A small event publisher visits two subscribers in registration order when a seat becomes available.', `class Availability:
    def __init__(self):
        self.listeners = []

    def subscribe(self, listener):
        self.listeners.append(listener)

    def release(self, seat):
        for listener in tuple(self.listeners):
            listener(seat)

seats = Availability()
seats.subscribe(lambda seat: print("Display:", seat))
seats.subscribe(lambda seat: print("Waitlist:", seat))
seats.release("A3")`, 'Display: A3\nWaitlist: A3', 'Here notification is synchronous. Should one failing subscriber prevent later subscribers from running?'],
    ['Command', 'Use it when a request needs its own identity so it can be queued, logged or undone.', 'An insertion stores its target, location and text. The undo example assumes commands are undone in reverse order with no intervening external edits.', `class Insert:
    def __init__(self, buffer, position, text):
        self.buffer = buffer
        self.position = position
        self.text = text

    def execute(self):
        self.buffer[self.position:self.position] = self.text

    def undo(self):
        del self.buffer[self.position:self.position + len(self.text)]

line = list("cat")
command = Insert(line, 3, "s")
command.execute()
print("".join(line))
command.undo()
print("".join(line))`, 'cats\ncat', 'What additional information would an undoable delete command need to remember?'],
    ['Chain of Responsibility', 'Use it when an ordered set of handlers may resolve a request or pass it along.', 'First-line support handles password resets. Billing handles invoices. Requests that neither accepts reach a fallback.', `def dispatch(issue, handlers):
    for handler in handlers:
        answer = handler(issue)
        if answer is not None:
            return answer
    return "Escalate"

def support(issue):
    return "Send reset link" if issue == "password" else None

def billing(issue):
    return "Review invoice" if issue == "invoice" else None

print(dispatch("invoice", [support, billing]))
print(dispatch("refund", [support, billing]))`, 'Review invoice\nEscalate', 'If two handlers match the same request, which should be placed first?'],
    ['Iterator', 'Use it when callers should traverse a collection without depending on its representation or loading every item at once.', 'A shelf stores books in rows but exposes a single stream of titles through the Python iteration protocol.', `class Shelf:
    def __init__(self, rows):
        self.rows = rows

    def __iter__(self):
        for row in self.rows:
            yield from row

shelf = Shelf([["Dune"], [], ["Emma", "Jane Eyre"]])
print(" / ".join(shelf))`, 'Dune / Emma / Jane Eyre', 'Should an iterator reflect changes made to the shelf during traversal or iterate over a snapshot?'],
    ['Mediator', 'Use it when peer objects have many coordination rules and direct references would spread those rules across them.', 'Bidders communicate through an auction desk. The desk decides whether to accept a bid and notifies the previous leader.', `class AuctionDesk:
    def __init__(self):
        self.high = 0
        self.leader = None

    def offer(self, bidder, amount):
        if amount > self.high:
            previous = self.leader
            self.high, self.leader = amount, bidder
            if previous:
                previous.outbid()

class Bidder:
    def __init__(self, name):
        self.name = name

    def outbid(self):
        print(self.name, "was outbid")

desk = AuctionDesk()
desk.offer(Bidder("Mira"), 10)
desk.offer(Bidder("Dev"), 12)`, 'Mira was outbid', 'Should an unsuccessful bid notify the current leader? Which object owns that rule?'],
    ['Memento', 'Use it when a caller needs to undo changes without depending on the details of the object’s private state.', 'The editor creates an immutable snapshot. History can store it and later give it back to the editor.', `class Editor:
    def __init__(self, text):
        self.text = text
        self.cursor = len(text)

    def save(self):
        return (self.text, self.cursor)

    def restore(self, snapshot):
        self.text, self.cursor = snapshot

editor = Editor("draft")
saved = editor.save()
editor.text, editor.cursor = "updated", 0
editor.restore(saved)
print(editor.text, editor.cursor)`, 'draft 5', 'How much memory would full snapshots consume for a large document with frequent edits?'],
    ['Template Method', 'Use it when the sequence of a workflow is stable but subclasses need to customize particular steps.', 'The parent defines the import pipeline. A concrete importer supplies its parsing step.', `class Importer:
    def run(self, raw):
        values = self.parse(raw)
        return [value for value in values if value]

    def parse(self, raw):
        raise NotImplementedError

class LineImporter(Importer):
    def parse(self, raw):
        return [line.strip() for line in raw.splitlines()]

print(LineImporter().run(" apple \\n\\n pear "))`, "['apple', 'pear']", 'If just one step varies, would supplying a parsing function be easier than maintaining subclasses?'],
    ['Visitor', 'Use it when element types are stable and new operations over those types are added often.', 'Files and folders dispatch to distinct methods on a visitor. Another visitor can produce a listing using the same tree.', `class File:
    def __init__(self, size):
        self.size = size

    def accept(self, visitor):
        return visitor.file(self)

class Folder:
    def __init__(self, children):
        self.children = children

    def accept(self, visitor):
        return visitor.folder(self)

class SizeVisitor:
    def file(self, node):
        return node.size

    def folder(self, node):
        return sum(child.accept(self) for child in node.children)

print(Folder([File(2), File(5)]).accept(SizeVisitor()))`, '7', 'Adding a visitor is straightforward. What must every existing visitor do when a new element type appears?'],
    ['Interpreter', 'Use it when a small, stable rule language can be represented as a tree of expressions.', 'A price filter combines two expressions. Each node interprets itself against the same price in cents.', `class AtLeast:
    def __init__(self, threshold):
        self.threshold = threshold

    def matches(self, cents):
        return cents >= self.threshold

class Below:
    def __init__(self, threshold):
        self.threshold = threshold

    def matches(self, cents):
        return cents < self.threshold

class And:
    def __init__(self, left, right):
        self.left, self.right = left, right

    def matches(self, cents):
        return self.left.matches(cents) and self.right.matches(cents)

rule = And(AtLeast(100), Below(200))
print([price for price in (99, 100, 199, 200) if rule.matches(price)])`, '[100, 199]', 'How much more grammar and error reporting could you support before choosing a dedicated parser?'],
  ]],
];
