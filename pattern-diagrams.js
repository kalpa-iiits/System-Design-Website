'use strict';

// Nodes describe the objects and callables in the snippet. A trace can revisit
// a node with a different explanation as the example's state changes.
const patternDiagrams = {
  'S · Single Responsibility': [
    [['print','print(receipt(...))'],['total_cents','total_cents(items)',0,'evaluates'],['receipt','receipt(total)',0,'evaluates']],
    [[1,'Evaluate the innermost call first. The two units at 250 cents contribute 500; the one unit at 100 contributes 100.'],
     [1,'sum returns 600. Pricing returns a number without formatting the receipt.'],
     [2,'Receive 600 and format the string “Amount due: 600 cents”. This function owns the wording.'],
     [0,'Print the formatted receipt: Amount due: 600 cents.']]],
  'O · Open/Closed': [
    [['amount_due','amount_due(subtotal, pricing_rule)'],['regular','regular(cents)',0,'calls'],['member','member(cents)',0,'calls']],
    [[0,'Evaluate the first argument to print by passing 2000 and regular into amount_due.'],
     [1,'regular returns all 2000 cents. amount_due passes that result back.'],
     [0,'Evaluate the second argument using the same amount_due function and subtotal, this time with member.'],
     [2,'member computes 2000 × 90 // 100 = 1800 cents.'],
     [0,'Return the second result. The outer print displays 2000 1800.']]],
  'L · Liskov Substitution': [
    [['check_contract','check_contract(policy)'],['FullPrice','quote(cents)',0,'tests'],['Coupon','quote(cents)',1,'subclass']],
    [[0,'The first loop iteration passes a FullPrice instance into the shared contract check.'],
     [1,'For inputs 0, 300 and 1000, quote returns 0, 300 and 1000. All are within the allowed range.'],
     [1,'After the assertions pass, the outer loop calls quote(300) again and prints 300.'],
     [0,'The second iteration supplies Coupon to the very same assertions.'],
     [2,'Its override subtracts 500 with a floor of zero. The three results are 0, 0 and 500. Each satisfies the contract.'],
     [2,'The final quote(300) returns 0, producing the second output line.']]],
  'I · Interface Segregation': [
    [['receipt_status','receipt_status(reader, payment_id)'],['StatusReader','status(payment_id)',0,'requires'],['ReceiptArchive','status(payment_id)',1,'satisfies']],
    [[2,'Construct the archive with the record p42 → paid.'],
     [0,'Pass that archive and p42 to receipt_status.'],
     [1,'The reader annotation describes the one required operation: status. Python does not call the protocol stub.'],
     [2,'reader.status dispatches to ReceiptArchive.status, which looks up p42 and returns paid.'],
     [0,'Return the lookup result to print. The screen displays paid.']]],
  'D · Dependency Inversion': [
    [['Checkout','pay(cents)'],['PaymentPort','authorize(cents)',0,'requires'],['FakeGateway','authorize(cents)',1,'satisfies']],
    [[2,'Create the fake gateway and pass it into Checkout.'],
     [0,'Checkout stores the supplied object. The first pay call receives 1200 cents.'],
     [1,'pay calls the authorize operation defined by its port. The annotation describes the contract; the concrete gateway executes it.'],
     [2,'1200 is at or below the fake’s 5000-cent limit, so authorize returns approved.'],
     [0,'The second pay call delegates 6000 cents to the same gateway.'],
     [2,'6000 exceeds the limit, so authorize returns declined. The outer print displays approved declined.']]],

  'Factory Method': [
    [['Exporter','export(cells)'],['CsvExporter','make_writer()',0,'subclass'],['CsvWriter','render(cells)',1,'creates']],
    [[1,'Construct CsvExporter and call its inherited export method with two cells.'],[0,'export calls self.make_writer(). Python resolves that method on the concrete exporter.'],[1,'make_writer returns a new CsvWriter.'],[2,'render passes the cells to csv.writer. The comma inside the second value makes the writer quote it.'],[0,'Return the rendered row to print: tea,"hot, black".']]],
  'Abstract Factory': [
    [['toolbar','toolbar(theme)'],['LightTheme','button(), checkbox()',0,'calls'],['DarkTheme','button(), checkbox()',0,'calls']],
    [[0,'The first call receives LightTheme as its factory.'],[1,'Create both light controls: [Save] and [x].'],[0,'Join those controls for the first line. The second call receives DarkTheme.'],[2,'Create the matching dark controls: <Save> and <x>.'],[0,'Return <Save> <x> for the second line.']]],
  'Builder': [
    [['ReportBuilder','include(), build()'],['columns','mutable list',0,'owns'],['first','tuple snapshot',0,'builds']],
    [[0,'Create a builder, then call include("sku").'],[1,'Append sku to the list. include returns the builder for chaining.'],[2,'build copies the selected columns into the tuple assigned to first.'],[1,'include("units") adds a second column only to the mutable list.'],[2,'Printing first still shows a one-element tuple.'],[0,'The second build reads both current columns and prints the tuple containing sku and units.']]],
  'Prototype': [
    [['deepcopy','deepcopy(template)'],['template','source dictionary',0,'reads'],['practice','cloned dictionary',0,'returns']],
    [[1,'Start with the quiz template and its one-question list.'],[0,'Copy the dictionary recursively, including its mutable list.'],[2,'Append “Design a cache” to the independent list inside practice.'],[1,'The source still has one question.'],[2,'The clone has two, so print shows 1 2.']]],
  'Singleton': [
    [['config','cached accessor'],['lru_cache','maxsize=1',0,'uses'],['Config','currency',0,'creates']],
    [[0,'Evaluate the left config() call in the identity comparison.'],[1,'The first lookup misses; invoke the wrapped function.'],[2,'Create Config("INR") and return it for caching.'],[1,'The second lookup returns the same instance. The identity comparison prints True.'],[0,'The final config() also hits the cache. Reading currency prints INR.']]],
  'Adapter': [
    [['GramQuote','cents_for_grams(grams)'],['Carrier','cents_for_kg(kg)',0,'wraps']],
    [[0,'Wrap a Carrier and receive a quote request for 1200 grams.'],[0,'Round up to whole kilograms: (1200 + 999) // 1000 gives 2.'],[1,'Compute 2 × 80 cents and return 160.'],[0,'Forward the carrier’s result to print.']]],
  'Bridge': [
    [['Alert','publish(service)'],['ConsoleChannel','send(text)',0,'uses']],
    [[0,'Construct Alert with a ConsoleChannel instance.'],[0,'publish("Checkout") builds the message Checkout unavailable.'],[1,'send delivers it using print, producing Console: Checkout unavailable.']]],
  'Composite': [
    [['Outer Folder','size()'],['File(5)','size()',0,'contains'],['Inner Folder','size()',0,'contains'],['File(2)','size()',2,'contains'],['File(3)','size()',2,'contains']],
    [[0,'Request the size of the outer folder.'],[1,'Its first child contributes 5.'],[2,'Ask the nested folder to total its own children.'],[3,'Return 2 to the nested sum.'],[4,'Return 3 to the nested sum.'],[2,'Return the subtotal 5.'],[0,'Combine 5 and 5; print shows 10.']]],
  'Decorator': [
    [['gift_wrapped','gift_wrapped(quote)'],['total','inner function',0,'returns'],['base_quote','quote()',1,'wraps']],
    [[2,'The first argument to print calls base_quote directly and gets 500.'],[0,'For the second argument, capture base_quote in the returned function.'],[1,'The trailing () invokes total.'],[2,'The captured function supplies the original price of 500.'],[1,'Add 75. The two prices printed together are 500 575.']]],
  'Facade': [
    [['Kiosk','checkout(cents)'],['Ledger','record(cents)',0,'calls'],['Printer','receipt(sale_id)',0,'calls']],
    [[0,'Receive checkout(300) through one entry point.'],[1,'Record the sale and return sale-300.'],[0,'Pass that exact sale ID to the printer.'],[2,'Print Receipt sale-300.']]],
  'Flyweight': [
    [['style','cached style(color)'],['Style','immutable color',0,'creates'],['first','(1, 2, style)',0,'used by'],['second','(6, 8, style)',0,'used by']],
    [[0,'The first style("blue") lookup misses the cache.'],[1,'Create the immutable blue Style.'],[2,'Store the shared style alongside the first marker’s own coordinates.'],[0,'The second blue lookup hits the cache and returns the same Style.'],[3,'Store that reference with (6, 8). The identity test prints True and the two coordinate pairs remain distinct.']]],
  'Proxy': [
    [['LazyImage','draw()'],['Image','draw()',0,'loads']],
    [[0,'Initialize the proxy with name map and no loaded image.'],[0,'On the first draw, self.image is None.'],[1,'Construct Image("map"), printing Loading map, then draw it, printing Drawing map.'],[0,'On the second draw, the existing image satisfies the check.'],[1,'Draw the same object again. Only Drawing map is printed this time.']]],
  'Strategy': [
    [['checkout','checkout(cents, pricing)'],['regular','regular(cents)',0,'calls'],['student','student(cents)',0,'calls']],
    [[0,'Call checkout with 500 cents and the regular function.'],[1,'Return the original 500.'],[0,'Call the same checkout with 500 and the student function.'],[2,'Compute 500 × 80 // 100 = 400. The two returned prices print as 500 400.']]],
  'State': [
    [['Order','advance()'],['Draft','advance(order)',0,'state'],['Paid','advance(order)',0,'state'],['Shipped','advance(order)',0,'state']],
    [[0,'Initialize the order in Draft. The first loop iteration calls order.advance().'],[1,'Draft.advance replaces order.state with a Paid instance.'],[2,'The loop prints Paid.'],[0,'On the second iteration, delegate to the new current state.'],[2,'Paid.advance replaces order.state with Shipped.'],[3,'The loop prints Shipped and ends; Shipped.advance is never invoked.']]],
  'Observer': [
    [['Availability','subscribe(), release()'],['Display listener','lambda seat',0,'notifies'],['Waitlist listener','lambda seat',0,'notifies']],
    [[0,'Register the display callback followed by the waitlist callback.'],[0,'release("A3") takes a tuple snapshot of the listeners and starts iteration.'],[1,'The first listener prints Display: A3.'],[2,'The second prints Waitlist: A3.']]],
  'Command': [
    [['Insert','execute(), undo()'],['line','list("cat")',0,'edits']],
    [[1,'Create the mutable list of characters c, a, t.'],[0,'Capture that list, position 3, and the text s in one command.'],[0,'execute assigns s to the empty slice at position 3.'],[1,'Joining the modified list prints cats.'],[0,'undo deletes the slice starting at 3 with the length of the inserted text.'],[1,'Joining the restored list prints cat.']]],
  'Chain of Responsibility': [
    [['dispatch','dispatch(issue, handlers)'],['support','support(issue)',0,'tries'],['billing','billing(issue)',0,'tries']],
    [[0,'Begin the chain with invoice.'],[1,'Invoice does not match password; return None.'],[2,'Invoice matches, so return Review invoice. Dispatch immediately returns it to print.'],[0,'Begin a fresh traversal with refund.'],[1,'Refund does not match; return None.'],[2,'Refund does not match invoice either.'],[0,'The chain is exhausted, so return Escalate for the second line.']]],
  'Iterator': [
    [['Shelf','__iter__()'],['rows','nested lists',0,'owns'],['join','string consumer',0,'used by']],
    [[2,'join asks the shelf for its iterable sequence of titles.'],[0,'__iter__ returns a generator that visits each row in order.'],[1,'The first row supplies Dune. The empty middle row yields nothing.'],[0,'yield from streams Emma and Jane Eyre from the last row.'],[2,'Join the three yielded titles with the separator to produce Dune / Emma / Jane Eyre.']]],
  'Mediator': [
    [['AuctionDesk','offer(bidder, amount)'],['Mira','Bidder instance',0,'tracks'],['Dev','Bidder instance',0,'tracks']],
    [[0,'Receive Mira’s offer of 10. It exceeds the starting high of zero.'],[1,'Mira becomes the leader. There is no previous bidder to notify.'],[0,'Receive Dev’s offer of 12 and save the previous leader.'],[2,'Dev becomes the new leader at 12.'],[1,'The desk calls outbid() on Mira. The callback prints Mira was outbid.']]],
  'Memento': [
    [['Editor','save(), restore()'],['saved','(text, cursor)',0,'creates']],
    [[0,'Initialize the editor with draft and cursor position 5.'],[1,'save returns an immutable tuple holding both values.'],[0,'Change the editor to updated and move the cursor to zero.'],[1,'Pass the saved tuple back to restore.'],[0,'Unpack the original text and cursor. The final print shows draft 5.']]],
  'Template Method': [
    [['Importer','run(raw)'],['LineImporter','parse(raw)',0,'subclass']],
    [[1,'Create a LineImporter and call its inherited run method.'],[0,'run invokes self.parse on the raw text.'],[1,'Split into lines and strip whitespace, producing apple, an empty string, and pear.'],[0,"Filter out the empty string. The printed result is ['apple', 'pear']."]]],
  'Visitor': [
    [['SizeVisitor','folder(), file()'],['Folder','accept(visitor)',0,'visits'],['File(2)','accept(visitor)',1,'contains'],['File(5)','accept(visitor)',1,'contains']],
    [[1,'The root folder accepts the SizeVisitor and calls its folder method.'],[0,'Visit each child through child.accept(self).'],[2,'The first file dispatches back to visitor.file, which reads its size of 2.'],[3,'The second file dispatches back to visitor.file for a size of 5.'],[0,'The folder visit sums both results and returns 7 to print.']]],
  'Interpreter': [
    [['And','matches(cents)'],['AtLeast','threshold = 100',0,'left'],['Below','threshold = 200',0,'right']],
    [[0,'The comprehension tests each price against the same expression tree.'],[1,'99 fails the lower bound. Python short-circuits without evaluating Below.'],[1,'100 passes the lower bound.'],[2,'100 is below 200, so include it.'],[1,'199 passes the lower bound.'],[2,'199 also passes the upper check, so include it.'],[1,'200 still passes the lower bound.'],[2,'200 is not below 200; exclude it. The list printed is [100, 199].']]],
};
