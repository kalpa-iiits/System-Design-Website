'use strict';

// Standalone Python 3.10+ examples. Outputs were captured from each script.
const lldPythonExamples = {
  "Design a parking lot": {
    intro: "A driver needs a place to leave a car and a receipt when leaving. A spot is the physical space; a ticket is the record of one stay.",
    estimate: "With 3 floors of 100 spots, selecting the last free spot can inspect 300 entries. A free list per vehicle type reduces the search but must stay consistent when a car leaves.",
    scope: "One process handles arrivals in sequence. Payment is assumed successful at exit. Two real gates need a shared atomic claim and a separate payment confirmation.",
    code: `from dataclasses import dataclass

@dataclass
class Spot:
    name: str
    kind: str
    vehicle: str = ""

    def claim(self, plate):
        if self.vehicle:
            raise ValueError("Spot occupied")
        self.vehicle = plate

@dataclass
class Floor:
    spots: list

class AllocationPolicy:
    def select(self, kind, spots):
        for spot in spots:
            if spot.kind == kind and not spot.vehicle:
                return spot
        raise ValueError("Lot full")

class RatePolicy:
    def price(self, ticket, minute):
        hours = (minute - ticket.entered + 59) // 60
        return hours * 200

@dataclass
class Ticket:
    spot: Spot
    entered: int
    rate: RatePolicy
    paid: int | None = None

    def close(self, minute):
        if minute < self.entered:
            raise ValueError("Exit before entry")
        if self.paid is None:
            self.paid = self.rate.price(self, minute)
            self.spot.vehicle = ""
        return self.paid

class Lot:
    def __init__(self, floors):
        self.floors = floors
        self.active = {}
        self.policy = AllocationPolicy()

    def enter(self, plate, kind, minute):
        if plate in self.active:
            raise ValueError("Already parked")
        spots = (s for floor in self.floors for s in floor.spots)
        spot = self.policy.select(kind, spots)
        spot.claim(plate)
        ticket = Ticket(spot, minute, RatePolicy())
        self.active[plate] = ticket
        return ticket

    def exit(self, ticket, minute):
        plate = ticket.spot.vehicle
        if ticket.paid is None and self.active.get(plate) is not ticket:
            raise ValueError("Unknown ticket")
        charge = ticket.close(minute)
        if self.active.get(plate) is ticket:
            del self.active[plate]
        return charge

# Step 1: Create one floor with one empty car spot named C7.
lot = Lot([Floor([Spot("C7", "car")])])
# Step 2: At 09:10 the allocation policy finds C7. Claiming it stores K on the spot.
ticket = lot.enter("K", "car", 9 * 60 + 10)
print("Assigned:", ticket.spot.name)
# Step 3: At 11:05, 115 minutes round up to two hours. A repeated exit returns the saved charge.
print("Paid:", lot.exit(ticket, 11 * 60 + 5), "cents")
print("Receipt on retry:", lot.exit(ticket, 11 * 60 + 6))`,
    output: "Assigned: C7\nPaid: 400 cents\nReceipt on retry: 400",
  },
  "Design a movie ticket booking system": {
    intro: "A movie seat can be temporarily held while someone pays. A hold expires; a booking is the final sale for that particular show.",
    estimate: "Claiming a group of four seats checks four records and updates four records. Checking only the first seat can leave a customer with an unwanted partial booking.",
    scope: "The example uses a fixed time for each call and an immediate payment approval. A live provider can respond after expiry; use the failure section to discuss reconciliation.",
    code: `from dataclasses import dataclass

@dataclass
class ShowSeat:
    name: str
    owner: str = ""
    until: int = 0
    sold: bool = False

    def available(self, now):
        return not self.sold and (not self.owner or now >= self.until)

    def tryHold(self, owner, until, now):
        if not self.available(now):
            raise ValueError("Seat unavailable")
        self.owner, self.until = owner, until

@dataclass
class Hold:
    owner: str
    seats: list
    expiresAt: int

class PaymentPort:
    def authorize(self, amount):
        return amount > 0  # Simulated provider approval.

@dataclass
class Booking:
    seats: tuple

    @classmethod
    def confirm(cls, hold):
        for seat in hold.seats:
            seat.sold = True
        return cls(tuple(s.name for s in hold.seats))

class BookingService:
    def hold(self, show, names, owner, now):
        if not names or len(set(names)) != len(names):
            raise ValueError("Select distinct seats")
        seats = [show[name] for name in names]
        if not all(s.available(now) for s in seats):
            raise ValueError("Seat unavailable")
        for seat in seats:
            seat.tryHold(owner, now + 5, now)
        return Hold(owner, seats, now + 5)

    def confirm(self, hold, owner, now, payment):
        if owner != hold.owner or now >= hold.expiresAt:
            raise ValueError("Wrong owner or expired hold")
        if any(s.sold or s.owner != owner for s in hold.seats):
            raise ValueError("Hold no longer active")
        if not payment.authorize(1200 * len(hold.seats)):
            raise ValueError("Payment declined")
        return Booking.confirm(hold)

# Step 1: Each seat below belongs to a single show. Time is measured in minutes after 18:00.
show = {name: ShowSeat(name) for name in ("B4", "B5", "B6")}
service = BookingService()
# Step 2: Mia holds B4 and B5 together until minute 5. At minute 3 the payment succeeds.
hold = service.hold(show, ["B4", "B5"], "Mia", 0)
print("Booked:", service.confirm(hold, "Mia", 3, PaymentPort()).seats)
# Step 3: B5 is sold. Reject the entire second request, leaving B6 available.
try:
    service.hold(show, ["B5", "B6"], "Leo", 4)
except ValueError as error:
    print(error, "| B6 free:", show["B6"].available(4))`,
    output: "Booked: ('B4', 'B5')\nSeat unavailable | B6 free: True",
  },
  "Design a meeting room scheduler": {
    intro: "A reservation is a promise that one room is available for a group during a specific interval. Capacity means the number of people the room fits.",
    estimate: "With 10 rooms and 20 existing bookings in each, a scan can check 200 intervals. Compare the simplicity of this scan with maintaining a sorted calendar.",
    scope: "Times are minutes on one day. This example handles one reservation at a time; timezone conversion, recurring meetings and concurrent inserts need additional rules.",
    code: `from dataclasses import dataclass, field

@dataclass
class Reservation:
    start: int
    end: int

@dataclass
class Room:
    name: str
    capacity: int
    calendar: list = field(default_factory=list)

    def free(self, start, end):
        return all(end <= r.start or r.end <= start for r in self.calendar)

class AvailabilityIndex:
    def findFree(self, rooms, start, end, people):
        return [r for r in rooms if r.capacity >= people and r.free(start, end)]

class Scheduler:
    def __init__(self, rooms):
        self.rooms = rooms
        self.index = AvailabilityIndex()

    def reserve(self, start, end, people):
        if start >= end or people <= 0:
            raise ValueError("Invalid reservation")
        candidates = self.index.findFree(self.rooms, start, end, people)
        if not candidates:
            return "Conflict"
        room = candidates[0]
        room.calendar.append(Reservation(start, end))
        return room.name

# Step 1: Room R fits six people. Reserve minutes 600–660 (10:00–11:00).
scheduler = Scheduler([Room("R", 6)])
print(scheduler.reserve(600, 660, 4))
# Step 2: The interval from 645 to 675 overlaps the existing meeting.
print(scheduler.reserve(645, 675, 2))
# Step 3: A meeting can start at 660 because the preceding meeting has just ended.
print(scheduler.reserve(660, 690, 2))`,
    output: "R\nConflict\nR",
  },
  "Design a hotel reservation system": {
    intro: "A guest buys nights in a room category. The actual door number can be chosen later when a clean room is ready.",
    estimate: "A seven-night reservation touches seven inventory counts, regardless of how many nights remain in the season. Either every requested night is available or the stay fails.",
    scope: "The clean-room pool represents rooms available for this arrival batch. A full assignment calendar must also guarantee the same room stays available until departure.",
    code: `from dataclasses import dataclass

class RoomTypeInventory:
    def __init__(self, remaining):
        self.remaining = remaining.copy()

    def claim(self, nights, count):
        if any(self.remaining.get(day, 0) < count for day in nights):
            raise ValueError("Stay unavailable")
        for day in nights:
            self.remaining[day] -= count

@dataclass
class Reservation:
    category: str
    nights: tuple

@dataclass
class RoomAssignment:
    room: str
    stay: Reservation

    @classmethod
    def assign(cls, room, stay):
        return cls(room, stay)

class Hotel:
    def __init__(self, inventory, clean_rooms):
        self.inventory = inventory
        self.clean_rooms = clean_rooms

    def reserve(self, category, arrival, departure):
        if departure <= arrival:
            raise ValueError("Empty stay")
        nights = tuple(range(arrival, departure))
        self.inventory[category].claim(nights, 1)
        return Reservation(category, nights)

    def checkIn(self, stay):
        rooms = self.clean_rooms[stay.category]
        if not rooms:
            raise ValueError("No clean room")
        return RoomAssignment.assign(rooms.pop(), stay)

# Step 1: Doubles have two units on night 3 and one each on nights 4 and 5.
inventory = RoomTypeInventory({3: 2, 4: 1, 5: 1})
hotel = Hotel({"double": inventory}, {"double": ["212"]})
# Step 2: A July 3–6 stay consumes nights 3, 4 and 5. July 6 is checkout day.
stay = hotel.reserve("double", 3, 6)
print("Remaining:", inventory.remaining)
# Step 3: At arrival, assign a clean room of the reserved category.
print("Room:", hotel.checkIn(stay).room)`,
    output: "Remaining: {3: 1, 4: 0, 5: 0}\nRoom: 212",
  },
  "Design a car rental service": {
    intro: "A reservation blocks a vehicle in time. A rental agreement begins when the driver collects it and fixes the terms used for billing.",
    estimate: "For a vehicle with 40 booked intervals, a simple scan checks at most 40 intervals for overlap. Mileage and late fees need only the two inspection readings and return time.",
    scope: "The code bills mileage and time in whole hours. Fuel is recorded but not charged. Branch changes, cleaning time and replacement after a late return are extensions.",
    code: `from dataclasses import dataclass, field

class VehicleCalendar:
    def __init__(self):
        self.slots = []

    def claim(self, start, end):
        if start >= end or any(a < end and start < b for a, b in self.slots):
            raise ValueError("Unavailable")
        self.slots.append((start, end))

@dataclass(frozen=True)
class Inspection:
    mileage: int
    fuel: str

@dataclass
class RentalAgreement:
    due: int
    pickup: Inspection
    base_cents: int
    invoice: int | None = field(default=None)

    def close(self, returnTime, inspection):
        if self.invoice is None:
            distance = inspection.mileage - self.pickup.mileage
            if distance < 0:
                raise ValueError("Verify odometer")
            late_hours = max(0, returnTime - self.due)
            self.invoice = self.base_cents + max(0, distance - 100) * 10 + late_hours * 500
        return self.invoice

class RentalService:
    def __init__(self):
        self.calendars = {}

    def reserve(self, vehicle, start, end):
        calendar = self.calendars.setdefault(vehicle, VehicleCalendar())
        calendar.claim(start, end)
        return vehicle, end

    def pickup(self, booking, inspection):
        vehicle, due = booking
        return RentalAgreement(due, inspection, base_cents=3000)

# Step 1: Reserve V3 for hours 0–24, then freeze the agreed rate at pickup.
service = RentalService()
booking = service.reserve("V3", 0, 24)
agreement = service.pickup(booking, Inspection(10000, "full"))
# Step 2: Return at hour 25 after driving 120 km. The first 100 km were included.
returned = Inspection(10120, "full")
print("Invoice cents:", agreement.close(25, returned))
# Step 3: Scanning again retrieves the finalized invoice, including only one late-hour fee.
print("Repeat scan:", agreement.close(26, returned))`,
    output: "Invoice cents: 3700\nRepeat scan: 3700",
  },
  "Design an elevator controller": {
    intro: "A hall call says where someone is waiting and in which direction they want to go. A cabin selection tells the car where to stop after pickup.",
    estimate: "Dispatch scans the available cars. With 4 cars and 6 pending stops in the chosen car, selection examines up to 4 cars and then up to 6 stops for its next move.",
    scope: "This is a discrete ordering simulation. Movement and arrival happen in one step; independent physical controls and sensors are outside this program.",
    code: `from dataclasses import dataclass, field

class Door:
    def __init__(self):
        self.open = False

    def openAt(self, stationary):
        if not stationary:
            raise ValueError("Car moving")
        self.open = True

class SchedulingPolicy:
    def nextStop(self, stops, floor, direction):
        ahead = [s for s in stops if (s - floor) * direction >= 0]
        return min(ahead or stops, key=lambda s: abs(s - floor))

@dataclass
class CarController:
    name: str
    floor: int
    direction: int
    stops: set = field(default_factory=set)
    door: Door = field(default_factory=Door)
    policy: SchedulingPolicy = field(default_factory=SchedulingPolicy)

    def accept(self, call):
        self.stops.add(call)

    def run_one(self):
        if self.door.open or not self.stops:
            raise ValueError("Cannot move")
        target = self.policy.nextStop(self.stops, self.floor, self.direction)
        self.direction = 1 if target >= self.floor else -1
        self.floor = target  # One simulated arrival event.
        self.stops.remove(target)
        self.door.openAt(stationary=True)
        return target

class Dispatcher:
    def __init__(self, cars):
        self.cars = cars

    def request(self, floor, direction):
        on_route = [c for c in self.cars if c.direction == direction
                    and (floor - c.floor) * direction >= 0]
        car = min(on_route or self.cars, key=lambda c: abs(c.floor - floor))
        car.accept(floor)
        return car

# Step 1: A is moving up from 2 toward 6. B is idle at 9. Floor 4 requests Up.
car = Dispatcher([CarController("A", 2, 1, {6}), CarController("B", 9, 0)]).request(4, 1)
print("Assigned:", car.name, "pickup:", car.run_one())
# Step 2: A rider selects 8. Close the door before processing another stop.
car.accept(8)
car.door.open = False
print("Next stop:", car.run_one())
# Step 3: After serving 6, the remaining destination is 8.
car.door.open = False
print("Final stop:", car.run_one())`,
    output: "Assigned: A pickup: 4\nNext stop: 6\nFinal stop: 8",
  },
  "Design a vending machine": {
    intro: "Credit is the money the customer has put in. A sale needs three things at the same time: enough credit, a product, and a way to return exact change.",
    estimate: "For 8 physical coins, searching all subsets can examine up to 256 combinations. That is fine for a tiny example till; count coins by denomination for a larger till.",
    scope: "Credit and change are separate in the demo, and delivery always confirms. Real machines must record uncertain motor outcomes and reconcile them before retrying.",
    code: `from dataclasses import dataclass
from itertools import combinations

class Selection:
    def slotFor(self, code):
        return {"A1": ("tea", 65)}[code]

@dataclass
class CreditSession:
    balance: int

class Inventory:
    def __init__(self):
        self.stock = {"tea": 1}

    def reserve(self, slot):
        if self.stock.get(slot, 0) == 0:
            raise ValueError("Sold out")
        self.stock[slot] -= 1

class ChangeMaker:
    def __init__(self, coins):
        self.coins = coins.copy()

    def plan(self, amount):
        # Try combinations of actual coins in this small example till.
        for count in range(len(self.coins) + 1):
            for group in combinations(self.coins, count):
                if sum(group) == amount:
                    return group
        raise ValueError("No exact change")

class Dispenser:
    def deliver(self, slot):
        return "Delivered " + slot  # Simulated confirmed delivery.

class VendingMachine:
    def __init__(self, credit, coins):
        self.session = CreditSession(credit)
        self.inventory = Inventory()
        self.change = ChangeMaker(coins)
        self.selection = Selection()
        self.dispenser = Dispenser()

    def buy(self, code):
        slot, price = self.selection.slotFor(code)
        if self.session.balance < price:
            raise ValueError("Insert more credit")
        change = self.change.plan(self.session.balance - price)
        self.inventory.reserve(slot)
        result = self.dispenser.deliver(slot)
        for coin in change:
            self.change.coins.remove(coin)
        self.session.balance = 0
        return result, change

# Step 1: Insert 100 cents. A1 maps to a 65-cent tea, so the till must return 35.
machine = VendingMachine(100, [25, 10])
# Step 2: Plan the change, reserve one tea, and confirm delivery before settling credit.
message, change = machine.buy("A1")
print(message, "| change:", change)
# Step 3: A second machine has only quarters. A failed change plan preserves the entire credit.
other = VendingMachine(100, [25, 25])
try:
    other.buy("A1")
except ValueError as error:
    print(error, "| credit:", other.session.balance)`,
    output: "Delivered tea | change: (25, 10)\nNo exact change | credit: 100",
  },
  "Design an ATM": {
    intro: "A bank decides whether the account can spend the money. The ATM also needs a combination of physical notes that adds up to the exact request.",
    estimate: "The tiny cassette search can inspect up to 2 raised to the number of notes in subsets. Real cassettes store counts per denomination; avoid enumerating every physical note.",
    scope: "The simulated bank approves or declines immediately. Records live in memory. Power-loss recovery, reversals and partial delivery need durable state outside this script.",
    code: `from dataclasses import dataclass
from itertools import combinations

@dataclass
class WithdrawalRecord:
    amount: int
    status: str

class CashInventory:
    def __init__(self, notes):
        self.notes = notes.copy()

    def reserveNotes(self, amount):
        for count in range(1, len(self.notes) + 1):
            for notes in combinations(self.notes, count):
                if sum(notes) == amount:
                    for note in notes:
                        self.notes.remove(note)
                    return notes
        raise ValueError("Cannot make exact amount")

class BankPort:
    def __init__(self, funds):
        self.funds = funds

    def authorize(self, operation_id, amount):
        if amount > self.funds:
            return False
        self.funds -= amount
        return True

class CashDispenser:
    def dispense(self, notes):
        return sum(notes)  # Simulated confirmation from the device.

class WithdrawalSession:
    def __init__(self, inventory, bank):
        self.inventory, self.bank = inventory, bank
        self.device = CashDispenser()
        self.records = {}

    def withdraw(self, key, amount):
        if amount <= 0:
            raise ValueError("Positive amount required")
        if key in self.records:
            old = self.records[key]
            if old.amount != amount:
                raise ValueError("Withdrawal ID reused")
            return old.status
        notes = self.inventory.reserveNotes(amount)
        record = WithdrawalRecord(amount, "pending")
        self.records[key] = record
        if not self.bank.authorize(key, amount):
            self.inventory.notes.extend(notes)
            record.status = "declined"
        else:
            delivered = self.device.dispense(notes)
            record.status = "complete" if delivered == amount else "reconcile"
        return record.status

# Step 1: Load two notes and give the simulated bank account 100 units.
bank = BankPort(100)
inventory = CashInventory([50, 20])
session = WithdrawalSession(inventory, bank)
# Step 2: W8 reserves both notes, authorizes 70, and records the confirmed delivery.
print("W8:", session.withdraw("W8", 70))
# Step 3: Reuse W8 after a lost response. The record answers the retry; funds stay at 30.
print("Retry:", session.withdraw("W8", 70), "| funds:", bank.funds)`,
    output: "W8: complete\nRetry: complete | funds: 30",
  },
  "Design an expense splitter": {
    intro: "The payer advances the money. A share is one person's portion of that cost. A settlement records money paid back later.",
    estimate: "For 6 people, write 6 shares and at most 5 new debts to the payer. Sorting the participants fixes which person gets a rounding cent regardless of input order.",
    scope: "This script implements equal splitting in one currency. Exact and percentage splits replace the allocation policy; persistent settlement IDs are needed for repayment retries.",
    code: `from dataclasses import dataclass
from collections import defaultdict

@dataclass(frozen=True)
class Share:
    participant: str
    amount: int

class SplitPolicy:
    def allocate(self, total, people):
        people = sorted(people)
        if total <= 0 or not people or len(people) != len(set(people)):
            raise ValueError("Invalid split")
        base, remainder = divmod(total, len(people))
        return tuple(Share(p, base + int(i < remainder)) for i, p in enumerate(people))

@dataclass(frozen=True)
class Expense:
    key: str
    payer: str
    shares: tuple

    @classmethod
    def add(cls, key, total, payer, people):
        return cls(key, payer, SplitPolicy().allocate(total, people))

@dataclass(frozen=True)
class Settlement:
    payer: str
    payee: str
    amount: int

class Ledger:
    def __init__(self):
        self.debt = defaultdict(int)
        self.posted = {}

    def post(self, expense):
        if expense.key in self.posted:
            if self.posted[expense.key] != expense:
                raise ValueError("Conflicting expense")
            return
        for share in expense.shares:
            if share.participant != expense.payer:
                self.debt[share.participant, expense.payer] += share.amount
        self.posted[expense.key] = expense

    def settle(self, payment):
        pair = (payment.payer, payment.payee)
        if not 0 < payment.amount <= self.debt[pair]:
            raise ValueError("Invalid repayment")
        self.debt[pair] -= payment.amount

# Step 1: A pays 100 cents for three people. Give the leftover cent to A.
meal = Expense.add("E1", 100, "A", ["A", "B", "C"])
print("Shares:", [s.amount for s in meal.shares])
# Step 2: Post the same expense twice. Its ID prevents a second set of debts.
ledger = Ledger()
ledger.post(meal)
ledger.post(meal)
# Step 3: B repays 20 of 33 cents. C has made no repayment.
ledger.settle(Settlement("B", "A", 20))
print("Still owed to A:", ledger.debt["B", "A"], "by B,", ledger.debt["C", "A"], "by C")`,
    output: "Shares: [34, 33, 33]\nStill owed to A: 13 by B, 33 by C",
  },
  "Design a shopping cart and checkout": {
    intro: "A cart describes what a customer wants. A quote says what it costs now. An order freezes what the customer actually bought at the accepted price.",
    estimate: "For 5 different products, quoting reads 5 prices and reserving checks 5 stock levels. Two mugs of one kind still occupy one cart line.",
    scope: "The demonstration accepts an integer discount percentage and uses an immediate simulated authorization. Real payment timeouts and cross-worker stock reservation need separate handling.",
    code: `from dataclasses import dataclass

@dataclass
class Cart:
    lineItems: dict

class PricingPolicy:
    def quote(self, items, prices, discount):
        gross = sum(prices[sku] * qty for sku, qty in items.items())
        return gross * (100 - discount) // 100

class InventoryReservation:
    def __init__(self, stock):
        self.stock = stock

    def claim(self, items):
        if any(q <= 0 or self.stock.get(s, 0) < q for s, q in items.items()):
            raise ValueError("Unavailable")
        for sku, qty in items.items():
            self.stock[sku] -= qty

    def release(self, items):
        for sku, qty in items.items():
            self.stock[sku] += qty

class PaymentPort:
    def authorize(self, key, total):
        return 0 <= total <= 5000  # Simulated spending limit.

@dataclass(frozen=True)
class Order:
    items: tuple
    acceptedQuote: int

class Checkout:
    def __init__(self, stock, prices):
        self.inventory = InventoryReservation(stock)
        self.prices = prices
        self.orders = {}

    def placeOrder(self, key, cart, discount, accepted):
        request = (tuple(sorted(cart.lineItems.items())), discount, accepted)
        if key in self.orders:
            old_request, order = self.orders[key]
            if old_request != request:
                raise ValueError("Key reused")
            return order
        total = PricingPolicy().quote(cart.lineItems, self.prices, discount)
        if total != accepted:
            raise ValueError("Confirm new quote")
        self.inventory.claim(cart.lineItems)
        if not PaymentPort().authorize(key, total):
            self.inventory.release(cart.lineItems)
            raise ValueError("Payment declined")
        order = Order(request[0], total)
        self.orders[key] = (request, order)
        return order

# Step 1: Two items at 500 cents each cost 900 after a 10 percent coupon.
cart = Cart({"mug": 2})
checkout = Checkout({"mug": 2}, {"mug": 500})
# Step 2: Accept 900, claim both mugs, authorize payment, and freeze the order.
order = checkout.placeOrder("C1", cart, 10, 900)
print("Charged:", order.acceptedQuote)
# Step 3: Repeating C1 returns the saved order despite there being no stock left.
print("Same order:", checkout.placeOrder("C1", cart, 10, 900) is order)
print("Remaining:", checkout.inventory.stock["mug"])`,
    output: "Charged: 900\nSame order: True\nRemaining: 0",
  },
  "Design a food delivery order": {
    intro: "The order records the restaurant's work; delivery records which courier can collect the meal. A state is the step an order has reached, such as ready or in transit.",
    estimate: "Purchasing 4 menu items creates 4 price snapshots. A pickup checks one order state and one assigned courier; it does not need to scan the menu.",
    scope: "The demo assumes one restaurant and one assigned courier. Its simple refund rule allows a full refund only while placed. Real cancellation amounts depend on the agreed policy.",
    code: `from dataclasses import dataclass

@dataclass(frozen=True)
class MenuItemSnapshot:
    item: str
    price: int

@dataclass
class DeliveryAssignment:
    courier: str

    def pickup(self, courierId, state):
        if state != "ready" or courierId != self.courier:
            raise ValueError("Pickup refused")
        return "in transit"

class RefundPolicy:
    def refundFor(self, state, total):
        if state == "placed":
            return total
        raise ValueError("Cancellation unavailable")

class Order:
    @classmethod
    def place(cls, items):
        if not items:
            raise ValueError("Empty order")
        order = cls()
        order.items = tuple(MenuItemSnapshot(name, price) for name, price in items)
        order.state = "placed"
        return order

    def advance(self, expected, target):
        allowed = {"placed": "preparing", "preparing": "ready"}
        if self.state != expected or allowed.get(expected) != target:
            raise ValueError("Invalid transition")
        self.state = target

    def cancel(self):
        refund = RefundPolicy().refundFor(self.state, sum(i.price for i in self.items))
        self.state = "canceled"
        return refund

# Step 1: Freeze the price of the meal, then move through preparation to ready.
order = Order.place([("rice", 800)])
order.advance("placed", "preparing")
order.advance("preparing", "ready")
# Step 2: C7 cannot collect C2's order. A failed pickup leaves the order ready.
assignment = DeliveryAssignment("C2")
try:
    assignment.pickup("C7", order.state)
except ValueError as error:
    print(error, "| state:", order.state)
# Step 3: C2 collects it. The example policy refuses a cancellation after pickup.
order.state = assignment.pickup("C2", order.state)
print(order.state)
try:
    order.cancel()
except ValueError as error:
    print(error)`,
    output: "Pickup refused | state: ready\nin transit\nCancellation unavailable",
  },
  "Design a wallet and transfer ledger": {
    intro: "A wallet stores spendable funds. A ledger entry records one change to those funds. Moving money creates two entries whose signed amounts add up to zero.",
    estimate: "A successful transfer touches two wallets and creates two entries, whether the amount is 30 or 30,000. Repeating its ID should create zero new entries.",
    scope: "One service lock keeps this in-memory example consistent within one process. A database transaction and persistent unique operation IDs are needed across crashes and servers.",
    code: `from dataclasses import dataclass
from threading import Lock

@dataclass
class Wallet:
    name: str
    currency: str
    balance: int

    def checkDebit(self, amount):
        if self.balance < amount:
            raise ValueError("Insufficient funds")

@dataclass(frozen=True)
class LedgerEntry:
    walletId: str
    signedAmount: int

@dataclass(frozen=True)
class Transfer:
    key: str
    currency: str
    entries: tuple

class TransferService:
    def __init__(self):
        self.transfers = {}
        self.lock = Lock()

    def transfer(self, key, source, dest, amount):
        if source is dest or amount <= 0 or source.currency != dest.currency:
            raise ValueError("Invalid transfer")
        entries = (LedgerEntry(source.name, -amount), LedgerEntry(dest.name, amount))
        proposed = Transfer(key, source.currency, entries)
        with self.lock:
            if key in self.transfers:
                if self.transfers[key] != proposed:
                    raise ValueError("Key reused")
                return self.transfers[key]
            source.checkDebit(amount)
            source.balance -= amount
            dest.balance += amount
            self.transfers[key] = proposed
            return proposed

# Step 1: A starts with 70, B with 20. Both balances use the same currency.
a, b = Wallet("A", "INR", 70), Wallet("B", "INR", 20)
service = TransferService()
# Step 2: T1 posts opposite entries. Their sum is zero; total funds remain 90.
t = service.transfer("T1", a, b, 30)
print("Entries:", [e.signedAmount for e in t.entries])
# Step 3: Retry T1 with the same terms. The stored transfer preserves balances 40 and 50.
service.transfer("T1", a, b, 30)
print("Balances:", a.balance, b.balance)`,
    output: "Entries: [-30, 30]\nBalances: 40 50",
  },
  "Design an auction": {
    intro: "An auction collects competing offers until a deadline. The leader is the highest bidder the auction has actually accepted.",
    estimate: "With an existing leader, comparing a new bid to the minimum takes one amount check and one time check. A complete history of 1,000 accepted bids needs 1,000 records.",
    scope: "The script retains the current leader and final result. It uses sequential calls and excludes a full history, version conflict retries, and payment collection.",
    code: `from dataclasses import dataclass

@dataclass(frozen=True)
class Bid:
    bidder: str
    amount: int

class BidPolicy:
    def validate(self, leader, bid, increment):
        if bid.amount < leader.amount + increment:
            raise ValueError("Minimum bid: " + str(leader.amount + increment))

@dataclass(frozen=True)
class AuctionResult:
    winner: str
    finalPrice: int

class Auction:
    def __init__(self, leader, deadline):
        self.leader, self.deadline = leader, deadline
        self.policy = BidPolicy()
        self.result = None

    def placeBid(self, bidder, amount, now):
        if self.result or now >= self.deadline:
            raise ValueError("Bidding closed")
        bid = Bid(bidder, amount)
        self.policy.validate(self.leader, bid, 5)
        self.leader = bid

    def close(self, now):
        if now < self.deadline:
            raise ValueError("Too early")
        if self.result is None:
            self.result = AuctionResult(self.leader.bidder, self.leader.amount)
        return self.result

# Step 1: With two seconds left, Mira raises the current bid from 100 to 105.
auction = Auction(Bid("Dev", 100), deadline=60)
auction.placeBid("Mira", 105, now=58)
# Step 2: A competing bid of 107 falls below the updated minimum of 110.
try:
    auction.placeBid("Lee", 107, now=59)
except ValueError as error:
    print(error)
# Step 3: At the deadline, closing freezes the highest accepted bid.
result = auction.close(now=60)
print("Winner:", result.winner, "at", result.finalPrice)`,
    output: "Minimum bid: 110\nWinner: Mira at 105",
  },
  "Design an LRU cache": {
    intro: "A cache is a small store of reusable values. LRU means least recently used: when space runs out, evict the item whose last use was furthest in the past.",
    estimate: "With capacity 1,000, store up to 1,000 map entries and 1,000 list nodes plus two endpoint markers. A hit moves one node regardless of its distance from the front.",
    scope: "The script demonstrates the single-threaded map and list algorithm. Concurrent callers need one consistency boundary around both structures.",
    code: `class CacheNode:
    def __init__(self, key=None, value=None):
        self.key, self.value = key, value
        self.prev = self.next = None

class KeyIndex(dict):
    def find(self, key):
        return self.get(key)

class RecencyList:
    def __init__(self):
        self.head, self.tail = CacheNode(), CacheNode()
        self.head.next, self.tail.prev = self.tail, self.head

    def remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def pushFront(self, node):
        after = self.head.next
        node.prev, node.next = self.head, after
        self.head.next, after.prev = node, node

class LRUCache:
    def __init__(self, capacity):
        if capacity < 0:
            raise ValueError("Negative capacity")
        self.capacity = capacity
        self.index = KeyIndex()
        self.recent = RecencyList()

    def get(self, key):
        node = self.index.find(key)
        if node is None:
            raise KeyError(key)
        self.recent.remove(node)
        self.recent.pushFront(node)
        return node.value

    def put(self, key, value):
        node = self.index.find(key)
        if node is None:
            node = CacheNode(key, value)
            self.index[key] = node
        else:
            node.value = value
            self.recent.remove(node)
        self.recent.pushFront(node)
        if len(self.index) > self.capacity:
            victim = self.recent.tail.prev
            self.recent.remove(victim)
            del self.index[victim.key]

# Step 1: Capacity two holds A and B. Front-to-back order is B, A.
cache = LRUCache(2)
cache.put("A", 1)
cache.put("B", 2)
# Step 2: Reading A returns 1 and promotes A. Now B is the least recently used.
print("Read A:", cache.get("A"))
# Step 3: Inserting C removes B from both the linked list and the lookup dictionary.
cache.put("C", 3)
print("Keys left:", sorted(cache.index))
try:
    cache.get("B")
except KeyError:
    print("B: miss")`,
    output: "Read A: 1\nKeys left: ['A', 'C']\nB: miss",
  },
  "Design a rate limiter": {
    intro: "Think of tokens as permission to perform work. Each request spends tokens and time adds them back, up to a maximum balance.",
    estimate: "At two tokens per second a client earns ten tokens in five seconds, but a bucket with capacity five stores only five. Ten independent client keys use ten buckets.",
    scope: "The manual clock makes refill deterministic. Locks protect one registry in one process; a shared limit across machines requires a common update authority.",
    code: `from threading import Lock

class Clock:
    def __init__(self):
        self.now = 0  # Controllable time for a repeatable test.

    def monotonicNow(self):
        return self.now

class TokenBucket:
    def __init__(self, capacity, rate, clock):
        self.capacity, self.rate, self.clock = capacity, rate, clock
        self.tokens = capacity
        self.last = clock.monotonicNow()
        self.lock = Lock()

    def consume(self, cost):
        if cost <= 0:
            raise ValueError("Positive cost required")
        with self.lock:
            now = self.clock.monotonicNow()
            self.tokens = min(self.capacity, self.tokens + (now - self.last) * self.rate)
            self.last = now
            if cost > self.tokens:
                return False
            self.tokens -= cost
            return True

class LimiterRegistry:
    def __init__(self, clock):
        self.clock, self.buckets = clock, {}
        self.lock = Lock()

    def allow(self, client, cost):
        with self.lock:
            if client not in self.buckets:
                self.buckets[client] = TokenBucket(5, 2, self.clock)
            bucket = self.buckets[client]
        return bucket.consume(cost)

# Step 1: A fresh bucket starts with five tokens. A cost of four leaves one.
clock = Clock()
limiter = LimiterRegistry(clock)
print("t=0:", limiter.allow("A", 4))
# Step 2: Half a second adds one token. Two tokens cannot cover a cost of three.
clock.now = 0.5
print("t=0.5:", limiter.allow("A", 3))
# Step 3: At one second the balance reaches three, and the retry consumes all three.
clock.now = 1
print("t=1:", limiter.allow("A", 3))`,
    output: "t=0: True\nt=0.5: False\nt=1: True",
  },
  "Design a logging framework": {
    intro: "An application reports an event once. A logger decides whether it is important enough, then sends the same event to each configured destination.",
    estimate: "One accepted event with three eligible destinations leads to three sink writes. A rejected DEBUG event in this design creates no record and performs no sink writes.",
    scope: "Both example sinks store formatted text in memory and run synchronously. Queues, file rotation and a shutdown deadline build on this core path.",
    code: `from dataclasses import dataclass

class Filter:
    ranks = {"DEBUG": 10, "INFO": 20, "ERROR": 30}

    def __init__(self, minimum):
        self.minimum = self.ranks[minimum]

    def accept(self, level):
        return self.ranks[level] >= self.minimum

@dataclass(frozen=True)
class LogRecord:
    level: str
    time: str
    message: str
    context: tuple

class Formatter:
    def __init__(self, separator):
        self.separator = separator

    def format(self, record):
        fields = [record.time, record.level, record.message]
        fields += [f"{key}={value}" for key, value in record.context]
        return self.separator.join(fields)

class Sink:
    def __init__(self, formatter):
        self.formatter = formatter
        self.lines = []

    def write(self, record):
        self.lines.append(self.formatter.format(record))

class Logger:
    def __init__(self, minimum, sinks, clock):
        self.filter, self.sinks, self.clock = Filter(minimum), sinks, clock

    def log(self, level, message, context):
        if self.filter.accept(level):
            record = LogRecord(level, self.clock(), message, tuple(sorted(context.items())))
            for sink in self.sinks:
                sink.write(record)

# Step 1: Capture two destinations in memory. The example clock returns a fixed time.
console, archive = Sink(Formatter(" ")), Sink(Formatter("|"))
logger = Logger("INFO", [console, archive], lambda: "09:00")
# Step 2: DEBUG falls below the threshold. ERROR reaches both sinks with the original order ID.
context = {"order": 17}
logger.log("DEBUG", "Checking", context)
logger.log("ERROR", "Timeout", context)
# Step 3: Changing the caller's context does not rewrite either captured line.
context["order"] = 18
print(console.lines[0])
print(archive.lines[0])`,
    output: "09:00 ERROR Timeout order=17\n09:00|ERROR|Timeout|order=17",
  },
  "Design a notification service": {
    intro: "A notification is one intention, such as telling Mia that a parcel shipped. Email and SMS are separate delivery jobs, so success on one channel can survive failure on another.",
    estimate: "100 recipients with two channels yield up to 200 delivery jobs. Retry the failed jobs only; resending both channels doubles successful sends for some users.",
    scope: "The adapters simulate provider responses and the retry delay is fixed. Actual providers may report an unknown outcome; check delivery identity before resending.",
    code: `from dataclasses import dataclass

@dataclass
class DeliveryAttempt:
    channel: str
    deliveryKey: str
    status: str = "pending"
    retry_at: int = 0

class ChannelAdapter:
    def __init__(self, outcome):
        self.outcome = outcome
        self.calls = []

    def send(self, message, key):
        self.calls.append(key)
        return self.outcome

class RetryPolicy:
    def nextDelay(self, outcome):
        return 10 if outcome == "temporary failure" else None

class Notification:
    def __init__(self, intent, message):
        self.intent, self.message = intent, message
        self.jobs = {}

    def enqueue(self, recipient, channels):
        for channel in channels:
            key = f"{self.intent}/{recipient}/{channel}"
            self.jobs.setdefault(key, DeliveryAttempt(channel, key))

    def deliver(self, now, allowed, adapters):
        for job in self.jobs.values():
            if job.status not in {"pending", "retry"} or now < job.retry_at:
                continue
            if job.channel not in allowed:
                job.status = "suppressed"
                continue
            outcome = adapters[job.channel].send(self.message, job.deliveryKey)
            delay = RetryPolicy().nextDelay(outcome)
            job.status = "retry" if delay is not None else outcome
            if delay is not None:
                job.retry_at = now + delay

# Step 1: One shipping notice creates two independent delivery jobs for Mia.
notice = Notification("ship17", "Dispatched")
notice.enqueue("Mia", ["email", "sms"])
ports = {"email": ChannelAdapter("accepted"), "sms": ChannelAdapter("temporary failure")}
# Step 2: Email succeeds. SMS gets a retry time ten seconds in the future.
notice.deliver(0, {"email", "sms"}, ports)
print([j.status for j in notice.jobs.values()])
# Step 3: Mia opts out of SMS before its retry. Neither adapter sends again.
notice.deliver(10, {"email"}, ports)
print([j.status for j in notice.jobs.values()])
print("Provider calls:", [len(a.calls) for a in ports.values()])`,
    output: "['accepted', 'retry']\n['accepted', 'suppressed']\nProvider calls: [1, 1]",
  },
  "Design an in-memory file system": {
    intro: "A path is a sequence of names. Each directory maps the next name to an object. The last object must be a file before its bytes can be read.",
    estimate: "Reading /a/b/c performs three child-map lookups. Moving one file relinks the same object under a new name, so the file's byte count does not determine move time.",
    scope: "The example accepts absolute paths, reads files, and moves files between existing directories. The surrounding walkthrough covers directory moves and cycle checks.",
    code: `class File:
    def __init__(self, data):
        self.data = data

    def readBytes(self):
        return self.data

class Directory:
    def __init__(self):
        self.children = {}

    def lookup(self, name):
        if name not in self.children:
            raise FileNotFoundError(name)
        return self.children[name]

class PathResolver:
    def __init__(self, root):
        self.root = root

    def resolve(self, path):
        if not path.startswith("/"):
            raise ValueError("Absolute path required")
        entry = self.root
        for name in filter(None, path.split("/")):
            if name in (".", ".."):
                raise ValueError("Use a canonical path")
            if not isinstance(entry, Directory):
                raise NotADirectoryError(name)
            entry = entry.lookup(name)
        return entry

class FileSystem:
    def __init__(self):
        self.root = Directory()
        self.resolver = PathResolver(self.root)

    def read(self, path):
        entry = self.resolver.resolve(path)
        if isinstance(entry, Directory):
            raise IsADirectoryError(path)
        return entry.readBytes()

    def move_file(self, src, dst):
        src_dir, _, old = src.rpartition("/")
        dst_dir, _, new = dst.rpartition("/")
        source = self.resolver.resolve(src_dir or "/")
        dest = self.resolver.resolve(dst_dir or "/")
        entry = self.resolver.resolve(src)
        if not isinstance(entry, File) or not isinstance(dest, Directory):
            raise ValueError("Expected file and destination directory")
        if not dst.startswith("/") or not new or new in (".", "..") or new in dest.children:
            raise ValueError("Invalid destination")
        dest.children[new] = entry
        del source.children[old]

# Step 1: Build two directories. The file a in notes holds the bytes for abc.
fs = FileSystem()
fs.root.children.update(notes=Directory(), archive=Directory())
fs.root.lookup("notes").children["a"] = File(b"abc")
# Step 2: Follow root → notes → a. Move that same File object under archive as b.
print("Before:", fs.read("/notes/a"))
fs.move_file("/notes/a", "/archive/b")
print("After:", fs.read("/archive/b"))
# Step 3: Resolving the old name fails even though the file bytes still exist at the new name.
try:
    fs.read("/notes/a")
except FileNotFoundError:
    print("Old path missing")`,
    output: "Before: b'abc'\nAfter: b'abc'\nOld path missing",
  },
  "Design a task scheduler": {
    intro: "A deadline is the earliest time a job can run. A scheduler decides when to start it; an executor performs the actual work.",
    estimate: "A heap with 1,024 pending jobs has about ten levels, so inserting a job may move it across about ten levels. Inspecting the earliest due time needs only the root.",
    scope: "tick represents the worker waking up. This example executes jobs synchronously and remembers them only while running; a background scheduler needs wakeups, locking and restart rules.",
    code: `import heapq
from dataclasses import dataclass
from itertools import count

@dataclass
class Job:
    name: str
    due: int
    state: str = "pending"

    def claim(self):
        if self.state != "pending":
            return False
        self.state = "running"
        return True

class DeadlineQueue:
    def __init__(self):
        self.heap = []
        self.sequence = count()

    def add(self, job):
        heapq.heappush(self.heap, (job.due, next(self.sequence), job))

    def popDue(self, now):
        while self.heap and self.heap[0][0] <= now:
            _, _, job = heapq.heappop(self.heap)
            if job.claim():
                return job
        return None

class Executor:
    def run(self, job):
        print("Running", job.name)
        job.state = "done"

class Scheduler:
    def __init__(self):
        self.queue, self.executor = DeadlineQueue(), Executor()

    def schedule(self, job):
        self.queue.add(job)

    def cancel(self, job):
        if job.state != "pending":
            return False
        job.state = "canceled"
        return True

    def tick(self, now):
        while (job := self.queue.popDue(now)) is not None:
            self.executor.run(job)

# Step 1: Enqueue A due at 10 and B due at 4. The heap orders B first.
scheduler = Scheduler()
a, b = Job("A", 10), Job("B", 4)
scheduler.schedule(a)
scheduler.schedule(b)
# Step 2: Cancel B before time 4. The due check skips its canceled entry.
print("Canceled B:", scheduler.cancel(b))
scheduler.tick(4)
# Step 3: Advance the example clock to 10. Only A is claimed and executed.
scheduler.tick(10)
print("States:", a.state, b.state)`,
    output: "Canceled B: True\nRunning A\nStates: done canceled",
  },
  "Design a publish–subscribe broker": {
    intro: "A topic is an ordered stream of records. An offset is a record's position. Each subscription remembers its own next required offset, like an independent bookmark.",
    estimate: "A topic with 100 events and 10 subscribers stores 100 event payloads and 10 cursors, plus delivery tracking. It need not duplicate every payload ten times.",
    scope: "The example uses one in-memory partition and polling. Durable acknowledgments, retention and rebalancing are separate production decisions.",
    code: `class Topic:
    def __init__(self, first_offset):
        self.first = first_offset
        self.records = []

    def append(self, event):
        offset = self.first + len(self.records)
        self.records.append((offset, event))
        return offset

class Subscription:
    def __init__(self, first_offset):
        self.cursor = first_offset
        self.delivered = set()
        self.acknowledged = set()

    def ack(self, offset):
        if offset < self.cursor:
            return
        if offset not in self.delivered:
            raise ValueError("Offset never delivered")
        self.acknowledged.add(offset)
        while self.cursor in self.acknowledged:
            self.acknowledged.remove(self.cursor)
            self.delivered.remove(self.cursor)
            self.cursor += 1

class Dispatcher:
    def poll(self, topic, subscription, limit):
        start = subscription.cursor - topic.first
        batch = topic.records[start:start + limit]
        subscription.delivered.update(offset for offset, _ in batch)
        return batch

class Broker:
    def __init__(self):
        self.topics = {}
        self.dispatcher = Dispatcher()

    def publish(self, topic, event):
        if topic not in self.topics:
            self.topics[topic] = Topic(first_offset=10)
        return self.topics[topic].append(event)

# Step 1: Append three events. Each subscription owns its own next-required offset.
broker = Broker()
for event in ("created", "paid", "shipped"):
    broker.publish("orders", event)
a, b = Subscription(10), Subscription(10)
topic = broker.topics["orders"]
# Step 2: A receives all three. Acknowledging 11 leaves a gap at 10, so its cursor stays put.
print("A received:", broker.dispatcher.poll(topic, a, 3))
a.ack(11)
print("After ack 11:", a.cursor)
# Step 3: Acknowledging 10 closes the gap. Offset 12 can be redelivered, and B still starts at 10.
a.ack(10)
print("A next:", broker.dispatcher.poll(topic, a, 1))
print("B next:", broker.dispatcher.poll(topic, b, 1))`,
    output: "A received: [(10, 'created'), (11, 'paid'), (12, 'shipped')]\nAfter ack 11: 10\nA next: [(12, 'shipped')]\nB next: [(10, 'created')]",
  },
  "Design a chess game": {
    intro: "A piece can follow its movement rule and still make an illegal move: it might expose its own king. Test the proposed board before changing the real one.",
    estimate: "On an empty eight-by-eight board a rook has at most 14 destinations. For each candidate the demo copies the board, applies the move and checks whether the black rook attacks the white king.",
    scope: "This runnable position isolates the pinned white rook. It implements white rook moves against the displayed black rook; other pieces, black turns, castling, promotion and full endgame detection are extensions.",
    code: `from dataclasses import dataclass

class Board:
    def __init__(self, pieces):
        self.pieces = pieces.copy()

    def pieceAt(self, square):
        return self.pieces.get(square)

    def rook_targets(self, square):
        file, rank = ord(square[0]) - ord("a"), int(square[1]) - 1
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            x, y = file + dx, rank + dy
            while 0 <= x < 8 and 0 <= y < 8:
                target = chr(ord("a") + x) + str(y + 1)
                yield target
                if self.pieceAt(target):
                    break
                x, y = x + dx, y + dy

@dataclass
class Position:
    board: Board
    sideToMove: str

class MoveGenerator:
    # Focused position: white king + rook, black king + rook.
    def legalMoves(self, position, source):
        board = position.board
        if position.sideToMove != "white" or board.pieceAt(source) != "WR":
            return []
        legal = []
        for target in board.rook_targets(source):
            occupant = board.pieceAt(target)
            if occupant and (occupant.startswith("W") or occupant == "BK"):
                continue
            trial = Board(board.pieces)
            trial.pieces[target] = trial.pieces.pop(source)
            king = next(s for s, p in trial.pieces.items() if p == "WK")
            attacked = any(king in trial.rook_targets(s)
                           for s, p in trial.pieces.items() if p == "BR")
            if not attacked:
                legal.append(target)
        return legal

class Game:
    def __init__(self, position):
        self.position = position
        self.generator = MoveGenerator()

    def move(self, source, target):
        if target not in self.generator.legalMoves(self.position, source):
            return "Illegal move"
        pieces = self.position.board.pieces
        pieces[target] = pieces.pop(source)
        self.position.sideToMove = "black"
        return "Accepted"

# Step 1: On file e the white rook at e2 shields its king at e1 from the black rook at e8.
game = Game(Position(Board({"e1": "WK", "e2": "WR", "e8": "BR", "a8": "BK"}), "white"))
# Step 2: Test e2→f2 on a copy. The open line to e1 exposes the king, so discard the copy.
print("e2 to f2:", game.move("e2", "f2"), "| turn:", game.position.sideToMove)
# Step 3: e2→e3 still blocks the attack. Commit this move and pass the turn to black.
print("e2 to e3:", game.move("e2", "e3"), "| turn:", game.position.sideToMove)`,
    output: "e2 to f2: Illegal move | turn: white\ne2 to e3: Accepted | turn: black",
  },
  "Design a tic-tac-toe game": {
    intro: "Players alternately mark empty squares. A winning line has the same player's mark in every square of one row, column or diagonal.",
    estimate: "On a ten-by-ten board an accepted move changes one row, one column and at most two diagonal counters. The board can store 100 marks, but checking for a win needs at most four counters.",
    scope: "The win condition is a full N-square line. A shorter target, such as four in a row on a larger board, needs a different win check.",
    code: `from dataclasses import dataclass

class Board:
    def __init__(self, n):
        self.n = n
        self.cells = {}

    def mark(self, cell, player):
        row, col = cell
        if not (0 <= row < self.n and 0 <= col < self.n) or cell in self.cells:
            raise ValueError("Invalid cell")
        self.cells[cell] = player

class LineCounters:
    def __init__(self, n):
        self.n = n
        self.rows, self.cols = [0] * n, [0] * n
        self.diag = self.anti = 0

    def record(self, row, col, player):
        mark = 1 if player == "X" else -1
        self.rows[row] += mark
        self.cols[col] += mark
        if row == col:
            self.diag += mark
        if row + col == self.n - 1:
            self.anti += mark
        totals = (self.rows[row], self.cols[col], self.diag, self.anti)
        return any(abs(total) == self.n for total in totals)

@dataclass
class GameOutcome:
    state: str = "ongoing"

class Game:
    def __init__(self, n):
        self.board, self.lines = Board(n), LineCounters(n)
        self.turn, self.outcome = "X", GameOutcome()

    def play(self, player, cell):
        if self.outcome.state != "ongoing" or player != self.turn:
            raise ValueError("Move refused")
        self.board.mark(cell, player)
        if self.lines.record(*cell, player):
            self.outcome.state = player + " wins"
        elif len(self.board.cells) == self.board.n ** 2:
            self.outcome.state = "draw"
        else:
            self.turn = "O" if player == "X" else "X"
        return self.outcome.state

# Step 1: Alternate legal moves. X occupies two squares in row 0.
game = Game(3)
for player, cell in [("X", (0, 0)), ("O", (1, 0)), ("X", (0, 1)), ("O", (1, 1))]:
    game.play(player, cell)
print("Row 0 counter:", game.lines.rows[0])
# Step 2: X completes row 0. Its signed sum reaches +3.
print(game.play("X", (0, 2)))
# Step 3: Even an empty square cannot accept another move after the win.
try:
    game.play("O", (2, 2))
except ValueError as error:
    print(error)`,
    output: "Row 0 counter: 2\nX wins\nMove refused",
  },
  "Design snakes and ladders": {
    intro: "Players move a token by a die roll. Landing on the start of a ladder moves it up; landing on a snake moves it down. The game, not the die, determines whose turn is next.",
    estimate: "With one jump allowed per roll, resolving a move takes one addition and at most one jump-map lookup. The number of other players does not change that cost.",
    scope: "This variant uses one jump per roll and an exact finish. The fixed roll sequence makes the example repeatable; replace it with random dice for ordinary play.",
    code: `class Board:
    def __init__(self, finish, jumps):
        self.finish, self.jumps = finish, jumps
        if any(not (1 <= a < finish and 1 <= b <= finish) for a, b in jumps.items()):
            raise ValueError("Invalid jump")

    def jumpFrom(self, square):
        return self.jumps.get(square, square)

class Dice:
    def __init__(self, rolls):
        self.rolls = iter(rolls)

    def roll(self):
        result = next(self.rolls)
        if result not in range(1, 7):
            raise ValueError("Invalid die")
        return result

class MovePolicy:
    def resolve(self, board, start, roll):
        landing = start + roll
        if landing > board.finish:
            return start
        return board.jumpFrom(landing)

class Game:
    def __init__(self, board, dice, players):
        self.board, self.dice, self.players = board, dice, players
        self.positions = dict.fromkeys(players, 1)
        self.turn, self.winner = 0, None
        self.policy = MovePolicy()

    def takeTurn(self, player):
        if self.winner or self.players[self.turn] != player:
            raise ValueError("Out of turn")
        roll = self.dice.roll()
        end = self.policy.resolve(self.board, self.positions[player], roll)
        self.positions[player] = end
        if end == self.board.finish:
            self.winner = player
        else:
            self.turn = (self.turn + 1) % len(self.players)
        return end

# Step 1: Replay a position where Ana is at 5. Script the rolls so the trace is repeatable.
game = Game(Board(30, {8: 19, 24: 11}), Dice([3, 1, 5]), ["Ana", "Ben"])
game.positions["Ana"] = 5
# Step 2: Ana rolls 3 and lands on 8. The board sends her up the ladder to 19.
print("Ana:", game.takeTurn("Ana"))
print("Ben:", game.takeTurn("Ben"))
# Step 3: Ana rolls 5 from 19, lands on 24, and follows the snake down to 11.
print("Ana:", game.takeTurn("Ana"))`,
    output: "Ana: 19\nBen: 2\nAna: 11",
  },
  "Design a library lending system": {
    intro: "A book title and a physical copy are different objects. A loan refers to exactly one barcode, while a waiting patron often wants any copy of the same title.",
    estimate: "A successful return closes one loan, updates one copy and pops at most one patron from the front of a queue. A second return of that loan must pop zero patrons.",
    scope: "This script focuses on return and offer creation. It records the expiry day; checkout, renewal, expired-offer reassignment and durable transactions require additional operations.",
    code: `from collections import deque
from dataclasses import dataclass

@dataclass(frozen=True)
class Book:
    titleId: str

@dataclass
class Copy:
    barcode: str
    book: Book
    state: str = "on loan"

    def markReturned(self):
        self.state = "available"

@dataclass
class Loan:
    copy: Copy
    closed_at: int | None = None

    def close(self, returnedAt):
        if self.closed_at is not None:
            return False
        self.closed_at = returnedAt
        return True

class HoldQueue:
    def __init__(self, patrons):
        self.waiting = deque(patrons)

    def offerNext(self, copy, now):
        if not self.waiting:
            return None
        copy.state = "held for pickup"
        return self.waiting.popleft(), now + 2

class LendingService:
    def __init__(self, loans, queues):
        self.loans, self.queues = loans, queues
        self.offers = {}

    def returnCopy(self, loanId, now):
        loan = self.loans[loanId]
        if loan.close(now):
            copy = loan.copy
            copy.markReturned()
            queue = self.queues[copy.book.titleId]
            self.offers[loanId] = queue.offerNext(copy, now)
        return self.offers[loanId]

# Step 1: C1 is one physical copy of title T. Ben and Mia are waiting for any copy of T.
copy = Copy("C1", Book("T"))
queue = HoldQueue(["Ben", "Mia"])
service = LendingService({"L1": Loan(copy)}, {"T": queue})
# Step 2: On day 7, close L1 and offer C1 to Ben until day 9.
print("Offer:", service.returnCopy("L1", 7), "|", copy.state)
# Step 3: A duplicate scan returns Ben's saved offer; Mia keeps her place.
print("Repeat:", service.returnCopy("L1", 7), "| waiting:", list(queue.waiting))`,
    output: "Offer: ('Ben', 9) | held for pickup\nRepeat: ('Ben', 9) | waiting: ['Mia']",
  },
  "Design a ride matching service": {
    intro: "An offer invites a driver to accept. A trip is the confirmed assignment. Many offers can exist for one request, but only one driver may win it.",
    estimate: "Ranking 20 eligible drivers sorts 20 distances. Accepting an offer then checks one request and one active-driver entry; it does not repeat the entire ranking.",
    scope: "The code assumes precomputed distances and shares a lock within one process. Multiple matching servers need a shared atomic claim and a way to release drivers when trips finish.",
    code: `from dataclasses import dataclass
from threading import Lock

@dataclass(frozen=True)
class Trip:
    driver: str
    rider: str
    status: str = "assigned"

class MatchingPolicy:
    def rank(self, drivers):
        return sorted(drivers, key=drivers.get)  # Distance to pickup.

class RideRequest:
    def __init__(self, rider, pickup):
        self.rider, self.pickup = rider, pickup
        self.trip = None

    def offers(self, distances, expires, active_trips, assignment_lock):
        return [DriverOffer(self, driver, expires, active_trips, assignment_lock)
                for driver in MatchingPolicy().rank(distances)]

@dataclass
class DriverOffer:
    request: RideRequest
    driver: str
    expires: int
    active_trips: dict
    lock: object

    def accept(self, driverId, now):
        with self.lock:
            if driverId != self.driver:
                raise ValueError("Wrong driver")
            trip = self.request.trip
            if trip and trip.driver == driverId:
                return trip
            if trip or now >= self.expires or driverId in self.active_trips:
                raise ValueError("Offer unavailable")
            trip = Trip(driverId, self.request.rider)
            self.request.trip = self.active_trips[driverId] = trip
            return trip

# Step 1: Rank D1 and D2 by distance. All requests share the active-driver map and lock.
active, lock = {}, Lock()
request = RideRequest("Mia", "Station")
first, second = request.offers({"D1": 1, "D2": 2}, 30, active, lock)
# Step 2: D2 accepts before D1. The same critical section claims the request and the driver.
trip = second.accept("D2", 5)
print("Trip:", trip.driver, "picks up", trip.rider)
# Step 3: D1 is refused. D2 can safely retrieve the existing trip after a lost response.
try:
    first.accept("D1", 6)
except ValueError as error:
    print(error)
print("Same trip:", second.accept("D2", 7) is trip)`,
    output: "Trip: D2 picks up Mia\nOffer unavailable\nSame trip: True",
  },
  "Design a parcel locker bank": {
    intro:"A pickup permission links a named recipient to one occupied box until a deadline. The example uses hours measured from deposit.",
    estimate:"For 40 compartments, one scan can select a candidate in O(40) time. A size-indexed free list speeds allocation but must change only on confirmed occupancy transitions.",
    scope:"Single-station simulation. The caller supplies a demonstration token; a deployed service would issue private tokens and reconcile sensor events.",
    code: `from dataclasses import dataclass

@dataclass
class Compartment:
    name: str
    size: int
    parcel: str | None = None

@dataclass
class Pickup:
    owner: str
    box: Compartment
    expires: int
    collected: bool = False

class LockerBank:
    def __init__(self, boxes):
        self.boxes = boxes
        self.pickups = {}

    def deposit(self, parcel, size, owner, token, now):
        if token in self.pickups:
            raise ValueError("Duplicate pickup token")
        free = [box for box in self.boxes if box.parcel is None and box.size >= size]
        if not free:
            raise ValueError("No suitable compartment")
        box = min(free, key=lambda b: b.size)
        box.parcel = parcel
        self.pickups[token] = Pickup(owner, box, now + 24)
        return box.name

    def collect(self, owner, token, now):
        pickup = self.pickups[token]
        if pickup.owner != owner or now >= pickup.expires or pickup.collected:
            raise ValueError("Pickup unavailable")
        # The demo treats the door sensor as confirming removal immediately.
        parcel = pickup.box.parcel
        pickup.box.parcel = None
        pickup.collected = True
        return parcel

# Step 1: A size-2 parcel fits L2 but cannot use the smaller compartment S1.
bank = LockerBank([Compartment("S1", 1), Compartment("L2", 2)])
print("Deposit:", bank.deposit("books", 2, "Mia", "ticket-A", 0))
# Step 2: At hour 3 Mia collects her parcel. Only now does L2 become free.
print("Collected:", bank.collect("Mia", "ticket-A", 3))
# Step 3: Reusing the token fails even though the compartment is available again.
try:
    bank.collect("Mia", "ticket-A", 4)
except ValueError as error:
    print(error)`,
    output:"Deposit: L2\nCollected: books\nPickup unavailable",
  },
  "Design a text editor with undo and redo": {
    intro:"Think of undo history as a stack of successful changes. The most recent change has to be reversed first.",
    estimate:"With N characters, slicing and joining a Python string takes O(N) per edit. Each insert command stores only its offset and inserted text.",
    scope:"This editor uses character offsets and sequential edits. Collaborative changes and rich-text formatting require additional position semantics.",
    code: `from dataclasses import dataclass

@dataclass
class Document:
    text: str = ""

@dataclass(frozen=True)
class Insert:
    at: int
    text: str

    def apply(self, doc):
        if not 0 <= self.at <= len(doc.text):
            raise ValueError("Invalid offset")
        doc.text = doc.text[:self.at] + self.text + doc.text[self.at:]

    def revert(self, doc):
        doc.text = doc.text[:self.at] + doc.text[self.at + len(self.text):]

class History:
    def __init__(self, doc):
        self.doc = doc
        self.done, self.undone = [], []

    def edit(self, command):
        command.apply(self.doc)
        self.done.append(command)
        self.undone.clear()

    def undo(self):
        if self.done:
            command = self.done.pop()
            command.revert(self.doc)
            self.undone.append(command)

    def redo(self):
        if self.undone:
            command = self.undone.pop()
            command.apply(self.doc)
            self.done.append(command)

# Step 1: Insert s at offset 3 in cat, recording the successful command.
doc = Document("cat")
history = History(doc)
history.edit(Insert(3, "s"))
print(doc.text)
# Step 2: Undo restores cat. Redo reapplies the same insertion.
history.undo()
print(doc.text)
history.redo()
print(doc.text)
# Step 3: Undo again and type a different suffix. The abandoned redo branch disappears.
history.undo()
history.edit(Insert(3, "nip"))
history.redo()
print(doc.text)`,
    output:"cats\ncat\ncats\ncatnip",
  },
  "Design a spreadsheet formula evaluator": {
    intro:"A literal cell stores a number; a formula cell stores the names of other cells. Reading a formula follows those names to compute a number.",
    estimate:"For a dependency tree, evaluation visits every referenced occurrence. A shared subtree may be reevaluated along several paths; per-evaluation memoization bounds visits to unique reachable cells and edges.",
    scope:"The demo constructs formula objects directly. Parsing a formula string, formatting cells and handling very deep graphs are extensions.",
    code: `from dataclasses import dataclass

@dataclass(frozen=True)
class Sum:
    refs: tuple

class Sheet:
    def __init__(self):
        self.cells = {}

    def value(self, cell, path=frozenset()):
        if cell in path:
            raise ValueError("Circular reference")
        content = self.cells.get(cell, 0)
        if isinstance(content, Sum):
            return sum(self.value(ref, path | {cell}) for ref in content.refs)
        return content

    def set(self, cell, content):
        had_value = cell in self.cells
        previous = self.cells.get(cell)
        self.cells[cell] = content
        try:
            self.value(cell)
        except ValueError:
            if had_value:
                self.cells[cell] = previous
            else:
                del self.cells[cell]
            raise

# Step 1: Represent C1 as a sum of references rather than storing the result 7.
sheet = Sheet()
sheet.set("A1", 3)
sheet.set("B1", 4)
sheet.set("C1", Sum(("A1", "B1")))
print("C1:", sheet.value("C1"))
# Step 2: Changing A1 to 6 changes C1 to 10 on its next read.
sheet.set("A1", 6)
print("C1 after edit:", sheet.value("C1"))
# Step 3: Making A1 depend on C1 would form a loop. Reject and restore the old A1.
try:
    sheet.set("A1", Sum(("C1",)))
except ValueError as error:
    print(error, "| A1:", sheet.value("A1"))`,
    output:"C1: 7\nC1 after edit: 10\nCircular reference | A1: 6",
  },
  "Design a feature flag evaluator": {
    intro:"A feature flag answers a yes-or-no question for one user. For example, beta testers might see a new checkout while other users keep the current one.",
    estimate:"Ten ordered rules take at most ten predicate checks per evaluation. Storing a new immutable snapshot can share existing immutable rules.",
    scope:"Sequential in-memory example; simultaneous publishers require a lock or storage-level version comparison.",
    code: `from dataclasses import dataclass

@dataclass(frozen=True)
class Rule:
    field: str
    equals: str
    enabled: bool

    def matches(self, attributes):
        return attributes.get(self.field) == self.equals

@dataclass(frozen=True)
class Flag:
    default: bool
    rules: tuple

    def evaluate(self, attributes):
        for rule in self.rules:
            if rule.matches(attributes):
                return rule.enabled
        return self.default

class FlagStore:
    def __init__(self):
        self.flags = {}

    def publish(self, key, expected_version, flag):
        current, _ = self.flags.get(key, (0, None))
        if current != expected_version:
            raise ValueError("Stale change")
        self.flags[key] = (current + 1, flag)

    def enabled(self, key, attributes):
        return self.flags[key][1].evaluate(attributes)

# Step 1: Publish one complete ruleset. Suspended accounts take precedence over beta access.
store = FlagStore()
flag = Flag(False, (Rule("state", "suspended", False), Rule("group", "beta", True)))
store.publish("checkout", 0, flag)
# Step 2: Evaluate two accounts against the same snapshot; the first matching rule wins.
print(store.enabled("checkout", {"group": "beta"}))
print(store.enabled("checkout", {"group": "beta", "state": "suspended"}))
# Step 3: Another editor submits an update based on version zero. Reject the stale write.
try:
    store.publish("checkout", 0, Flag(True, ()))
except ValueError as error:
    print(error)`,
    output:"True\nFalse\nStale change",
  },
  "Design a warehouse batch allocator": {
    intro:"A batch is a group of identical units with the same expiry date. One shipment can draw units from several batches.",
    estimate:"Sorting B eligible batches costs O(B log B); scanning them to plan and commit is linear. A sorted index pays some of that cost when stock arrives.",
    scope:"One product in memory with sequential allocations. Durable claims, returns and multi-product orders belong at a wider transaction boundary.",
    code: `from dataclasses import dataclass

@dataclass
class Batch:
    name: str
    expiry: int
    units: int

@dataclass(frozen=True)
class Allocation:
    lines: tuple

class Warehouse:
    def __init__(self, batches):
        self.batches = batches

    def allocate(self, quantity, day):
        if quantity <= 0:
            raise ValueError("Positive quantity required")
        available = sorted((b for b in self.batches if b.expiry > day),
                           key=lambda b: (b.expiry, b.name))
        remaining, plan = quantity, []
        for batch in available:
            take = min(batch.units, remaining)
            if take:
                plan.append((batch, take))
                remaining -= take
            if not remaining:
                break
        if remaining:
            raise ValueError("Insufficient stock")
        for batch, take in plan:
            batch.units -= take
        return Allocation(tuple((b.name, take) for b, take in plan))

# Step 1: Day 3 excludes E, which expired at the start of today.
lots = [Batch("E", 3, 9), Batch("A", 4, 2), Batch("B", 8, 4)]
warehouse = Warehouse(lots)
# Step 2: Allocate three units by taking two from A before taking one from B.
print(warehouse.allocate(3, 3).lines)
# Step 3: Four more units are unavailable. A failed plan leaves B with three.
try:
    warehouse.allocate(4, 3)
except ValueError as error:
    print(error, "| B:", lots[2].units)`,
    output:"(('A', 2), ('B', 1))\nInsufficient stock | B: 3",
  },
  "Design a subscription renewal engine": {
    intro:"A subscription describes a continuing agreement. A renewal produces a price snapshot for one period of that agreement.",
    estimate:"One lookup retrieves a previous invoice. Storing 24 monthly invoices requires 24 price snapshots regardless of how many times renewal is retried.",
    scope:"Periods are consecutive integers; invoices are created without charging a real card. Calendar billing rules and tax are outside the example.",
    code: `from dataclasses import dataclass

@dataclass(frozen=True)
class Plan:
    name: str
    cents: int

@dataclass(frozen=True)
class Invoice:
    period: int
    plan: str
    cents: int

class Subscription:
    def __init__(self, plan):
        self.plan = plan
        self.next_plan = None
        self.invoices = {}

    def renew(self, period):
        if period in self.invoices:
            return self.invoices[period]
        if period != len(self.invoices) + 1:
            raise ValueError("Unexpected period")
        if self.next_plan:
            self.plan, self.next_plan = self.next_plan, None
        invoice = Invoice(period, self.plan.name, self.plan.cents)
        self.invoices[period] = invoice
        return invoice

# Step 1: Period 1 starts on Basic. The first invoice freezes its price.
sub = Subscription(Plan("Basic", 500))
print(sub.renew(1))
# Step 2: Schedule Pro for the next renewal. Retrying period 1 returns the Basic invoice.
sub.next_plan = Plan("Pro", 900)
print("Retry:", sub.renew(1).cents)
# Step 3: Period 2 applies the pending change once and invoices 900 cents.
print(sub.renew(2))`,
    output:"Invoice(period=1, plan='Basic', cents=500)\nRetry: 500\nInvoice(period=2, plan='Pro', cents=900)",
  },
  "Design a dependency-aware workflow runner": {
    intro:"A dependency means one task needs another task’s result. Build must finish before test can start, even if an executor is idle.",
    estimate:"Validation visits each task and dependency once. This small implementation scans all tasks on each ready query; maintaining remaining prerequisite counts improves repeated polling.",
    scope:"The demo drives completion by hand and validates ordering. A production executor would separate claiming, running, retrying and completing.",
    code: `from dataclasses import dataclass

@dataclass
class Task:
    name: str
    requires: tuple
    state: str = "pending"

class Workflow:
    def __init__(self, tasks):
        self.tasks = {task.name: task for task in tasks}
        if len(self.tasks) != len(tasks):
            raise ValueError("Duplicate task")
        seen, active = set(), set()
        def visit(name):
            if name not in self.tasks or name in active:
                raise ValueError("Missing dependency or cycle")
            if name in seen:
                return
            active.add(name)
            for parent in self.tasks[name].requires:
                visit(parent)
            active.remove(name)
            seen.add(name)
        for name in self.tasks:
            visit(name)

    def ready(self):
        return [t.name for t in self.tasks.values() if t.state == "pending"
                and all(self.tasks[p].state == "done" for p in t.requires)]

    def finish(self, name):
        if name not in self.ready():
            raise ValueError("Task blocked")
        self.tasks[name].state = "done"

# Step 1: Build must finish before either test or package can run.
flow = Workflow([Task("build", ()), Task("test", ("build",)), Task("package", ("build",)),
                 Task("release", ("test", "package"))])
print(flow.ready())
# Step 2: Completing build unlocks two independent tasks.
flow.finish("build")
print(flow.ready())
# Step 3: Release waits for both, even if test completes first.
flow.finish("test")
flow.finish("package")
print(flow.ready())`,
    output:"['build']\n['test', 'package']\n['release']",
  },
  "Design a support ticket assignment service": {
    intro:"A ticket is one customer request. Capacity measures how many unresolved tickets an agent can handle at once.",
    estimate:"For 12 agents the simple router can check all 12 and select the minimum in one pass over eligible agents. A per-skill index can narrow larger searches.",
    scope:"One service instance accepts sequential calls. Agent availability changes and concurrent assignments need explicit state transitions.",
    code: `from dataclasses import dataclass

@dataclass(frozen=True)
class Ticket:
    key: str
    skill: str

@dataclass
class Agent:
    name: str
    skills: set
    capacity: int
    active: int = 0

class Router:
    def __init__(self, agents):
        self.agents = agents
        self.assignments = {}

    def assign(self, ticket):
        if ticket.key in self.assignments:
            original, agent = self.assignments[ticket.key]
            if original != ticket:
                raise ValueError("Conflicting ticket")
            return agent.name
        eligible = [a for a in self.agents if ticket.skill in a.skills and a.active < a.capacity]
        if not eligible:
            raise ValueError("No eligible agent")
        agent = min(eligible, key=lambda a: (a.active, a.name))
        agent.active += 1
        self.assignments[ticket.key] = (ticket, agent)
        return agent.name

# Step 1: Only Ben has billing as a skill; he has capacity for one open ticket.
router = Router([Agent("Ana", {"returns"}, 2), Agent("Ben", {"billing"}, 1)])
ticket = Ticket("T1", "billing")
print("Assigned:", router.assign(ticket))
# Step 2: Replaying the same ticket returns Ben without using a second capacity slot.
print("Retry:", router.assign(ticket))
# Step 3: T2 needs billing too, but Ben is full; leave the new ticket unassigned.
try:
    router.assign(Ticket("T2", "billing"))
except ValueError as error:
    print(error)`,
    output:"Assigned: Ben\nRetry: Ben\nNo eligible agent",
  },

  "Design a bicycle docking station": {
    intro:"One open trip has custody of exactly one bike.",
    estimate:"One dock lookup per operation. Each active trip needs one bike reference and one return status.",
    scope:"This in-memory example follows Trip through the following three steps.",
    code:`from dataclasses import dataclass

@dataclass
class Bike:
    tag: str

@dataclass
class Dock:
    name: str
    bike: Bike | None

@dataclass
class Trip:
    bike: Bike
    returned_to: str | None = None

    @classmethod
    def checkout(cls, dock):
        if dock.bike is None:
            raise ValueError("Empty dock")
        bike, dock.bike = dock.bike, None
        return cls(bike)

    def return_to(self, dock):
        if self.returned_to is not None:
            return self.returned_to
        if dock.bike is not None:
            raise ValueError("Dock full")
        dock.bike = self.bike
        self.returned_to = dock.name
        return dock.name

# Step 1: Checkout moves B4 from North into the rider's active trip.
north, south = Dock("North", Bike("B4")), Dock("South", Bike("B9"))
trip = Trip.checkout(north)
print("Riding:", trip.bike.tag)
# Step 2: South is full, so this return fails and the trip stays open.
try:
    trip.return_to(south)
except ValueError as error:
    print(error)
# Step 3: Dock at East. A lost response can be retried against the same trip.
east = Dock("East", None)
print("Receipt:", trip.return_to(east), "| retry:", trip.return_to(east))`,
    output:"Riding: B4\nDock full\nReceipt: East | retry: East",
  },
  "Design a course waitlist": {
    intro:"A temporary offer consumes a seat until it expires or the student accepts.",
    estimate:"Three seats and five applicants leave two waiting. Count pending offers against capacity.",
    scope:"This in-memory example follows Course through the following three steps.",
    code:`from collections import deque
from dataclasses import dataclass

@dataclass(frozen=True)
class Offer:
    student: str
    expires: int

class Course:
    def __init__(self, capacity):
        self.capacity = capacity
        self.active, self.waiting, self.offers = set(), deque(), {}

    def refresh(self, day):
        self.offers = {s: o for s, o in self.offers.items() if day < o.expires}
        while self.waiting and len(self.active) + len(self.offers) < self.capacity:
            student = self.waiting.popleft()
            self.offers[student] = Offer(student, day + 1)

    def join(self, student, day):
        self.refresh(day)
        if student in self.active or student in self.waiting or student in self.offers:
            raise ValueError("Already joined")
        if len(self.active) + len(self.offers) < self.capacity:
            self.active.add(student)
        else:
            self.waiting.append(student)

    def cancel(self, student, day):
        self.active.remove(student)
        self.refresh(day)

    def accept(self, student, day):
        self.refresh(day)
        if student not in self.offers:
            raise ValueError("No live offer")
        del self.offers[student]
        self.active.add(student)

# Step 1: A, B and C enroll; D and E queue behind them.
course = Course(3)
for name in "ABCDE":
    course.join(name, 0)
# Step 2: C cancels. D gets the free seat held until day 1.
course.cancel("C", 0)
print("First offer:", list(course.offers))
# Step 3: At expiry the seat passes to E; accepting fills the class again.
course.accept("E", 1)
print("Enrolled:", sorted(course.active))`,
    output:"First offer: ['D']\nEnrolled: ['A', 'B', 'E']",
  },
  "Design a restaurant table coordinator": {
    intro:"Cleaning tables cannot be assigned to a party.",
    estimate:"For 20 tables and 12 allowed adjacent pairs, inspect at most 32 candidates for one seating.",
    scope:"This in-memory example follows HostDesk through the following three steps.",
    code:`from dataclasses import dataclass

@dataclass
class Table:
    number: int
    seats: int
    state: str = "ready"
    reserved_for: str | None = None

class HostDesk:
    def __init__(self, tables, adjacent_pairs):
        self.tables = {t.number: t for t in tables}
        self.pairs = adjacent_pairs

    def seat(self, party, size):
        groups = [(n,) for n in self.tables] + self.pairs
        for group in groups:
            tables = [self.tables[n] for n in group]
            if sum(t.seats for t in tables) < size:
                continue
            if all(t.state == "ready" and t.reserved_for in (None, party) for t in tables):
                for t in tables:
                    t.state, t.reserved_for = "occupied", None
                return tables
        raise ValueError("Wait for tables")

    def depart(self, tables):
        for t in tables:
            t.state = "cleaning"

# Step 1: Tables 1 and 2 are adjacent, but table 2 is reserved for Lee.
desk = HostDesk([Table(1, 4), Table(2, 2, reserved_for="Lee")], [(1, 2)])
try:
    desk.seat("Ana", 6)
except ValueError as error:
    print(error, "| table 1:", desk.tables[1].state)
# Step 2: Lee arrives with six people and claims both tables together.
tables = desk.seat("Lee", 6)
print("Seated at:", [t.number for t in tables])
# Step 3: Departure sends both tables to cleaning before they can seat another party.
desk.depart(tables)
print("After departure:", [t.state for t in tables])`,
    output:"Wait for tables | table 1: ready\nSeated at: [1, 2]\nAfter departure: ['cleaning', 'cleaning']",
  },
  "Design a package returns desk": {
    intro:"Only purchased units that pass inspection can generate a refund.",
    estimate:"Three purchased units allow at most three separately refundable lines. Keep the refund amount in integer cents.",
    scope:"This in-memory example follows ReturnDesk through the following three steps.",
    code:`from dataclasses import dataclass

@dataclass
class ReturnLine:
    unit: str
    state: str = "received"

class RefundPort:
    def __init__(self):
        self.payments = {}

    def refund(self, key, cents):
        return self.payments.setdefault(key, cents)

class ReturnDesk:
    def __init__(self, purchased, provider):
        self.purchased = purchased
        self.provider, self.lines = provider, {}

    def receive(self, unit):
        if unit not in self.purchased:
            raise ValueError("Unknown unit")
        return self.lines.setdefault(unit, ReturnLine(unit))

    def inspect(self, unit, approved):
        line = self.lines[unit]
        if line.state == "received":
            line.state = "approved" if approved else "rejected"

    def refund(self, unit):
        line = self.lines[unit]
        if line.state not in ("approved", "refunded"):
            raise ValueError("Inspection required")
        amount = self.provider.refund(unit, self.purchased[unit])
        line.state = "refunded"
        return amount

# Step 1: Scan the same purchased mug twice; both scans refer to one return line.
desk = ReturnDesk({"order7/mug1": 500, "order7/mug2": 500}, RefundPort())
key = "order7/mug1"
print("Same line:", desk.receive(key) is desk.receive(key))
# Step 2: Inspection approves this unit, allowing its 500-cent refund.
desk.inspect(key, True)
print("Refund cents:", desk.refund(key))
# Step 3: A retry uses the same provider key and leaves one payment.
desk.refund(key)
print("Provider payments:", len(desk.provider.payments))`,
    output:"Same line: True\nRefund cents: 500\nProvider payments: 1",
  },
  "Design a timed exam session": {
    intro:"The server decides whether the attempt is still editable.",
    estimate:"One attempt with 50 answered questions needs up to 50 stored answers. Submitting copies the answer set once.",
    scope:"This in-memory example follows Attempt through the following three steps.",
    code:`from dataclasses import dataclass

@dataclass(frozen=True)
class Exam:
    questions: tuple

@dataclass(frozen=True)
class Submission:
    answers: tuple

class Attempt:
    def __init__(self, exam, deadline):
        self.exam, self.deadline = exam, deadline
        self.version, self.answers, self.submission = 0, {}, None

    def check_edit(self, version, now):
        if self.submission or version != self.version or now >= self.deadline:
            raise ValueError("Edit refused")

    def save(self, question, answer, version, now):
        self.check_edit(version, now)
        if question not in self.exam.questions:
            raise ValueError("Unknown question")
        self.answers[question] = answer
        self.version += 1

    def submit(self, version, now):
        if self.submission is None:
            self.check_edit(version, now)
            self.submission = Submission(tuple(sorted(self.answers.items())))
        return self.submission

# Step 1: Save Q1 from version zero. The new version is one.
attempt = Attempt(Exam(("Q1", "Q2")), deadline=60)
attempt.save("Q1", "B", version=0, now=20)
# Step 2: Submit the current answers. A duplicate submission returns the same snapshot.
result = attempt.submit(version=1, now=55)
print("Submitted:", result.answers)
print("Same receipt:", attempt.submit(version=1, now=61) is result)
# Step 3: An older tab cannot overwrite the submitted answer.
try:
    attempt.save("Q1", "C", version=0, now=56)
except ValueError as error:
    print(error)`,
    output:"Submitted: (('Q1', 'B'),)\nSame receipt: True\nEdit refused",
  },
  "Design a configuration rollout": {
    intro:"A rollback is a new command, even when it selects an earlier configuration.",
    estimate:"A 10-device canary in a fleet of 1,000 needs only 10 acknowledgments before the next wave. Track applied status per device.",
    scope:"This in-memory example follows Rollout through the following three steps.",
    code:`from dataclasses import dataclass

@dataclass(frozen=True)
class Revision:
    name: str

@dataclass
class DeviceStatus:
    generation: int = 0
    applied: str = ""

class Rollout:
    def __init__(self, devices):
        self.devices = {name: DeviceStatus() for name in devices}
        self.generation, self.paused = 0, True
        self.history = []

    def publish(self, revision, wave):
        self.generation += 1
        self.target, self.wave = revision, set(wave)
        self.history.append(revision.name)
        self.paused = False
        return self.generation

    def acknowledge(self, device, generation):
        if device not in self.wave or generation != self.generation:
            return "stale"
        self.devices[device] = DeviceStatus(generation, self.target.name)
        return "applied"

    def command(self, device):
        if self.paused or device not in self.wave:
            return None
        return self.generation, self.target.name

# Step 1: Offer R2 to a canary device. Generation 1 identifies that command.
rollout = Rollout(["A", "B"])
old = rollout.publish(Revision("R2"), ["A"])
print("Canary:", rollout.command("A"))
# Step 2: Pause dispatch, then issue rollback to R1 as a fresh generation.
rollout.paused = True
print("Paused:", rollout.command("A"))
new = rollout.publish(Revision("R1"), ["A"])
# Step 3: A late R2 acknowledgement cannot satisfy the R1 command.
print(rollout.acknowledge("A", old), rollout.acknowledge("A", new))
print("History:", rollout.history)`,
    output:"Canary: (1, 'R2')\nPaused: None\nstale applied\nHistory: ['R2', 'R1']",
  },
  "Design a photo library with albums": {
    intro:"A photo can be present in several albums while its file exists only once.",
    estimate:"One image in ten albums needs one asset and ten membership references. Listing one album examines its memberships.",
    scope:"This in-memory example follows Library through the following three steps.",
    code:`from dataclasses import dataclass, field

@dataclass
class Photo:
    key: str
    trash_until: int | None = None

@dataclass
class Album:
    members: set = field(default_factory=set)

class Library:
    def __init__(self):
        self.photos, self.albums = {}, {}

    def add(self, album, key):
        photo = self.photos[key]
        if photo.trash_until is not None:
            raise ValueError("Photo in trash")
        self.albums.setdefault(album, Album()).members.add(key)

    def trash(self, key, today):
        photo = self.photos[key]
        if photo.trash_until is None:
            photo.trash_until = today + 7

    def restore(self, key, today):
        photo = self.photos[key]
        if photo.trash_until is not None and today >= photo.trash_until:
            raise ValueError("Retention expired")
        photo.trash_until = None

    def visible(self, album):
        return sorted(k for k in self.albums[album].members
                      if self.photos[k].trash_until is None)

# Step 1: The same photo belongs to two albums. Deleting album A only removes its memberships.
lib = Library()
lib.photos["P"] = Photo("P")
lib.add("A", "P")
lib.add("B", "P")
del lib.albums["A"]
print("B:", lib.visible("B"))
# Step 2: Trash P on day 3. It becomes invisible while its membership is retained.
lib.trash("P", 3)
print("In trash:", lib.visible("B"))
# Step 3: Restore on day 6, before day 10. Album B shows P again.
lib.restore("P", 6)
print("Restored:", lib.visible("B"))`,
    output:"B: ['P']\nIn trash: []\nRestored: ['P']",
  },
  "Design a print spooler": {
    intro:"A queued job is a request to print, while a printed page is a physical effect.",
    estimate:"With 100 pending jobs a linear dispatcher can examine all 100 before finding a compatible one.",
    scope:"This in-memory example follows Dispatcher through the following three steps.",
    code:`from dataclasses import dataclass

@dataclass
class PrintJob:
    key: str
    color: bool
    state: str = "queued"

class PrinterAdapter:
    def __init__(self, color):
        self.color, self.device_jobs = color, {}

    def submit(self, key):
        self.device_jobs.setdefault(key, "printed")
        # Simulate a lost acknowledgement after the physical effect.
        return "unknown"

class Dispatcher:
    def __init__(self):
        self.jobs = []

    def dispatch(self, printer):
        for job in self.jobs:
            if job.state == "queued" and (not job.color or printer.color):
                job.state = "claimed"
                job.state = printer.submit(job.key)
                return job
        return None

    def cancel(self, job):
        if job.state != "queued":
            return False
        job.state = "canceled"
        return True

# Step 1: A monochrome printer cannot claim a color job.
desk = Dispatcher()
job = PrintJob("J7", True)
desk.jobs.append(job)
print("Mono dispatch:", desk.dispatch(PrinterAdapter(False)))
# Step 2: A compatible printer executes J7, but the response is lost.
color = PrinterAdapter(True)
desk.dispatch(color)
print("After submit:", job.state, "| cancel:", desk.cancel(job))
# Step 3: Query the same device job key instead of printing a second copy.
job.state = color.device_jobs[job.key]
print("Reconciled:", job.state, "| physical jobs:", len(color.device_jobs))`,
    output:"Mono dispatch: None\nAfter submit: unknown | cancel: False\nReconciled: printed | physical jobs: 1",
  },
  "Design a build artifact cache": {
    intro:"Workers requesting identical inputs can share one completed build.",
    estimate:"With a four-byte budget, a three-byte result fits and a five-byte result must bypass storage. Eviction cost depends on the number of victims.",
    scope:"This in-memory example follows ArtifactCache through the following three steps.",
    code:`from collections import OrderedDict
from dataclasses import dataclass

@dataclass(frozen=True)
class ArtifactKey:
    inputs: str

@dataclass(frozen=True)
class Entry:
    data: bytes

class ArtifactCache:
    def __init__(self, budget):
        self.budget, self.used = budget, 0
        self.entries, self.in_flight = OrderedDict(), set()

    def request(self, key):
        if key in self.entries:
            self.entries.move_to_end(key)
            return "hit"
        if key in self.in_flight:
            return "wait"
        self.in_flight.add(key)
        return "build"

    def finish(self, key, data):
        self.in_flight.remove(key)
        if data is None or len(data) > self.budget:
            return "bypass"
        while self.used + len(data) > self.budget:
            _, victim = self.entries.popitem(last=False)
            self.used -= len(victim.data)
        self.entries[key] = Entry(data)
        self.used += len(data)
        return "stored"

# Step 1: Two requests for K choose one builder. The second caller waits.
cache = ArtifactCache(4)
key = ArtifactKey("compiler7/source2")
print(cache.request(key), cache.request(key))
# Step 2: Only a complete artifact is published. Waiting callers can now hit.
print(cache.finish(key, b"abc"), cache.request(key))
# Step 3: A five-byte result cannot fit. Keep the earlier three-byte entry.
big = ArtifactKey("compiler7/source3")
cache.request(big)
print(cache.finish(big, b"12345"), "| bytes:", cache.used)`,
    output:"build wait\nstored hit\nbypass | bytes: 3",
  },
  "Design a document approval workflow": {
    intro:"Both required roles must approve the same revision before publication.",
    estimate:"Two required roles and three revisions can yield six distinct approvals. Reviewing a new revision starts with zero applicable approvals.",
    scope:"This in-memory example follows Document through the following three steps.",
    code:`from dataclasses import dataclass

@dataclass(frozen=True)
class Revision:
    number: int
    text: str

@dataclass(frozen=True)
class Approval:
    revision: int
    role: str

@dataclass(frozen=True)
class Publication:
    revision: Revision

class Document:
    required = {"finance", "legal"}

    def __init__(self, text):
        self.current = Revision(1, text)
        self.approvals, self.published = set(), {}

    def revise(self, text):
        self.current = Revision(self.current.number + 1, text)

    def approve(self, number, role):
        if number != self.current.number or role not in self.required:
            raise ValueError("Invalid review")
        self.approvals.add(Approval(number, role))

    def publish(self):
        n = self.current.number
        if any(Approval(n, r) not in self.approvals for r in self.required):
            raise ValueError("Missing approval")
        return self.published.setdefault(n, Publication(self.current))

# Step 1: Finance approves revision 1; editing creates revision 2.
doc = Document("Draft")
doc.approve(1, "finance")
doc.revise("Revised")
# Step 2: Legal approves revision 2, but Finance's earlier approval does not carry forward.
doc.approve(2, "legal")
try:
    doc.publish()
except ValueError as error:
    print(error)
# Step 3: Finance approves the current revision. A repeated publish returns its receipt.
doc.approve(2, "finance")
published = doc.publish()
print("Published revision:", published.revision.number, "| same:", doc.publish() is published)`,
    output:"Missing approval\nPublished revision: 2 | same: True",
  },
  "Design an employee leave tracker": {
    intro:"Charge the employee only for working days covered by approved leave.",
    estimate:"A four-day interval with one holiday costs three days. Expanding dates takes work proportional to the calendar span.",
    scope:"This in-memory example follows WorkCalendar through the following three steps.",
    code:`from dataclasses import dataclass

@dataclass
class LeaveRequest:
    key: str
    days: frozenset
    state: str = "pending"

class WorkCalendar:
    def __init__(self, holidays):
        self.holidays = holidays

    def days(self, start, end):
        # Integer day 0 is Monday; end is exclusive.
        return frozenset(d for d in range(start, end)
                         if d % 7 < 5 and d not in self.holidays)

class LeaveAccount:
    def __init__(self, balance):
        self.balance, self.approved = balance, {}

    def approve(self, request):
        if request.state != "pending" or not request.days:
            raise ValueError("Invalid request")
        if any(request.days & days for days in self.approved.values()):
            raise ValueError("Overlapping leave")
        if request.key in self.approved or len(request.days) > self.balance:
            raise ValueError("Cannot approve")
        self.balance -= len(request.days)
        self.approved[request.key] = request.days
        request.state = "approved"

    def cancel(self, request):
        if request.state == "approved":
            self.balance += len(self.approved.pop(request.key))
            request.state = "canceled"

# Step 1: Monday through Thursday contains three chargeable days because day 2 is a holiday.
calendar = WorkCalendar({2})
account = LeaveAccount(5)
first = LeaveRequest("L1", calendar.days(0, 4))
account.approve(first)
print("Remaining:", account.balance)
# Step 2: A second request includes day 3, which is already approved.
try:
    account.approve(LeaveRequest("L2", calendar.days(3, 5)))
except ValueError as error:
    print(error)
# Step 3: Canceling twice restores the three debited days just once.
account.cancel(first)
account.cancel(first)
print("After cancellation:", account.balance)`,
    output:"Remaining: 2\nOverlapping leave\nAfter cancellation: 5",
  },
  "Design a leaderboard with ties": {
    intro:"Players with the same score share a rank.",
    estimate:"Sorting P players costs O(P log P) per full ranking. A correction touches the players in the changed match.",
    scope:"This in-memory example follows ScoreLedger through the following three steps.",
    code:`from collections import Counter
from dataclasses import dataclass

@dataclass(frozen=True)
class MatchResult:
    key: str
    version: int
    points: tuple

class RankingPolicy:
    def rank(self, scores):
        rows, previous, rank = [], None, 0
        for index, (name, score) in enumerate(sorted(scores.items(),
                key=lambda item: (-item[1], item[0])), 1):
            if score != previous:
                rank = index
            rows.append((rank, name, score))
            previous = score
        return rows

class ScoreLedger:
    def __init__(self):
        self.matches = {}
        self.scores = Counter()

    def post(self, result):
        old = self.matches.get(result.key)
        if old == result:
            return
        if result.version != (old.version + 1 if old else 1):
            raise ValueError("Unexpected version")
        if old:
            self.scores.subtract(dict(old.points))
        self.scores.update(dict(result.points))
        self.matches[result.key] = result

# Step 1: Two players tie at 8. Competition ranking gives the third player rank 3.
ledger = ScoreLedger()
match = MatchResult("M", 1, (("A", 8), ("B", 8), ("C", 6)))
ledger.post(match)
print(RankingPolicy().rank(ledger.scores))
# Step 2: Duplicate delivery is ignored; B still has 8 points.
ledger.post(match)
print("B:", ledger.scores["B"])
# Step 3: Replace the original match contribution. B now leads with 9.
ledger.post(MatchResult("M", 2, (("A", 8), ("B", 9), ("C", 6))))
print(RankingPolicy().rank(ledger.scores))`,
    output:"[(1, 'A', 8), (1, 'B', 8), (3, 'C', 6)]\nB: 8\n[(1, 'B', 9), (2, 'A', 8), (3, 'C', 6)]",
  },
  "Design a conference session check-in": {
    intro:"A reservation claims capacity. A successful entry records physical presence.",
    estimate:"A room with one seat and one reservation can have zero attendees. Count a person only after a successful scan.",
    scope:"This in-memory example follows CheckInDesk through the following three steps.",
    code:`from dataclasses import dataclass, field
from threading import Lock

@dataclass
class Session:
    name: str
    capacity: int
    reserved: set = field(default_factory=set)
    present: set = field(default_factory=set)

@dataclass(frozen=True)
class Attendance:
    ticket: str
    session: str

class CheckInDesk:
    def __init__(self):
        self.active, self.receipts = {}, {}
        self.lock = Lock()

    def check_in(self, ticket, session, scan_id, online=True):
        if not online:
            raise ValueError("Online confirmation required")
        with self.lock:
            record = Attendance(ticket, session.name)
            if scan_id in self.receipts:
                if self.receipts[scan_id] != record:
                    raise ValueError("Conflicting scan")
                return self.receipts[scan_id]
            if ticket in self.active:
                raise ValueError("Already attending")
            held_for_others = session.reserved - {ticket}
            if len(session.present) + len(held_for_others) >= session.capacity:
                raise ValueError("Session full")
            session.reserved.discard(ticket)
            session.present.add(ticket)
            self.active[ticket] = self.receipts[scan_id] = record
            return record

    def exit(self, ticket, session):
        if self.active[ticket].session != session.name:
            raise ValueError("Wrong session")
        session.present.remove(ticket)
        del self.active[ticket]

# Step 1: A reservation for T1 holds the last seat, but no attendee has entered yet.
room = Session("LLD", 1, {"T1"})
desk = CheckInDesk()
print("Before:", len(room.present))
# Step 2: The gate admits T1. The same scan returns its original attendance record.
first = desk.check_in("T1", room, "scan-7")
print("Same receipt:", desk.check_in("T1", room, "scan-7") is first)
# Step 3: T2 cannot enter a full room. Exiting frees capacity for a later scan.
try:
    desk.check_in("T2", room, "scan-8")
except ValueError as error:
    print(error)
desk.exit("T1", room)
print("Next:", desk.check_in("T2", room, "scan-9").ticket)`,
    output:"Before: 0\nSame receipt: True\nSession full\nNext: T2",
  },
  "Design a transactional key-value store": {
    intro:"Think of each open transaction as a sheet of edits placed over the committed data.",
    estimate:"With D open layers, a lookup checks up to D overlays and the base. M distinct writes in a closing layer cost O(M) to merge. Untouched keys consume no overlay space.",
    scope:"The example runs one session in memory so each visible value can be checked by hand.",
    code:`from dataclasses import dataclass, field

@dataclass
class WriteSet:
    values: dict = field(default_factory=dict)

class Store:
    def __init__(self):
        self.committed = {}
        self.layers = []

    def begin(self):
        self.layers.append(WriteSet())

    def put(self, key, value):
        if not self.layers:
            raise ValueError("Begin a transaction first")
        self.layers[-1].values[key] = value

    def get(self, key):
        for layer in reversed(self.layers):
            if key in layer.values:
                return layer.values[key]
        return self.committed.get(key)

    def finish(self, commit):
        if not self.layers:
            raise ValueError("No open transaction")
        layer = self.layers.pop()
        if commit:
            parent = self.layers[-1].values if self.layers else self.committed
            parent.update(layer.values)

# Step 1: Start the outer transaction and set seats to five.
store = Store()
store.begin()
store.put("seats", 5)
# Step 2: Commit an inner change into the outer transaction.
store.begin()
store.put("seats", 3)
store.finish(commit=True)
print("Visible inside:", store.get("seats"))
# Step 3: Roll back the outer transaction, then commit a fresh write.
store.finish(commit=False)
print("After rollback:", store.get("seats"))
store.begin()
store.put("seats", 7)
store.finish(commit=True)
print("Committed:", store.get("seats"))`,
    output:"Visible inside: 3\nAfter rollback: None\nCommitted: 7",
  },
  "Design a database connection pool": {
    intro:"A connection can serve many requests over its lifetime, but each checkout has exactly one borrower.",
    estimate:"Ten slots permit ten simultaneous checkouts. With 30 simultaneous callers and no releases, 20 receive a busy result. The free stack and active map take O(capacity) space.",
    scope:"The example uses a slot name as a stand-in for an open connection.",
    code:`from dataclasses import dataclass
from threading import Lock

@dataclass(frozen=True, eq=False)
class Lease:
    slot: str

class ConnectionPool:
    def __init__(self, slots):
        self.idle = list(slots)
        if len(set(self.idle)) != len(self.idle):
            raise ValueError("Duplicate connection slot")
        self.active = {}
        self.lock = Lock()

    def acquire(self):
        with self.lock:
            if not self.idle:
                raise RuntimeError("Pool busy")
            slot = self.idle.pop()
            lease = Lease(slot)
            self.active[slot] = lease
            return lease

    def release(self, lease):
        with self.lock:
            if self.active.get(lease.slot) is not lease:
                return False
            del self.active[lease.slot]
            self.idle.append(lease.slot)
            return True

# Step 1: Borrow the only connection and try a second checkout.
pool = ConnectionPool(["db-1"])
first = pool.acquire()
try:
    pool.acquire()
except RuntimeError as error:
    print(error)
# Step 2: A new borrower gets a fresh lease on the same slot.
pool.release(first)
second = pool.acquire()
print("Reused:", second.slot)
# Step 3: A delayed release from the first borrower cannot free it.
print("Stale release:", pool.release(first))
print("Current release:", pool.release(second))`,
    output:"Pool busy\nReused: db-1\nStale release: False\nCurrent release: True",
  },
  "Design a group chat with read receipts": {
    intro:"Message order belongs to the room. Reading progress belongs to each member.",
    estimate:"For 1,000 messages and 20 members, store 1,000 ordered messages, a retry index, and 20 read positions. A per-message receipt matrix could require 20,000 entries.",
    scope:"This example keeps the room in memory and processes one operation at a time.",
    code:`from dataclasses import dataclass

@dataclass(frozen=True)
class Message:
    seq: int
    text: str

class Conversation:
    def __init__(self, members):
        self.read_through = dict.fromkeys(members, 0)
        self.messages = []
        self.receipts = {}

    def send(self, sender, key, text):
        if sender not in self.read_through:
            raise ValueError("Unknown member")
        identity = (sender, key)
        if identity in self.receipts:
            message = self.receipts[identity]
            if message.text != text:
                raise ValueError("Conflicting retry")
            return message
        message = Message(len(self.messages) + 1, text)
        self.messages.append(message)
        self.receipts[identity] = message
        return message

    def mark_read(self, member, seq):
        if not 0 <= seq <= len(self.messages):
            raise ValueError("Unknown position")
        self.read_through[member] = max(self.read_through[member], seq)

# Step 1: Send two messages to a conversation.
room = Conversation(["Ava", "Ben"])
room.send("Ava", "a1", "Hello")
second = room.send("Ava", "a2", "Meet at noon?")
# Step 2: Retry the second send after a lost acknowledgment.
print("Retry sequence:", room.send("Ava", "a2", "Meet at noon?").seq)
print("Messages:", len(room.messages))
# Step 3: Ben's phone reports an older position after his laptop.
room.mark_read("Ben", second.seq)
room.mark_read("Ben", 1)
print("Read through:", room.read_through["Ben"])`,
    output:"Retry sequence: 2\nMessages: 2\nRead through: 2",
  },
  "Design a limit order matching engine": {
    intro:"A limit price sets the worst price the incoming participant will accept. A fill records a quantity that actually traded.",
    estimate:"With N resting orders and K eligible ones, scanning costs O(N) and sorting candidates costs O(K log K). At most K fills result from one incoming order.",
    scope:"One book processes orders in arrival order for one instrument.",
    code:`from dataclasses import dataclass

@dataclass
class Order:
    sequence: int
    side: str
    price: int
    remaining: int

class OrderBook:
    def __init__(self):
        self.open = []
        self.sequence = 0

    def place(self, side, price, quantity):
        if side not in ("buy", "sell") or price <= 0 or quantity <= 0:
            raise ValueError("Invalid order")
        self.sequence += 1
        incoming = Order(self.sequence, side, price, quantity)
        buys = side == "buy"
        eligible = [o for o in self.open if o.side != side and
                    (o.price <= price if buys else o.price >= price)]
        eligible.sort(key=lambda o: (o.price if buys else -o.price, o.sequence))
        fills = []
        for resting in eligible:
            taken = min(resting.remaining, incoming.remaining)
            resting.remaining -= taken
            incoming.remaining -= taken
            fills.append((resting.sequence, resting.price, taken))
            if incoming.remaining == 0:
                break
        self.open = [o for o in self.open if o.remaining]
        if incoming.remaining:
            self.open.append(incoming)
        return fills

# Step 1: Queue two sells at 50 and a more expensive sell at 52.
book = OrderBook()
book.place("sell", 50, 2)
book.place("sell", 50, 4)
book.place("sell", 52, 1)
# Step 2: Buy five units with a limit of 51. The earlier seller fills first.
print("Fills:", book.place("buy", 51, 5))
# Step 3: Inspect the unmatched quantities at both prices.
print("Resting:", [(o.price, o.remaining) for o in book.open])`,
    output:"Fills: [(1, 50, 2), (2, 50, 3)]\nResting: [(50, 1), (52, 1)]",
  },
  "Design an extensible file search": {
    intro:"Start with two questions. Which entry do we visit next, and does this file meet the caller’s criteria?",
    estimate:"A full search visits N entries once. For two constant-time predicates this costs O(N). The pending stack can hold O(N) entries in a wide directory. Results can be consumed one at a time.",
    scope:"An in-memory directory tree makes traversal order and filter results reproducible.",
    code:`from dataclasses import dataclass

@dataclass(frozen=True)
class File:
    name: str
    size: int

@dataclass
class Directory:
    children: list

class FileSearch:
    def find(self, root, matches):
        pending = [root]
        while pending:
            item = pending.pop()
            if isinstance(item, Directory):
                pending.extend(reversed(item.children))
            elif matches(item):
                yield item.name

# Step 1: Build a directory tree containing text and image files.
root = Directory([File("log.txt", 40), Directory([
    File("notes.txt", 12), File("photo.jpg", 60)])])
# Step 2: Combine two independent rules and stream the matches.
text_file = lambda file: file.name.endswith(".txt")
large = lambda file: file.size >= 40
search = FileSearch()
print("Large text:", list(search.find(root, lambda f: text_file(f) and large(f))))
# Step 3: Change the rule and reuse exactly the same traversal.
print("Any large file:", list(search.find(root, large)))`,
    output:"Large text: ['log.txt']\nAny large file: ['log.txt', 'photo.jpg']",
  },
};
