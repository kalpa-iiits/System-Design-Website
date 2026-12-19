// Generated from the Backend textbook by tools/import_backend.py.
const backendChapters = [
  {
    "id": "python",
    "title": "Python fundamentals and internals",
    "page": 3,
    "questions": [
      [
        "1. What is the GIL in Python?",
        3,
        "The Global Interpreter Lock is a mechanism in traditional GIL-enabled CPython\nbuilds that allows only one thread at a time to execute Python bytecode within an\ninterpreter.\n\nIt simplifies certain aspects of memory management but limits parallel execution\nof CPU-bound Python code using threads.\n\nFor I/O-bound tasks, threads are useful because the GIL is released during many\nblocking I/O operations.\nfrom concurrent.futures import ThreadPoolExecutor\n\nwith ThreadPoolExecutor(max_workers=5) as executor:\n    results = list(executor.map(fetch_api, urls))\n\nFor CPU-bound work, multiprocessing or a process pool is often more appropriate.\nModern Python also offers optional free-threaded builds, so the GIL is not\nuniversal across all Python configurations.",
        [
          [
            "text",
            "The Global Interpreter Lock is a mechanism in traditional GIL-enabled CPython builds that allows only one thread at a time to execute Python bytecode within an interpreter."
          ],
          [
            "text",
            "It simplifies certain aspects of memory management but limits parallel execution of CPU-bound Python code using threads."
          ],
          [
            "text",
            "For I/O-bound tasks, threads are useful because the GIL is released during many blocking I/O operations."
          ],
          [
            "code",
            "from concurrent.futures import ThreadPoolExecutor\nwith ThreadPoolExecutor(max_workers=5) as executor:\n    results = list(executor.map(fetch_api, urls))"
          ],
          [
            "text",
            "For CPU-bound work, multiprocessing or a process pool is often more appropriate. Modern Python also offers optional free-threaded builds, so the GIL is not universal across all Python configurations."
          ]
        ]
      ],
      [
        "2. Multithreading vs multiprocessing vs asyncio?",
        3,
        "Feature           Threading             Multiprocessing        asyncio\n\n Execution         Multiple threads      Multiple processes     Cooperative tasks\n\n CPU parallelism   Limited by GIL for    Yes                    No, not by itself\n                   Python code\n\n Memory            Shared process        Separate process       Shared event-loop\n                   memory                memory                 thread\n\n Best use          Blocking I/O          CPU-intensive tasks    High-concurrency\n                                                                async I/O\n\n Overhead          Moderate              Higher                 Usually low per task\n\n\nUse threading for synchronous network requests, multiprocessing for CPU-heavy\ncomputations, and asyncio for large numbers of nonblocking I/O operations.",
        [
          [
            "table",
            [
              [
                "Feature",
                "Threading",
                "Multiprocessing",
                "asyncio"
              ],
              [
                "Execution",
                "Multiple threads",
                "Multiple processes",
                "Cooperative tasks"
              ],
              [
                "CPU parallelism",
                "Limited by GIL for Python code",
                "Yes",
                "No, not by itself"
              ],
              [
                "Memory",
                "Shared process memory",
                "Separate process memory",
                "Shared event-loop thread"
              ],
              [
                "Best use",
                "Blocking I/O",
                "CPU-intensive tasks",
                "High-concurrency async I/O"
              ],
              [
                "Overhead",
                "Moderate",
                "Higher",
                "Usually low per task"
              ]
            ]
          ],
          [
            "text",
            "Use threading for synchronous network requests, multiprocessing for CPU-heavy computations, and asyncio for large numbers of nonblocking I/O operations."
          ]
        ]
      ],
      [
        "3. What is the difference between shallow copy and deep copy?",
        3,
        "A shallow copy creates a new outer object but retains references to nested objects.\n\nA deep copy recursively copies nested objects where possible.\n\n\n\n\n\nimport copy\n\na = [[1, 2], [3, 4]]\n\nb = copy.copy(a)\nc = copy.deepcopy(a)\n\na[0][0] = 99\n\nprint(b[0][0]) # 99\n\nprint(c[0][0]) # 1",
        [
          [
            "text",
            "A shallow copy creates a new outer object but retains references to nested objects."
          ],
          [
            "text",
            "A deep copy recursively copies nested objects where possible."
          ],
          [
            "code",
            "import copy\na = [[1, 2], [3, 4]]\nb = copy.copy(a)\nc = copy.deepcopy(a)\na[0][0] = 99\nprint(b[0][0]) # 99\nprint(c[0][0]) # 1"
          ]
        ]
      ],
      [
        "4. What are decorators?",
        4,
        "A decorator wraps a function to extend its behavior without modifying the\nfunction's implementation.\nfrom functools import wraps\nimport time\n\ndef timer(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        try:\n             return func(*args, **kwargs)\n        finally:\n             print(time.perf_counter() - start)\n    return wrapper\n\n@timer\ndef process_order():\n    time.sleep(1)\n\nDjango uses decorators such as login_required, csrf_exempt, and\ntransaction.atomic.",
        [
          [
            "text",
            "A decorator wraps a function to extend its behavior without modifying the function's implementation."
          ],
          [
            "code",
            "from functools import wraps\nimport time\ndef timer(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        try:\n            return func(*args, **kwargs)\n        finally:\n            print(time.perf_counter() - start)\n    return wrapper\n@timer\ndef process_order():\n    time.sleep(1)"
          ],
          [
            "text",
            "Django uses decorators such as login_required, csrf_exempt, and transaction.atomic."
          ]
        ]
      ],
      [
        "5. What are generators and why are they useful?",
        4,
        "Generators produce values lazily using yield, rather than constructing the entire\nsequence in memory.\ndef numbers():\n    for i in range(1_000_000):\n        yield i\n\nThey are useful for streaming data, processing large files, and reducing memory\nconsumption.",
        [
          [
            "text",
            "Generators produce values lazily using yield, rather than constructing the entire sequence in memory."
          ],
          [
            "code",
            "def numbers():\n    for i in range(1_000_000):\n        yield i"
          ],
          [
            "text",
            "They are useful for streaming data, processing large files, and reducing memory consumption."
          ]
        ]
      ],
      [
        "6. What is the difference between is and ==?",
        4,
        "== checks value equality; is checks object identity.\n\n\n\n\n\na = [1, 2]\nb = [1, 2]\n\nprint(a == b) # True\n\nprint(a is b) # False\n\nUse is None rather than == None.",
        [
          [
            "text",
            "== checks value equality; is checks object identity."
          ],
          [
            "code",
            "a = [1, 2]\nb = [1, 2]\nprint(a == b) # True\nprint(a is b) # False"
          ],
          [
            "text",
            "Use is None rather than == None."
          ]
        ]
      ],
      [
        "7. What are mutable default arguments?",
        5,
        "Default argument objects are created when the function is defined, not each time\nit is called.\n# Problematic\ndef add_item(item, items=[]):\n    items.append(item)\n    return items\n\nThe list is shared across calls.\n\nCorrect approach:\ndef add_item(item, items=None):\n    if items is None:\n        items = []\n    items.append(item)\n    return items",
        [
          [
            "text",
            "Default argument objects are created when the function is defined, not each time it is called."
          ],
          [
            "code",
            "# Problematic\ndef add_item(item, items=[]):\n    items.append(item)\n    return items"
          ],
          [
            "text",
            "The list is shared across calls."
          ],
          [
            "text",
            "Correct approach:"
          ],
          [
            "code",
            "def add_item(item, items=None):\n    if items is None:\n        items = []\n    items.append(item)\n    return items"
          ]
        ]
      ],
      [
        "8. What is a context manager?",
        5,
        "A context manager manages resource acquisition and cleanup using __enter__ and\n__exit__, or contextlib.\nwith open(\"orders.csv\") as file:\n    data = file.read()\n\nThe file is closed automatically when the context exits, including when an\nexception occurs.",
        [
          [
            "text",
            "A context manager manages resource acquisition and cleanup using __enter__ and __exit__, or contextlib."
          ],
          [
            "code",
            "with open(\"orders.csv\") as file:\n    data = file.read()"
          ],
          [
            "text",
            "The file is closed automatically when the context exits, including when an exception occurs."
          ]
        ]
      ],
      [
        "9. What is the difference between @staticmethod, @classmethod, and instance methods?",
        5,
        "An instance method receives self, a class method receives cls, and a static method\nreceives neither automatically.\n\n\n\n\n\nclass Order:\n    def process(self):\n        return self\n\n    @classmethod\n    def from_dict(cls, data):\n        return cls()\n\n    @staticmethod\n    def validate_quantity(qty):\n        return qty > 0\n\nClass methods are useful for alternative constructors. Static methods group\nrelated utility behavior.",
        [
          [
            "text",
            "An instance method receives self, a class method receives cls, and a static method receives neither automatically."
          ],
          [
            "code",
            "class Order:\n    def process(self):\n        return self\n    @classmethod\n    def from_dict(cls, data):\n        return cls()\n    @staticmethod\n    def validate_quantity(qty):\n        return qty > 0"
          ],
          [
            "text",
            "Class methods are useful for alternative constructors. Static methods group related utility behavior."
          ]
        ]
      ],
      [
        "10. What is MRO in Python?",
        6,
        "Method Resolution Order determines the sequence Python follows when searching\nfor inherited methods.\n\nPython uses C3 linearization.\nclass A:\n    pass\n\nclass B(A):\n    pass\n\nprint(B.__mro__)\n\nThis is particularly relevant to Django class-based views and mixins.",
        [
          [
            "text",
            "Method Resolution Order determines the sequence Python follows when searching for inherited methods."
          ],
          [
            "text",
            "Python uses C3 linearization."
          ],
          [
            "code",
            "class A:\n    pass\nclass B(A):\n    pass\nprint(B.__mro__)"
          ],
          [
            "text",
            "This is particularly relevant to Django class-based views and mixins."
          ]
        ]
      ],
      [
        "11. What is the difference between an iterator and an iterable?",
        6,
        "An iterable can provide an iterator through iter(). An iterator implements\n__next__() and tracks iteration state.\nitems = [1, 2, 3]\niterator = iter(items)\n\nprint(next(iterator)) # 1",
        [
          [
            "text",
            "An iterable can provide an iterator through iter(). An iterator implements __next__() and tracks iteration state."
          ],
          [
            "code",
            "items = [1, 2, 3]\niterator = iter(items)\nprint(next(iterator)) # 1"
          ]
        ]
      ],
      [
        "12. What is the difference between async def and a normal function?",
        6,
        "async def creates a coroutine function. Calling it returns a coroutine object, wh\nich must be awaited or scheduled.\n\nimport asyncio\n\nasync def fetch():\n    await asyncio.sleep(1)\n    return \"done\"\n\nresult = asyncio.run(fetch())\n\n\n\n\n\nAn async function is not automatically nonblocking. Calling synchronous blocking\ncode inside it can block the event loop.",
        [
          [
            "text",
            "async def creates a coroutine function. Calling it returns a coroutine object, which must be awaited or scheduled."
          ],
          [
            "code",
            "import asyncio\nasync def fetch():\n    await asyncio.sleep(1)\n    return \"done\"\nresult = asyncio.run(fetch())"
          ],
          [
            "text",
            "An async function is not automatically nonblocking. Calling synchronous blocking code inside it can block the event loop."
          ]
        ]
      ],
      [
        "13. What is a race condition?",
        7,
        "A race condition occurs when the correctness of a result depends on the timing of\nconcurrent operations.\n\nFor example, two workers read inventory quantity 1, both decide it is available,\nand both attempt to sell it.\n\nPrevent this with atomic database updates, row locks, or appropriate\nsynchronization.",
        [
          [
            "text",
            "A race condition occurs when the correctness of a result depends on the timing of concurrent operations."
          ],
          [
            "text",
            "For example, two workers read inventory quantity 1, both decide it is available, and both attempt to sell it."
          ],
          [
            "text",
            "Prevent this with atomic database updates, row locks, or appropriate synchronization."
          ]
        ]
      ],
      [
        "14. What are Python descriptors?",
        7,
        "Descriptors customize attribute access through methods such as __get__, __set__,\nand __delete__.\n\nDjango ORM field access and Python's property mechanism rely on descriptor\nconcepts.\nclass Product:\n    @property\n    def price_with_tax(self):\n        return self.price * 1.18",
        [
          [
            "text",
            "Descriptors customize attribute access through methods such as __get__, __set__, and __delete__."
          ],
          [
            "text",
            "Django ORM field access and Python's property mechanism rely on descriptor concepts."
          ],
          [
            "code",
            "class Product:\n    @property\n    def price_with_tax(self):\n        return self.price * 1.18"
          ]
        ]
      ],
      [
        "15. What is the difference between list, tuple, set, and dict?",
        7,
        "Type             Ordered                Mutable               Duplicate\n                                                               values/elements\n\n list             Yes                    Yes                   Allowed\n\n tuple            Yes                    No                    Allowed\n\n set              No positional order    Yes                   Elements unique\n\n dict             Insertion ordered      Yes                   Keys unique\n\n\nAverage-case dictionary and set membership lookup is O(1), assuming\nwell-behaved hashing.",
        [
          [
            "table",
            [
              [
                "Type",
                "Ordered",
                "Mutable",
                "Duplicate values/elements"
              ],
              [
                "list",
                "Yes",
                "Yes",
                "Allowed"
              ],
              [
                "tuple",
                "Yes",
                "No",
                "Allowed"
              ],
              [
                "set",
                "No positional order",
                "Yes",
                "Elements unique"
              ],
              [
                "dict",
                "Insertion ordered",
                "Yes",
                "Keys unique"
              ]
            ]
          ],
          [
            "text",
            "Average-case dictionary and set membership lookup is O(1), assuming well-behaved hashing."
          ]
        ]
      ]
    ]
  },
  {
    "id": "django",
    "title": "Django framework and ORM",
    "page": 8,
    "questions": [
      [
        "16. Explain Django's request-response lifecycle.",
        8,
        "A typical request passes through:\n\nNginx or another reverse proxy.\n\nGunicorn or an ASGI server.\n\nDjango middleware.\n\nURL resolution.\n\nView execution.\n\nORM/database operations.\n\nResponse middleware.\n\nHTTP response.\n\nMiddleware can short-circuit the normal flow by returning a response before the\nview executes.",
        [
          [
            "text",
            "A typical request passes through:"
          ],
          [
            "text",
            "Nginx or another reverse proxy."
          ],
          [
            "text",
            "Gunicorn or an ASGI server."
          ],
          [
            "text",
            "Django middleware."
          ],
          [
            "text",
            "URL resolution."
          ],
          [
            "text",
            "View execution."
          ],
          [
            "text",
            "ORM/database operations."
          ],
          [
            "text",
            "Response middleware."
          ],
          [
            "text",
            "HTTP response."
          ],
          [
            "text",
            "Middleware can short-circuit the normal flow by returning a response before the view executes."
          ]
        ]
      ],
      [
        "17. What is the difference between WSGI and ASGI?",
        8,
        "WSGI is the traditional synchronous Python web application interface.\n\nASGI supports asynchronous communication, including HTTP and WebSockets.\n\nDjango supports both. ASGI is particularly useful for asynchronous views and\nlong-lived connections, although synchronous ORM or middleware operations still\nrequire careful handling.",
        [
          [
            "text",
            "WSGI is the traditional synchronous Python web application interface."
          ],
          [
            "text",
            "ASGI supports asynchronous communication, including HTTP and WebSockets."
          ],
          [
            "text",
            "Django supports both. ASGI is particularly useful for asynchronous views and long-lived connections, although synchronous ORM or middleware operations still require careful handling."
          ]
        ]
      ],
      [
        "18. What is Django middleware?",
        8,
        "Middleware processes requests and responses globally.\nclass RequestTimingMiddleware:\n    def __init__(self, get_response):\n        self.get_response = get_response\n\n    def __call__(self, request):\n        start = time.perf_counter()\n        response = self.get_response(request)\n        logger.info(\n            \"Duration: %.3fs\",\n            time.perf_counter() - start\n        )\n        return response\n\nUse it for logging, authentication-related processing, security headers, and\ntracing.",
        [
          [
            "text",
            "Middleware processes requests and responses globally."
          ],
          [
            "code",
            "class RequestTimingMiddleware:\n    def __init__(self, get_response):\n        self.get_response = get_response\n    def __call__(self, request):\n        start = time.perf_counter()\n        response = self.get_response(request)\n        logger.info(\n            \"Duration: %.3fs\",\n            time.perf_counter() - start\n        )\n        return response"
          ],
          [
            "text",
            "Use it for logging, authentication-related processing, security headers, and tracing."
          ]
        ]
      ],
      [
        "19. What are Django signals?",
        9,
        "Signals allow receivers to react to events such as post_save or pre_delete.\n@receiver(post_save, sender=Order)\ndef order_saved(sender, instance, created, **kwargs):\n    if created:\n        logger.info(\"Order created\")\n\nAvoid hiding complex business workflows in signals. Explicit service functions are\noften easier to debug and test.",
        [
          [
            "text",
            "Signals allow receivers to react to events such as post_save or pre_delete."
          ],
          [
            "code",
            "@receiver(post_save, sender=Order)\ndef order_saved(sender, instance, created, **kwargs):\n    if created:\n        logger.info(\"Order created\")"
          ],
          [
            "text",
            "Avoid hiding complex business workflows in signals. Explicit service functions are often easier to debug and test."
          ]
        ]
      ],
      [
        "20. What is the N+1 query problem?",
        9,
        "Suppose you fetch 100 orders and then access each order's customer.\norders = Order.objects.all()\n\nfor order in orders:\n    print(order.customer.name)\n\nThis can execute 101 database queries.\n\nOptimize:\norders = Order.objects.select_related(\"customer\")\n\nselect_related() joins single-valued relationships; prefetch_related() performs\nseparate queries and assembles multi-valued relationships in Python.",
        [
          [
            "text",
            "Suppose you fetch 100 orders and then access each order's customer."
          ],
          [
            "code",
            "orders = Order.objects.all()\nfor order in orders:\n    print(order.customer.name)"
          ],
          [
            "text",
            "This can execute 101 database queries."
          ],
          [
            "text",
            "Optimize:"
          ],
          [
            "code",
            "orders = Order.objects.select_related(\"customer\")"
          ],
          [
            "text",
            "select_related() joins single-valued relationships; prefetch_related() performs separate queries and assembles multi-valued relationships in Python."
          ]
        ]
      ],
      [
        "21. select_related() vs prefetch_related()?",
        9,
        "select_related() uses SQL joins for foreign-key and one-to-one relationships.\n\nprefetch_related() generally uses additional queries for reverse foreign-key and\nmany-to-many relationships.\nOrder.objects.select_related(\"customer\")\n\nAuthor.objects.prefetch_related(\"books\")\n\nChoose based on relationship type and query behavior.",
        [
          [
            "text",
            "select_related() uses SQL joins for foreign-key and one-to-one relationships."
          ],
          [
            "text",
            "prefetch_related() generally uses additional queries for reverse foreign-key and many-to-many relationships."
          ],
          [
            "code",
            "Order.objects.select_related(\"customer\")\nAuthor.objects.prefetch_related(\"books\")"
          ],
          [
            "text",
            "Choose based on relationship type and query behavior."
          ]
        ]
      ],
      [
        "22. What is transaction.atomic()?",
        9,
        "It creates a transactional block. If an exception causes the block to exit\nunsuccessfully, its database changes are rolled back.\nfrom django.db import transaction\n\nwith transaction.atomic():\n    order = Order.objects.create(...)\n    Payment.objects.create(order=order, ...)\n\nNested atomic blocks generally use savepoints.",
        [
          [
            "text",
            "It creates a transactional block. If an exception causes the block to exit unsuccessfully, its database changes are rolled back."
          ],
          [
            "code",
            "from django.db import transaction\nwith transaction.atomic():\n    order = Order.objects.create(**order_fields)\n    Payment.objects.create(order=order, **payment_fields)"
          ],
          [
            "text",
            "Nested atomic blocks generally use savepoints."
          ]
        ]
      ],
      [
        "23. What is select_for_update()?",
        10,
        "It requests row-level locking for selected rows until the transaction completes, on\ndatabases that support it.\nwith transaction.atomic():\n    product = Product.objects.select_for_update().get(id=1)\n\n    if product.stock > 0:\n        product.stock -= 1\n        product.save(update_fields=[\"stock\"])\n\nIt is useful for inventory, wallet balances, and other concurrent updates.",
        [
          [
            "text",
            "It requests row-level locking for selected rows until the transaction completes, on databases that support it."
          ],
          [
            "code",
            "with transaction.atomic():\n    product = Product.objects.select_for_update().get(id=1)\n    if product.stock > 0:\n        product.stock -= 1\n        product.save(update_fields=[\"stock\"])"
          ],
          [
            "text",
            "It is useful for inventory, wallet balances, and other concurrent updates."
          ]
        ]
      ],
      [
        "24. What are F() expressions?",
        10,
        "F() expressions let the database perform operations using current column values.\nfrom django.db.models import F\n\nProduct.objects.filter(id=1).update(\n    stock=F(\"stock\") - 1\n\n)\n\nFor safe inventory deduction:\nupdated = Product.objects.filter(\n    id=1,\n    stock__gte=1\n\n).update(stock=F(\"stock\") - 1)\n\nOnly one concurrent request can decrement the last available unit successfully.",
        [
          [
            "text",
            "F() expressions let the database perform operations using current column values."
          ],
          [
            "code",
            "from django.db.models import F\nProduct.objects.filter(id=1).update(\n    stock=F(\"stock\") - 1\n)"
          ],
          [
            "text",
            "For safe inventory deduction:"
          ],
          [
            "code",
            "updated = Product.objects.filter(\n    id=1,\n    stock__gte=1\n).update(stock=F(\"stock\") - 1)"
          ],
          [
            "text",
            "Only one concurrent request can decrement the last available unit successfully."
          ]
        ]
      ],
      [
        "25. What are Q() objects?",
        10,
        "They allow complex conditions using OR, AND, and NOT.\nfrom django.db.models import Q\n\nOrder.objects.filter(\n    Q(status=\"pending\") | Q(status=\"processing\")\n\n)",
        [
          [
            "text",
            "They allow complex conditions using OR, AND, and NOT."
          ],
          [
            "code",
            "from django.db.models import Q\nOrder.objects.filter(\n    Q(status=\"pending\") | Q(status=\"processing\")\n)"
          ]
        ]
      ],
      [
        "26. What is the difference between get(), filter(), and first()?",
        10,
        "get() expects exactly one record and raises exceptions for zero or multiple\nmatches.\n\nfilter() returns a QuerySet.\n\nfirst() returns the first matching object or None.\n\n\n\n\n\nOrder.objects.get(id=1)\nOrder.objects.filter(status=\"pending\")\nOrder.objects.filter(status=\"pending\").first()",
        [
          [
            "text",
            "get() expects exactly one record and raises exceptions for zero or multiple matches."
          ],
          [
            "text",
            "filter() returns a QuerySet."
          ],
          [
            "text",
            "first() returns the first matching object or None."
          ],
          [
            "code",
            "Order.objects.get(id=1)\nOrder.objects.filter(status=\"pending\")\nOrder.objects.filter(status=\"pending\").first()"
          ]
        ]
      ],
      [
        "27. When are Django QuerySets evaluated?",
        11,
        "QuerySets are lazy.\nqs = Order.objects.filter(status=\"pending\")\n\nThis does not execute SQL immediately.\n\nEvaluation occurs through operations such as iteration, list(), len(), and bool().\n\ncount() and exists() generally execute specialized database queries when the\nQuerySet has not already been evaluated.",
        [
          [
            "text",
            "QuerySets are lazy."
          ],
          [
            "code",
            "qs = Order.objects.filter(status=\"pending\")"
          ],
          [
            "text",
            "This does not execute SQL immediately."
          ],
          [
            "text",
            "Evaluation occurs through operations such as iteration, list(), len(), and bool()."
          ],
          [
            "text",
            "count() and exists() generally execute specialized database queries when the QuerySet has not already been evaluated."
          ]
        ]
      ],
      [
        "28. What are database indexes in Django?",
        11,
        "Indexes accelerate selected database lookups, sorting, and joins.\nclass Order(models.Model):\n    status = models.CharField(max_length=20)\n    created_at = models.DateTimeField()\n\n    class Meta:\n        indexes = [\n            models.Index(\n                fields=[\"status\", \"created_at\"]\n            )\n        ]\n\nIndexes consume storage and add write overhead, so they should reflect real\nquery patterns.",
        [
          [
            "text",
            "Indexes accelerate selected database lookups, sorting, and joins."
          ],
          [
            "code",
            "class Order(models.Model):\n    status = models.CharField(max_length=20)\n    created_at = models.DateTimeField()\n    class Meta:\n        indexes = [\n            models.Index(\n                fields=[\"status\", \"created_at\"]\n            )\n        ]"
          ],
          [
            "text",
            "Indexes consume storage and add write overhead, so they should reflect real query patterns."
          ]
        ]
      ],
      [
        "29. What are Django model managers?",
        11,
        "Managers provide the interface for database queries.\nclass ActiveOrderManager(models.Manager):\n    def get_queryset(self):\n        return super().get_queryset().filter(\n            is_active=True\n        )\n\nCustom managers are useful for reusable query behavior.",
        [
          [
            "text",
            "Managers provide the interface for database queries."
          ],
          [
            "code",
            "class ActiveOrderManager(models.Manager):\n    def get_queryset(self):\n        return super().get_queryset().filter(\n            is_active=True\n        )"
          ],
          [
            "text",
            "Custom managers are useful for reusable query behavior."
          ]
        ]
      ],
      [
        "30. What is the difference between save() and update()?",
        11,
        "save() operates on a model instance and invokes model save logic and signals.\n\nQuerySet.update() executes a direct SQL update and does not call individual\nmodel save() methods or their save signals.\norder.status = \"shipped\"\norder.save(update_fields=[\"status\"])\n\n\n\n\n\nOrder.objects.filter(id=1).update(\n     status=\"shipped\"\n\n)",
        [
          [
            "text",
            "save() operates on a model instance and invokes model save logic and signals."
          ],
          [
            "text",
            "QuerySet.update() executes a direct SQL update and does not call individual model save() methods or their save signals."
          ],
          [
            "code",
            "order.status = \"shipped\"\norder.save(update_fields=[\"status\"])\nOrder.objects.filter(id=1).update(\n    status=\"shipped\"\n)"
          ]
        ]
      ],
      [
        "31. What is bulk_create()?",
        12,
        "It inserts multiple model objects efficiently.\n\nOrder.objects.bulk_create([\n     Order(reference=\"A\"),\n     Order(reference=\"B\")\n\n])\n\nIt does not call each model's save() method or normal save signals.\nBackend-specific behavior and options affect returned IDs and conflict handling.",
        [
          [
            "text",
            "It inserts multiple model objects efficiently."
          ],
          [
            "code",
            "Order.objects.bulk_create([\n    Order(reference=\"A\"),\n    Order(reference=\"B\")\n])"
          ],
          [
            "text",
            "It does not call each model's save() method or normal save signals. Backend-specific behavior and options affect returned IDs and conflict handling."
          ]
        ]
      ],
      [
        "32. What is the difference between CASCADE, PROTECT, and SET_NULL?",
        12,
        "These control Django's behavior when deleting referenced model objects.\n\nCASCADE: Delete dependent objects.\n\nPROTECT: Prevent deletion while protected references exist.\n\nSET_NULL: Set the foreign key to NULL, requiring null=True.\n\nDjango's on_delete behavior is implemented through Django's deletion machinery;\nit should not be assumed to create an equivalent database-level ON DELETE\nclause.",
        [
          [
            "text",
            "These control Django's behavior when deleting referenced model objects."
          ],
          [
            "text",
            "CASCADE: Delete dependent objects."
          ],
          [
            "text",
            "PROTECT: Prevent deletion while protected references exist."
          ],
          [
            "text",
            "SET_NULL: Set the foreign key to NULL, requiring null=True."
          ],
          [
            "text",
            "Django's on_delete behavior is implemented through Django's deletion machinery; it should not be assumed to create an equivalent database-level ON DELETE clause."
          ]
        ]
      ],
      [
        "33. How do you optimize a slow Django ORM query?",
        12,
        "First measure query duration and count.\n\nThen inspect generated SQL and query plans:\nqs = Order.objects.filter(status=\"pending\")\nprint(qs.explain())\n\nLook for missing indexes, unnecessary joins, N+1 queries, excessive rows,\nexpensive sorting, and lock contention.\n\nApply changes and measure again.",
        [
          [
            "text",
            "First measure query duration and count."
          ],
          [
            "text",
            "Then inspect generated SQL and query plans:"
          ],
          [
            "code",
            "qs = Order.objects.filter(status=\"pending\")\nprint(qs.explain())"
          ],
          [
            "text",
            "Look for missing indexes, unnecessary joins, N+1 queries, excessive rows, expensive sorting, and lock contention."
          ],
          [
            "text",
            "Apply changes and measure again."
          ]
        ]
      ],
      [
        "34. What are Django migrations?",
        12,
        "Migrations version changes to model and database schema.\n\npython manage.py makemigrations\n\npython manage.py migrate\n\n\n\n\n\nFor production, prefer backward-compatible schema changes, particularly during\nrolling deployments.",
        [
          [
            "text",
            "Migrations version changes to model and database schema."
          ],
          [
            "code",
            "python manage.py makemigrations\npython manage.py migrate"
          ],
          [
            "text",
            "For production, prefer backward-compatible schema changes, particularly during rolling deployments."
          ]
        ]
      ],
      [
        "35. How do you prevent race conditions in Django?",
        13,
        "Use database constraints, atomic updates, transactions, and row locks as\nappropriate.\n\nA Python threading.Lock is not sufficient across multiple Gunicorn processes or\napplication servers.\n\nFor a unique order reference:\nreference = models.CharField(\n    max_length=100,\n    unique=True\n\n)\n\nThe database constraint remains authoritative even under concurrent requests.",
        [
          [
            "text",
            "Use database constraints, atomic updates, transactions, and row locks as appropriate."
          ],
          [
            "text",
            "A Python threading.Lock is not sufficient across multiple Gunicorn processes or application servers."
          ],
          [
            "text",
            "For a unique order reference:"
          ],
          [
            "code",
            "reference = models.CharField(\n    max_length=100,\n    unique=True\n)"
          ],
          [
            "text",
            "The database constraint remains authoritative even under concurrent requests."
          ]
        ]
      ]
    ]
  },
  {
    "id": "drf",
    "title": "Django REST Framework",
    "page": 14,
    "questions": [
      [
        "36. What is the difference between APIView, GenericAPIView, and ViewSet?",
        14,
        "Class\n\nPurpose\n\nAPIView\n\nFull control over HTTP methods\n\nGenericAPIView\n\nAdds queryset, serializer and object-lookup functionality\n\nViewSet\n\nGroups related actions into one class\n\nModelViewSet\n\nProvides standard CRUD actions\n\nExample:\nfrom rest_framework.viewsets import ModelViewSet\n\nclass OrderViewSet(ModelViewSet):\n    queryset = Order.objects.all()\n    serializer_class = OrderSerializer\n\nA router can automatically generate routes for list, create, retrieve, update, and\ndelete actions.\n\nInterview tip: Use ModelViewSet for conventional CRUD APIs and APIView when\nendpoint behavior is significantly customized.",
        [
          [
            "table",
            [
              [
                "Class",
                "Purpose"
              ],
              [
                "APIView",
                "Full control over HTTP methods"
              ],
              [
                "GenericAPIView",
                "Adds queryset, serializer and object-lookup functionality"
              ],
              [
                "ViewSet",
                "Groups related actions into one class"
              ],
              [
                "ModelViewSet",
                "Provides standard CRUD actions"
              ]
            ]
          ],
          [
            "text",
            "Example:"
          ],
          [
            "code",
            "from rest_framework.viewsets import ModelViewSet\nclass OrderViewSet(ModelViewSet):\n    queryset = Order.objects.all()\n    serializer_class = OrderSerializer"
          ],
          [
            "text",
            "A router can automatically generate routes for list, create, retrieve, update, and delete actions."
          ],
          [
            "text",
            "Interview tip: Use ModelViewSet for conventional CRUD APIs and APIView when endpoint behavior is significantly customized."
          ]
        ]
      ],
      [
        "37. What is a serializer in DRF?",
        14,
        "A serializer converts Python objects into response-friendly data and validates\nincoming request data.\nclass OrderSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = Order\n        fields = [\"id\", \"status\", \"total_price\"]\n        read_only_fields = [\"id\"]\n\nA serializer is not just a JSON converter. It is also a validation and\ndata-transformation layer.",
        [
          [
            "text",
            "A serializer converts Python objects into response-friendly data and validates incoming request data."
          ],
          [
            "code",
            "class OrderSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = Order\n        fields = [\"id\", \"status\", \"total_price\"]\n        read_only_fields = [\"id\"]"
          ],
          [
            "text",
            "A serializer is not just a JSON converter. It is also a validation and data-transformation layer."
          ]
        ]
      ],
      [
        "38. What is the difference between Serializer and ModelSerializer?",
        15,
        "Serializer requires explicit field declarations and usually explicit creation/update\nlogic.\n\nModelSerializer generates fields and default create/update behavior from a\nDjango model.\n\nUse Serializer for custom inputs that do not directly map to a database model.",
        [
          [
            "text",
            "Serializer requires explicit field declarations and usually explicit creation/update logic."
          ],
          [
            "text",
            "ModelSerializer generates fields and default create/update behavior from a Django model."
          ],
          [
            "text",
            "Use Serializer for custom inputs that do not directly map to a database model."
          ]
        ]
      ],
      [
        "39. What is the difference between validate_<field>() and validate()?",
        15,
        "validate_<field>() validates one field.\n\nvalidate() performs object-level validation involving multiple fields.\nclass BookingSerializer(serializers.Serializer):\n    start = serializers.DateTimeField()\n    end = serializers.DateTimeField()\n\n    def validate(self, attrs):\n        if attrs[\"end\"] <= attrs[\"start\"]:\n            raise serializers.ValidationError(\n                \"End must be after start\"\n            )\n        return attrs",
        [
          [
            "text",
            "validate_<field>() validates one field."
          ],
          [
            "text",
            "validate() performs object-level validation involving multiple fields."
          ],
          [
            "code",
            "class BookingSerializer(serializers.Serializer):\n    start = serializers.DateTimeField()\n    end = serializers.DateTimeField()\n    def validate(self, attrs):\n        if attrs[\"end\"] <= attrs[\"start\"]:\n            raise serializers.ValidationError(\n                \"End must be after start\"\n            )\n        return attrs"
          ]
        ]
      ],
      [
        "40. Authentication vs permission vs throttling?",
        15,
        "Authentication identifies the requester.\n\nPermissions decide whether the requester may perform an operation.\n\nThrottling controls request frequency.\n\nDRF handles these using authentication classes, permission classes, and throttle\nclasses.\n\nImportant: DRF throttling is useful for application-level usage policies, but its\nbuilt-in cache-based implementation is not a strict atomic security boundary under\nconcurrency.",
        [
          [
            "text",
            "Authentication identifies the requester."
          ],
          [
            "text",
            "Permissions decide whether the requester may perform an operation."
          ],
          [
            "text",
            "Throttling controls request frequency."
          ],
          [
            "text",
            "DRF handles these using authentication classes, permission classes, and throttle classes."
          ],
          [
            "text",
            "Important: DRF throttling is useful for application-level usage policies, but its built-in cache-based implementation is not a strict atomic security boundary under concurrency."
          ]
        ]
      ],
      [
        "41. How does JWT authentication work?",
        15,
        "After authenticating, a server issues a signed token containing claims such as\nsubject and expiration.\n\nThe client sends:\n\nAuthorization: Bearer <jwt_token>\n\nThe server verifies the signature, expiration, issuer, audience, and other required\nclaims.\n\nJWTs are not encrypted by default. Their payloads should not contain secrets.\n\n\n\n\nShort-lived access tokens and carefully managed refresh tokens are common.",
        [
          [
            "text",
            "After authenticating, a server issues a signed token containing claims such as subject and expiration."
          ],
          [
            "text",
            "The client sends:"
          ],
          [
            "code",
            "Authorization: Bearer <jwt_token>"
          ],
          [
            "text",
            "The server verifies the signature, expiration, issuer, audience, and other required claims."
          ],
          [
            "text",
            "JWTs are not encrypted by default. Their payloads should not contain secrets."
          ],
          [
            "text",
            "Short-lived access tokens and carefully managed refresh tokens are common."
          ]
        ]
      ],
      [
        "42. How do you implement custom permissions in DRF?",
        16,
        "from rest_framework.permissions import BasePermission\n\nclass IsOrderOwner(BasePermission):\n    def has_object_permission(self, request, view, obj):\n        return obj.user_id == request.user.id\n\nRemember that object-level permission checks are not automatically applied to\nevery object in list endpoints. Filter querysets appropriately.",
        [
          [
            "code",
            "from rest_framework.permissions import BasePermission\nclass IsOrderOwner(BasePermission):\n    def has_object_permission(self, request, view, obj):\n        return obj.user_id == request.user.id"
          ],
          [
            "text",
            "Remember that object-level permission checks are not automatically applied to every object in list endpoints. Filter querysets appropriately."
          ]
        ]
      ],
      [
        "43. How do you paginate large API responses?",
        16,
        "Use pagination rather than returning thousands of records at once.\nfrom rest_framework.pagination import PageNumberPagination\n\nclass OrderPagination(PageNumberPagination):\n    page_size = 50\n    max_page_size = 200\n\nOffset pagination is straightforward but can become expensive at large offsets.\n\nCursor pagination is useful for large, frequently changing datasets when an\nappropriate stable ordering exists.",
        [
          [
            "text",
            "Use pagination rather than returning thousands of records at once."
          ],
          [
            "code",
            "from rest_framework.pagination import PageNumberPagination\nclass OrderPagination(PageNumberPagination):\n    page_size = 50\n    max_page_size = 200"
          ],
          [
            "text",
            "Offset pagination is straightforward but can become expensive at large offsets."
          ],
          [
            "text",
            "Cursor pagination is useful for large, frequently changing datasets when an appropriate stable ordering exists."
          ]
        ]
      ],
      [
        "44. How do you prevent N+1 queries during serialization?",
        16,
        "Optimize the view's queryset before serialization.\nclass OrderViewSet(ModelViewSet):\n    serializer_class = OrderSerializer\n\n    def get_queryset(self):\n        return Order.objects.select_related(\n            \"customer\"\n        ).prefetch_related(\n            \"items\"\n        )\n\nNested serializers can trigger additional queries, so inspect the complete\nserialization process.",
        [
          [
            "text",
            "Optimize the view's queryset before serialization."
          ],
          [
            "code",
            "class OrderViewSet(ModelViewSet):\n    serializer_class = OrderSerializer\n    def get_queryset(self):\n        return Order.objects.select_related(\n            \"customer\"\n        ).prefetch_related(\n            \"items\"\n        )"
          ],
          [
            "text",
            "Nested serializers can trigger additional queries, so inspect the complete serialization process."
          ]
        ]
      ],
      [
        "45. How do you implement filtering, searching, and ordering?",
        16,
        "DRF provides filter backends.\n\n\n\n\n\nfrom rest_framework import filters\n\nclass OrderViewSet(ModelViewSet):\n    queryset = Order.objects.all()\n    serializer_class = OrderSerializer\n\n    filter_backends = [\n        filters.SearchFilter,\n        filters.OrderingFilter,\n    ]\n\n    search_fields = [\"reference\"]\n    ordering_fields = [\"created_at\", \"total_price\"]\n\nWhitelist ordering and filtering fields to prevent expensive or unintended queries.",
        [
          [
            "text",
            "DRF provides filter backends."
          ],
          [
            "code",
            "from rest_framework import filters\nclass OrderViewSet(ModelViewSet):\n    queryset = Order.objects.all()\n    serializer_class = OrderSerializer\n    filter_backends = [\n        filters.SearchFilter,\n        filters.OrderingFilter,\n    ]\n    search_fields = [\"reference\"]\n    ordering_fields = [\"created_at\", \"total_price\"]"
          ],
          [
            "text",
            "Whitelist ordering and filtering fields to prevent expensive or unintended queries."
          ]
        ]
      ],
      [
        "46. What is the difference between PUT and PATCH?",
        17,
        "PUT generally replaces the resource representation.\n\nPATCH applies partial modifications.\n\nIn DRF, partial updates typically use:\nserializer = OrderSerializer(\n    instance=order,\n    data=request.data,\n    partial=True\n\n)\n\nA PATCH request is not automatically idempotent; idempotency depends on the\npatch operation.",
        [
          [
            "text",
            "PUT generally replaces the resource representation."
          ],
          [
            "text",
            "PATCH applies partial modifications."
          ],
          [
            "text",
            "In DRF, partial updates typically use:"
          ],
          [
            "code",
            "serializer = OrderSerializer(\n    instance=order,\n    data=request.data,\n    partial=True\n)"
          ],
          [
            "text",
            "A PATCH request is not automatically idempotent; idempotency depends on the patch operation."
          ]
        ]
      ],
      [
        "47. How would you implement API versioning?",
        17,
        "Possible approaches include:\n\n/api/v1/orders/\n\n/api/v2/orders/\n\nOther approaches use headers or media types.\n\nVersion when introducing incompatible contract changes. Prefer additive,\nbackward-compatible changes when possible.",
        [
          [
            "text",
            "Possible approaches include:"
          ],
          [
            "code",
            "/api/v1/orders/\n/api/v2/orders/"
          ],
          [
            "text",
            "Other approaches use headers or media types."
          ],
          [
            "text",
            "Version when introducing incompatible contract changes. Prefer additive, backward-compatible changes when possible."
          ]
        ]
      ],
      [
        "48. How do you handle exceptions globally in DRF?",
        17,
        "Use a custom exception handler.\n\n\n\n\n\nfrom rest_framework.views import exception_handler\n\ndef custom_exception_handler(exc, context):\n    response = exception_handler(exc, context)\n\n    if response is not None:\n        response.data = {\n            \"error\": response.data\n        }\n\n    return response\n\nConfigure it using REST_FRAMEWORK[\"EXCEPTION_HANDLER\"].\n\nLog unexpected errors without exposing internal stack traces to clients.",
        [
          [
            "text",
            "Use a custom exception handler."
          ],
          [
            "code",
            "from rest_framework.views import exception_handler\ndef custom_exception_handler(exc, context):\n    response = exception_handler(exc, context)\n    if response is not None:\n        response.data = {\n            \"error\": response.data\n        }\n    return response"
          ],
          [
            "text",
            "Configure it using REST_FRAMEWORK[\"EXCEPTION_HANDLER\"]."
          ],
          [
            "text",
            "Log unexpected errors without exposing internal stack traces to clients."
          ]
        ]
      ],
      [
        "49. How do you secure a DRF API?",
        18,
        "Use authentication, object-level authorization, HTTPS, input validation, rate\nlimiting, and appropriate CORS/CSRF protections.\n\nAlso enforce tenant isolation at the queryset level.\n\nFor example:\ndef get_queryset(self):\n    return Order.objects.filter(\n        organization=self.request.user.organization\n    )\n\nDo not rely on the frontend to hide unauthorized resources.",
        [
          [
            "text",
            "Use authentication, object-level authorization, HTTPS, input validation, rate limiting, and appropriate CORS/CSRF protections."
          ],
          [
            "text",
            "Also enforce tenant isolation at the queryset level."
          ],
          [
            "text",
            "For example:"
          ],
          [
            "code",
            "def get_queryset(self):\n    return Order.objects.filter(\n        organization=self.request.user.organization\n    )"
          ],
          [
            "text",
            "Do not rely on the frontend to hide unauthorized resources."
          ]
        ]
      ],
      [
        "50. How would you test a DRF endpoint?",
        18,
        "from rest_framework.test import APITestCase\n\nclass OrderTests(APITestCase):\n    def test_unauthenticated_access(self):\n        response = self.client.get(\"/api/orders/\")\n\n        self.assertIn(\n            response.status_code,\n            [401, 403]\n        )\n\nTest successful requests, validation errors, permissions, pagination, concurrency,\nand failures.\n\nThe exact unauthenticated response can depend on authentication configuration.",
        [
          [
            "code",
            "from rest_framework.test import APITestCase\nclass OrderTests(APITestCase):\n    def test_unauthenticated_access(self):\n        response = self.client.get(\"/api/orders/\")\n        self.assertIn(\n            response.status_code,\n            [401, 403]\n        )"
          ],
          [
            "text",
            "Test successful requests, validation errors, permissions, pagination, concurrency, and failures."
          ],
          [
            "text",
            "The exact unauthenticated response can depend on authentication configuration."
          ]
        ]
      ]
    ]
  },
  {
    "id": "postgresql",
    "title": "PostgreSQL and databases",
    "page": 19,
    "questions": [
      [
        "51. What is ACID?",
        19,
        "ACID describes transaction guarantees:\n\nAtomicity: All-or-nothing transaction behavior.\n\nConsistency: Transactions preserve defined database constraints.\n\nIsolation: Concurrent transactions are controlled.\n\nDurability: Committed changes survive failures according to database guarantees.",
        [
          [
            "text",
            "ACID describes transaction guarantees:"
          ],
          [
            "text",
            "Atomicity: All-or-nothing transaction behavior."
          ],
          [
            "text",
            "Consistency: Transactions preserve defined database constraints."
          ],
          [
            "text",
            "Isolation: Concurrent transactions are controlled."
          ],
          [
            "text",
            "Durability: Committed changes survive failures according to database guarantees."
          ]
        ]
      ],
      [
        "52. What are transaction isolation levels?",
        19,
        "Isolation level\n\nKey behavior\n\nRead Uncommitted\n\nMay permit dirty reads in some databases\n\nRead Committed\n\nPrevents dirty reads\n\nRepeatable Read\n\nProvides stronger consistency across repeated reads\n\nSerializable\n\nTransactions behave as if executed serially\n\nPostgreSQL treats Read Uncommitted as Read Committed.\n\nPostgreSQL's Repeatable Read also prevents phantom reads through snapshot\nisolation, though serialization anomalies can still occur.",
        [
          [
            "table",
            [
              [
                "Isolation level",
                "Key behavior"
              ],
              [
                "Read Uncommitted",
                "May permit dirty reads in some databases"
              ],
              [
                "Read Committed",
                "Prevents dirty reads"
              ],
              [
                "Repeatable Read",
                "Provides stronger consistency across repeated reads"
              ],
              [
                "Serializable",
                "Transactions behave as if executed serially"
              ]
            ]
          ],
          [
            "text",
            "PostgreSQL treats Read Uncommitted as Read Committed."
          ],
          [
            "text",
            "PostgreSQL's Repeatable Read also prevents phantom reads through snapshot isolation, though serialization anomalies can still occur."
          ]
        ]
      ],
      [
        "53. What is a deadlock?",
        19,
        "A deadlock occurs when transactions wait on resources held by one another.\n\nExample:\n\nTransaction A locks row 1 and waits for row 2.\n\nTransaction B locks row 2 and waits for row 1.\n\nPostgreSQL detects deadlocks and aborts one transaction.\n\nPrevent them by acquiring locks in a consistent order, keeping transactions short,\nand retrying aborted transactions when safe.",
        [
          [
            "text",
            "A deadlock occurs when transactions wait on resources held by one another."
          ],
          [
            "text",
            "Example:"
          ],
          [
            "text",
            "Transaction A locks row 1 and waits for row 2."
          ],
          [
            "text",
            "Transaction B locks row 2 and waits for row 1."
          ],
          [
            "text",
            "PostgreSQL detects deadlocks and aborts one transaction."
          ],
          [
            "text",
            "Prevent them by acquiring locks in a consistent order, keeping transactions short, and retrying aborted transactions when safe."
          ]
        ]
      ],
      [
        "54. What is MVCC?",
        20,
        "Multi-Version Concurrency Control allows transactions to work with different\nversions of rows.\n\nPostgreSQL uses MVCC to support concurrent reads and writes without requiring\nordinary reads to block ordinary writes.\n\nOld row versions are eventually cleaned up by vacuuming.",
        [
          [
            "text",
            "Multi-Version Concurrency Control allows transactions to work with different versions of rows."
          ],
          [
            "text",
            "PostgreSQL uses MVCC to support concurrent reads and writes without requiring ordinary reads to block ordinary writes."
          ],
          [
            "text",
            "Old row versions are eventually cleaned up by vacuuming."
          ]
        ]
      ],
      [
        "55. What is the difference between clustered and non-clustered indexes?",
        20,
        "A clustered index generally determines the physical organization of table data,\ndepending on the database.\n\nA non-clustered index stores a separate lookup structure.\n\nPostgreSQL supports a CLUSTER command to physically reorder a table using an\nindex, but it does not continuously maintain that order automatically.",
        [
          [
            "text",
            "A clustered index generally determines the physical organization of table data, depending on the database."
          ],
          [
            "text",
            "A non-clustered index stores a separate lookup structure."
          ],
          [
            "text",
            "PostgreSQL supports a CLUSTER command to physically reorder a table using an index, but it does not continuously maintain that order automatically."
          ]
        ]
      ],
      [
        "56. What is a composite index?",
        20,
        "A composite index covers multiple columns.\nCREATE INDEX idx_orders_status_date\n\nON orders(status, created_at);\n\nIt can help queries filtering by status and sorting or filtering by created_at.\n\nColumn order matters. Choose it based on actual query predicates and execution\nplans.",
        [
          [
            "text",
            "A composite index covers multiple columns."
          ],
          [
            "code",
            "CREATE INDEX idx_orders_status_date\nON orders(status, created_at);"
          ],
          [
            "text",
            "It can help queries filtering by status and sorting or filtering by created_at."
          ],
          [
            "text",
            "Column order matters. Choose it based on actual query predicates and execution plans."
          ]
        ]
      ],
      [
        "57. What is a covering index?",
        20,
        "An index contains all columns required by a query, potentially allowing an\nindex-only scan.\nCREATE INDEX idx_orders_cover\n\nON orders(status)\n\nINCLUDE (total_price);\n\nPostgreSQL may still need heap visibility checks, depending on its visibility map.",
        [
          [
            "text",
            "An index contains all columns required by a query, potentially allowing an index-only scan."
          ],
          [
            "code",
            "CREATE INDEX idx_orders_cover\nON orders(status)\nINCLUDE (total_price);"
          ],
          [
            "text",
            "PostgreSQL may still need heap visibility checks, depending on its visibility map."
          ]
        ]
      ],
      [
        "58. What is database normalization?",
        20,
        "Normalization organizes relational data to reduce redundancy and update\nanomalies.\n\nFor example, instead of storing customer details in every order, create a customer\ntable and reference it using a foreign key.\n\n\n\n\n\nDenormalization intentionally duplicates or precomputes data when read\nperformance justifies the consistency and storage trade-offs.",
        [
          [
            "text",
            "Normalization organizes relational data to reduce redundancy and update anomalies."
          ],
          [
            "text",
            "For example, instead of storing customer details in every order, create a customer table and reference it using a foreign key."
          ],
          [
            "text",
            "Denormalization intentionally duplicates or precomputes data when read performance justifies the consistency and storage trade-offs."
          ]
        ]
      ],
      [
        "59. What is the difference between INNER JOIN and LEFT JOIN?",
        21,
        "INNER JOIN returns rows with matching records on both sides.\n\nLEFT JOIN returns all rows from the left table, including those without matching\nrecords on the right.\nSELECT o.id, c.name\nFROM orders o\n\nLEFT JOIN customers c\n\nON o.customer_id = c.id;\n\nOrders without a matching customer have NULL values for customer columns.",
        [
          [
            "text",
            "INNER JOIN returns rows with matching records on both sides."
          ],
          [
            "text",
            "LEFT JOIN returns all rows from the left table, including those without matching records on the right."
          ],
          [
            "code",
            "SELECT o.id, c.name\nFROM orders o\nLEFT JOIN customers c\nON o.customer_id = c.id;"
          ],
          [
            "text",
            "Orders without a matching customer have NULL values for customer columns."
          ]
        ]
      ],
      [
        "60. What is a database connection pool?",
        21,
        "A connection pool reuses database connections instead of creating a new\nconnection for every operation.\n\nBenefits include lower connection setup overhead and controlled connection\ncounts.\n\nHowever, a pool that is too small can cause waiting, while one that is too large can\noverwhelm PostgreSQL.\n\nPgBouncer is commonly used for PostgreSQL connection pooling.",
        [
          [
            "text",
            "A connection pool reuses database connections instead of creating a new connection for every operation."
          ],
          [
            "text",
            "Benefits include lower connection setup overhead and controlled connection counts."
          ],
          [
            "text",
            "However, a pool that is too small can cause waiting, while one that is too large can overwhelm PostgreSQL."
          ],
          [
            "text",
            "PgBouncer is commonly used for PostgreSQL connection pooling."
          ]
        ]
      ],
      [
        "61. What is partitioning?",
        21,
        "Partitioning divides a large logical table into smaller physical partitions.\n\nFor example, orders can be partitioned by month.\nCREATE TABLE orders (\n    id BIGINT,\n    created_at DATE NOT NULL\n\n) PARTITION BY RANGE (created_at);\n\nPartitioning helps when queries can prune irrelevant partitions and can simplify\ndata retention.\n\nIt does not automatically improve every query.",
        [
          [
            "text",
            "Partitioning divides a large logical table into smaller physical partitions."
          ],
          [
            "text",
            "For example, orders can be partitioned by month."
          ],
          [
            "code",
            "CREATE TABLE orders (\n    id BIGINT,\n    created_at DATE NOT NULL\n) PARTITION BY RANGE (created_at);"
          ],
          [
            "text",
            "Partitioning helps when queries can prune irrelevant partitions and can simplify data retention."
          ],
          [
            "text",
            "It does not automatically improve every query."
          ]
        ]
      ],
      [
        "62. What is replication?",
        21,
        "Replication maintains copies of database data across servers.\n\nA primary commonly accepts writes while replicas serve read traffic or provide\nfailover capacity.\n\n\n\n\n\nAsynchronous replication can introduce replica lag.\n\nIf a user writes data and immediately reads from a lagging replica, the new data\nmay not yet be visible.",
        [
          [
            "text",
            "Replication maintains copies of database data across servers."
          ],
          [
            "text",
            "A primary commonly accepts writes while replicas serve read traffic or provide failover capacity."
          ],
          [
            "text",
            "Asynchronous replication can introduce replica lag."
          ],
          [
            "text",
            "If a user writes data and immediately reads from a lagging replica, the new data may not yet be visible."
          ]
        ]
      ],
      [
        "63. What is the difference between optimistic and pessimistic locking?",
        22,
        "Optimistic locking assumes conflicts are relatively rare and checks whether data\nchanged before committing.\nUPDATE products\nSET stock = stock - 1,\n    version = version + 1\nWHERE id = 10\n  AND version = 5\n  AND stock > 0;\n\nCheck the affected row count to detect conflicts.\n\nPessimistic locking acquires a lock before performing the operation.\nSELECT *\nFROM products\nWHERE id = 10\n\nFOR UPDATE;",
        [
          [
            "text",
            "Optimistic locking assumes conflicts are relatively rare and checks whether data changed before committing."
          ],
          [
            "code",
            "UPDATE products\nSET stock = stock - 1,\n    version = version + 1\nWHERE id = 10\n  AND version = 5\n  AND stock > 0;"
          ],
          [
            "text",
            "Check the affected row count to detect conflicts."
          ],
          [
            "text",
            "Pessimistic locking acquires a lock before performing the operation."
          ],
          [
            "code",
            "SELECT *\nFROM products\nWHERE id = 10\nFOR UPDATE;"
          ]
        ]
      ],
      [
        "64. How do you debug a slow SQL query?",
        22,
        "Use EXPLAIN (ANALYZE, BUFFERS) on a safe environment or carefully in\nproduction, because it actually executes the statement.\n\nInvestigate:\n\nSequential scans on large tables.\n\nIncorrect row-count estimates.\n\nExpensive sorts and joins.\n\nMissing or ineffective indexes.\n\nLock waits.\n\nDisk I/O.\n\nLarge result sets.\n\nAlso inspect pg_stat_statements and relevant PostgreSQL monitoring views.",
        [
          [
            "text",
            "Use EXPLAIN (ANALYZE, BUFFERS) on a safe environment or carefully in production, because it actually executes the statement."
          ],
          [
            "text",
            "Investigate:"
          ],
          [
            "text",
            "Sequential scans on large tables."
          ],
          [
            "text",
            "Incorrect row-count estimates."
          ],
          [
            "text",
            "Expensive sorts and joins."
          ],
          [
            "text",
            "Missing or ineffective indexes."
          ],
          [
            "text",
            "Lock waits."
          ],
          [
            "text",
            "Disk I/O."
          ],
          [
            "text",
            "Large result sets."
          ],
          [
            "text",
            "Also inspect pg_stat_statements and relevant PostgreSQL monitoring views."
          ]
        ]
      ],
      [
        "65. How do you implement safe pagination for millions of rows?",
        22,
        "Avoid large-offset pagination when performance becomes problematic.\n\nUse keyset pagination:\n\n\n\n\n\nSELECT id, created_at\nFROM orders\nWHERE (created_at, id) < (\n    '2026-11-19 12:00:00',\n    5000\n\n)\nORDER BY created_at DESC, id DESC\nLIMIT 50;\n\nUse an index matching the ordering and predicates.\n\nThe cursor should include enough fields to establish deterministic ordering.",
        [
          [
            "text",
            "Avoid large-offset pagination when performance becomes problematic."
          ],
          [
            "text",
            "Use keyset pagination:"
          ],
          [
            "code",
            "SELECT id, created_at\nFROM orders\nWHERE (created_at, id) < (\n    '2026-11-19 12:00:00',\n    5000\n)\nORDER BY created_at DESC, id DESC\nLIMIT 50;"
          ],
          [
            "text",
            "Use an index matching the ordering and predicates."
          ],
          [
            "text",
            "The cursor should include enough fields to establish deterministic ordering."
          ]
        ]
      ]
    ]
  },
  {
    "id": "redis-celery",
    "title": "Redis, Celery and concurrency",
    "page": 24,
    "questions": [
      [
        "66. What is Redis?",
        24,
        "Redis is an in-memory data store commonly used for caching, counters, queues,\nrate limiting, and coordination.\n\nIt supports strings, hashes, sets, sorted sets, streams, and other structures.\n\nRedis is fast because many operations primarily work with memory-resident data.",
        [
          [
            "text",
            "Redis is an in-memory data store commonly used for caching, counters, queues, rate limiting, and coordination."
          ],
          [
            "text",
            "It supports strings, hashes, sets, sorted sets, streams, and other structures."
          ],
          [
            "text",
            "Redis is fast because many operations primarily work with memory-resident data."
          ]
        ]
      ],
      [
        "67. What caching strategies do you know?",
        24,
        "Cache-aside: Application reads the cache and loads from the database on a miss.\n\nWrite-through: Writes update the cache as part of the write path.\n\nWrite-behind: Writes are buffered and persisted asynchronously.\n\nRead-through: The cache layer itself loads missing values.\n\nEach has different consistency, complexity, and failure characteristics.",
        [
          [
            "text",
            "Cache-aside: Application reads the cache and loads from the database on a miss."
          ],
          [
            "text",
            "Write-through: Writes update the cache as part of the write path."
          ],
          [
            "text",
            "Write-behind: Writes are buffered and persisted asynchronously."
          ],
          [
            "text",
            "Read-through: The cache layer itself loads missing values."
          ],
          [
            "text",
            "Each has different consistency, complexity, and failure characteristics."
          ]
        ]
      ],
      [
        "68. What is cache stampede?",
        24,
        "A cache stampede occurs when a popular cached item expires and many requests\nsimultaneously query the database to rebuild it.\n\nSolutions include:\n\nTTL jitter.\n\nRequest coalescing.\n\nSingle-flight locks.\n\nProactive cache refresh.\n\nStale-while-revalidate.",
        [
          [
            "text",
            "A cache stampede occurs when a popular cached item expires and many requests simultaneously query the database to rebuild it."
          ],
          [
            "text",
            "Solutions include:"
          ],
          [
            "text",
            "TTL jitter."
          ],
          [
            "text",
            "Request coalescing."
          ],
          [
            "text",
            "Single-flight locks."
          ],
          [
            "text",
            "Proactive cache refresh."
          ],
          [
            "text",
            "Stale-while-revalidate."
          ]
        ]
      ],
      [
        "69. What is Redis SET NX EX?",
        24,
        "redis_client.set(\n    \"job:123\",\n    \"processing\",\n    nx=True,\n    ex=60\n\n)\n\nNX sets a key only if it does not already exist.\n\n\n\n\n\nEX applies an expiration.\n\nThis is useful for temporary reservations, deduplication, and coordination.\n\nFor distributed locks, use unique ownership tokens and atomic\ncompare-and-delete release. Expiration alone cannot prevent a paused worker\nfrom continuing after its lock has expired.",
        [
          [
            "code",
            "redis_client.set(\n    \"job:123\",\n    \"processing\",\n    nx=True,\n    ex=60\n)"
          ],
          [
            "text",
            "NX sets a key only if it does not already exist."
          ],
          [
            "text",
            "EX applies an expiration."
          ],
          [
            "text",
            "This is useful for temporary reservations, deduplication, and coordination."
          ],
          [
            "text",
            "For distributed locks, use unique ownership tokens and atomic compare-and-delete release. Expiration alone cannot prevent a paused worker from continuing after its lock has expired."
          ]
        ]
      ],
      [
        "70. What is Celery?",
        25,
        "Celery is a distributed task queue used to execute work outside the\nrequest-response lifecycle.\n\nTypical architecture:\n\nDjango API → Broker → Celery Worker → Database\n\nRedis or RabbitMQ can act as the broker.\n\nUse Celery for email delivery, document generation, marketplace synchronization,\nand other background operations.",
        [
          [
            "text",
            "Celery is a distributed task queue used to execute work outside the request-response lifecycle."
          ],
          [
            "text",
            "Typical architecture:"
          ],
          [
            "text",
            "Django API → Broker → Celery Worker → Database"
          ],
          [
            "text",
            "Redis or RabbitMQ can act as the broker."
          ],
          [
            "text",
            "Use Celery for email delivery, document generation, marketplace synchronization, and other background operations."
          ]
        ]
      ],
      [
        "71. What is the difference between Celery worker and Celery Beat?",
        25,
        "A Celery worker executes queued tasks.\n\nCelery Beat schedules periodic tasks.\nCELERY_BEAT_SCHEDULE = {\n    \"sync-orders\": {\n        \"task\": \"orders.tasks.sync_orders\",\n        \"schedule\": 300.0,\n    }\n\n}\n\nBeat schedules execution; it does not perform the work itself.",
        [
          [
            "text",
            "A Celery worker executes queued tasks."
          ],
          [
            "text",
            "Celery Beat schedules periodic tasks."
          ],
          [
            "code",
            "CELERY_BEAT_SCHEDULE = {\n    \"sync-orders\": {\n        \"task\": \"orders.tasks.sync_orders\",\n        \"schedule\": 300.0,\n    }\n}"
          ],
          [
            "text",
            "Beat schedules execution; it does not perform the work itself."
          ]
        ]
      ],
      [
        "72. What happens if a Celery worker crashes?",
        25,
        "Behavior depends on task acknowledgment configuration and the broker.\n\nWith early acknowledgment, a task may be lost after the worker acknowledges it\nbut before completion.\n\nWith late acknowledgment, some worker-loss scenarios can result in redelivery,\ndepending on settings such as task_reject_on_worker_lost.\n\nDesign critical tasks to tolerate duplicate execution.",
        [
          [
            "text",
            "Behavior depends on task acknowledgment configuration and the broker."
          ],
          [
            "text",
            "With early acknowledgment, a task may be lost after the worker acknowledges it but before completion."
          ],
          [
            "text",
            "With late acknowledgment, some worker-loss scenarios can result in redelivery, depending on settings such as task_reject_on_worker_lost."
          ],
          [
            "text",
            "Design critical tasks to tolerate duplicate execution."
          ]
        ]
      ],
      [
        "73. How do you retry failed Celery tasks?",
        25,
        "@shared_task(\n    bind=True,\n    autoretry_for=(TimeoutError,),\n    retry_backoff=True,\n    retry_jitter=True,\n    retry_kwargs={\"max_retries\": 5}\n\n)\ndef call_external_service(self):\n    ...\n\nUse exponential backoff and jitter to avoid overwhelming a recovering service.\n\nDo not retry permanent errors such as invalid credentials indefinitely.",
        [
          [
            "code",
            "@shared_task(\n    bind=True,\n    autoretry_for=(TimeoutError,),\n    retry_backoff=True,\n    retry_jitter=True,\n    retry_kwargs={\"max_retries\": 5}\n)\ndef call_external_service(self):\n    ..."
          ],
          [
            "text",
            "Use exponential backoff and jitter to avoid overwhelming a recovering service."
          ],
          [
            "text",
            "Do not retry permanent errors such as invalid credentials indefinitely."
          ]
        ]
      ],
      [
        "74. What is idempotency in background jobs?",
        26,
        "An idempotent task can be executed multiple times without duplicating its\nintended business effect.\n\nFor example, a task processing an order should use a stable order ID and a\ndurable uniqueness constraint.\n\nOrder.objects.get_or_create(\n    marketplace_order_id=external_id,\n    defaults={\"status\": \"new\"}\n\n)\n\nThe uniqueness constraint must exist in the database. get_or_create() alone does\nnot guarantee safe deduplication without it.",
        [
          [
            "text",
            "An idempotent task can be executed multiple times without duplicating its intended business effect."
          ],
          [
            "text",
            "For example, a task processing an order should use a stable order ID and a durable uniqueness constraint."
          ],
          [
            "code",
            "Order.objects.get_or_create(\n    marketplace_order_id=external_id,\n    defaults={\"status\": \"new\"}\n)"
          ],
          [
            "text",
            "The uniqueness constraint must exist in the database. get_or_create() alone does not guarantee safe deduplication without it."
          ]
        ]
      ],
      [
        "75. How do you prevent two Celery workers from processing the same order?",
        26,
        "Use a shared coordination mechanism.\n\nFor database-controlled work, an atomic conditional update is effective:\nupdated = Order.objects.filter(\n    id=order_id,\n    status=\"pending\"\n\n).update(status=\"processing\")\n\nif updated == 0:\n    return\n\nprocess_order(order_id)\n\nThis prevents two workers from successfully claiming the same pending order.\n\nHowever, also implement recovery for jobs that become stuck in processing after\nworker crashes.",
        [
          [
            "text",
            "Use a shared coordination mechanism."
          ],
          [
            "text",
            "For database-controlled work, an atomic conditional update is effective:"
          ],
          [
            "code",
            "updated = Order.objects.filter(\n    id=order_id,\n    status=\"pending\"\n).update(status=\"processing\")\nif updated == 0:\n    return\nprocess_order(order_id)"
          ],
          [
            "text",
            "This prevents two workers from successfully claiming the same pending order."
          ],
          [
            "text",
            "However, also implement recovery for jobs that become stuck in processing after worker crashes."
          ]
        ]
      ],
      [
        "76. What is the difference between concurrency and parallelism?",
        27,
        "Concurrency means multiple tasks make progress over overlapping time periods.\n\nParallelism means multiple tasks execute at the same instant.\n\nAsyncio provides concurrency through cooperative scheduling. Multiple processes\ncan provide CPU parallelism.",
        [
          [
            "text",
            "Concurrency means multiple tasks make progress over overlapping time periods."
          ],
          [
            "text",
            "Parallelism means multiple tasks execute at the same instant."
          ],
          [
            "text",
            "Asyncio provides concurrency through cooperative scheduling. Multiple processes can provide CPU parallelism."
          ]
        ]
      ],
      [
        "77. What is a distributed lock?",
        27,
        "A distributed lock coordinates access to a shared resource across multiple\nprocesses or machines.\n\nIt is useful when only one worker should perform a specific operation at a time.\n\nFor critical systems, consider lock expiration, ownership, fencing tokens, and what\nhappens when a worker loses its lock while still running.",
        [
          [
            "text",
            "A distributed lock coordinates access to a shared resource across multiple processes or machines."
          ],
          [
            "text",
            "It is useful when only one worker should perform a specific operation at a time."
          ],
          [
            "text",
            "For critical systems, consider lock expiration, ownership, fencing tokens, and what happens when a worker loses its lock while still running."
          ]
        ]
      ],
      [
        "78. What is a dead-letter queue?",
        27,
        "A dead-letter queue stores messages that cannot be processed successfully under\nthe configured retry policy.\n\nIt allows operators to inspect failures, fix underlying issues, and safely replay\nmessages.\n\nUseful metadata includes error reason, attempt count, original payload reference,\nand timestamps.",
        [
          [
            "text",
            "A dead-letter queue stores messages that cannot be processed successfully under the configured retry policy."
          ],
          [
            "text",
            "It allows operators to inspect failures, fix underlying issues, and safely replay messages."
          ],
          [
            "text",
            "Useful metadata includes error reason, attempt count, original payload reference, and timestamps."
          ]
        ]
      ],
      [
        "79. How would you process one million records efficiently?",
        27,
        "Avoid loading all records into memory.\n\nFor Django:\n\nfor order in Order.objects.iterator(chunk_size=2000):\n    process_order(order)\n\nFor larger workflows, partition work into bounded batches and distribute them\nacross workers.\n\nUse bulk database operations where possible and monitor throughput, memory,\nretries, and downstream capacity.",
        [
          [
            "text",
            "Avoid loading all records into memory."
          ],
          [
            "text",
            "For Django:"
          ],
          [
            "code",
            "for order in Order.objects.iterator(chunk_size=2000):\n    process_order(order)"
          ],
          [
            "text",
            "For larger workflows, partition work into bounded batches and distribute them across workers."
          ],
          [
            "text",
            "Use bulk database operations where possible and monitor throughput, memory, retries, and downstream capacity."
          ]
        ]
      ],
      [
        "80. What is backpressure?",
        27,
        "Backpressure prevents producers from overwhelming consumers.\n\nFor example, if an API receives 10,000 jobs per second but workers can process\nonly 2,000, the queue will grow indefinitely.\n\nSolutions include bounded queues, rate limits, admission control, autoscaling, and\nrejecting or deferring excess work.",
        [
          [
            "text",
            "Backpressure prevents producers from overwhelming consumers."
          ],
          [
            "text",
            "For example, if an API receives 10,000 jobs per second but workers can process only 2,000, the queue will grow indefinitely."
          ],
          [
            "text",
            "Solutions include bounded queues, rate limits, admission control, autoscaling, and rejecting or deferring excess work."
          ]
        ]
      ]
    ]
  },
  {
    "id": "apis",
    "title": "APIs, security and networking",
    "page": 28,
    "questions": [
      [
        "81. What is REST?",
        28,
        "REST is an architectural style based on principles such as stateless\ncommunication, resource-oriented interfaces, cacheability, and separation\nbetween clients and servers.\n\nA RESTful API commonly uses HTTP methods and resource URLs.\n\nGET /api/orders/123/\n\nPATCH /api/orders/123/\n\nDELETE /api/orders/123/",
        [
          [
            "text",
            "REST is an architectural style based on principles such as stateless communication, resource-oriented interfaces, cacheability, and separation between clients and servers."
          ],
          [
            "text",
            "A RESTful API commonly uses HTTP methods and resource URLs."
          ],
          [
            "code",
            "GET /api/orders/123/\nPATCH /api/orders/123/\nDELETE /api/orders/123/"
          ]
        ]
      ],
      [
        "82. What is the difference between REST and GraphQL?",
        28,
        "REST commonly exposes multiple resource endpoints.\n\nGraphQL exposes a typed schema through which clients specify the fields they\nneed.\n\nGraphQL can reduce over-fetching but introduces complexity around\nauthorization, query cost, caching, and N+1 database access.",
        [
          [
            "text",
            "REST commonly exposes multiple resource endpoints."
          ],
          [
            "text",
            "GraphQL exposes a typed schema through which clients specify the fields they need."
          ],
          [
            "text",
            "GraphQL can reduce over-fetching but introduces complexity around authorization, query cost, caching, and N+1 database access."
          ]
        ]
      ],
      [
        "83. What is idempotency?",
        28,
        "An operation is idempotent if repeating it has the same intended effect as\nperforming it once.\n\nGET, PUT, and DELETE are idempotent according to HTTP semantics.\n\nPOST is not inherently idempotent, but applications can implement idempotency\nkeys.\n\nFor payments and order creation, use durable request identifiers and database\nconstraints to prevent duplicate business operations.",
        [
          [
            "text",
            "An operation is idempotent if repeating it has the same intended effect as performing it once."
          ],
          [
            "text",
            "GET, PUT, and DELETE are idempotent according to HTTP semantics."
          ],
          [
            "text",
            "POST is not inherently idempotent, but applications can implement idempotency keys."
          ],
          [
            "text",
            "For payments and order creation, use durable request identifiers and database constraints to prevent duplicate business operations."
          ]
        ]
      ],
      [
        "84. What is CORS?",
        28,
        "Cross-Origin Resource Sharing is a browser-enforced mechanism controlling\nwhether JavaScript from one origin can read responses from another origin.\n\nFor example, a frontend on app.example.com calling api.example.com may require\nCORS configuration.\n\nCORS is not an authentication mechanism and does not prevent non-browser\nclients from calling your API.",
        [
          [
            "text",
            "Cross-Origin Resource Sharing is a browser-enforced mechanism controlling whether JavaScript from one origin can read responses from another origin."
          ],
          [
            "text",
            "For example, a frontend on app.example.com calling api.example.com may require CORS configuration."
          ],
          [
            "text",
            "CORS is not an authentication mechanism and does not prevent non-browser clients from calling your API."
          ]
        ]
      ],
      [
        "85. What is CSRF?",
        29,
        "Cross-Site Request Forgery occurs when an attacker causes a user's browser to\nsubmit an unwanted authenticated request.\n\nCookie-authenticated applications commonly use CSRF tokens and SameSite\ncookie protections.\n\nDjango includes CSRF middleware.",
        [
          [
            "text",
            "Cross-Site Request Forgery occurs when an attacker causes a user's browser to submit an unwanted authenticated request."
          ],
          [
            "text",
            "Cookie-authenticated applications commonly use CSRF tokens and SameSite cookie protections."
          ],
          [
            "text",
            "Django includes CSRF middleware."
          ]
        ]
      ],
      [
        "86. How do you prevent SQL injection?",
        29,
        "Use parameterized queries and Django ORM expressions.\n\nSafe:\nOrder.objects.filter(reference=user_input)\n\nUnsafe:\n\ncursor.execute(\n    f\"SELECT * FROM orders WHERE reference = '{user_input}'\"\n\n)\n\nNever concatenate untrusted values into SQL.",
        [
          [
            "text",
            "Use parameterized queries and Django ORM expressions."
          ],
          [
            "text",
            "Safe:"
          ],
          [
            "code",
            "Order.objects.filter(reference=user_input)"
          ],
          [
            "text",
            "Unsafe:"
          ],
          [
            "code",
            "cursor.execute(\n    f\"SELECT * FROM orders WHERE reference = '{user_input}'\"\n)"
          ],
          [
            "text",
            "Never concatenate untrusted values into SQL."
          ]
        ]
      ],
      [
        "87. What is OAuth 2.0?",
        29,
        "OAuth 2.0 is an authorization framework that allows clients to obtain limited\naccess to resources.\n\nIt uses access tokens and defined authorization flows.\n\nOAuth is not itself an authentication protocol; OpenID Connect adds an identity\nlayer.",
        [
          [
            "text",
            "OAuth 2.0 is an authorization framework that allows clients to obtain limited access to resources."
          ],
          [
            "text",
            "It uses access tokens and defined authorization flows."
          ],
          [
            "text",
            "OAuth is not itself an authentication protocol; OpenID Connect adds an identity layer."
          ]
        ]
      ],
      [
        "88. What is the difference between HTTP and HTTPS?",
        29,
        "HTTPS is HTTP transported over TLS.\n\nTLS provides encryption, integrity protection, and server authentication when\nproperly configured.\n\nIt protects communication in transit, not necessarily data stored on the server.",
        [
          [
            "text",
            "HTTPS is HTTP transported over TLS."
          ],
          [
            "text",
            "TLS provides encryption, integrity protection, and server authentication when properly configured."
          ],
          [
            "text",
            "It protects communication in transit, not necessarily data stored on the server."
          ]
        ]
      ],
      [
        "89. What are HTTP connection timeouts?",
        29,
        "Different timeout categories include connection establishment, reading a\nresponse, and overall request deadlines.\n\nFor external services:\n\n\n\n\n\nimport requests\n\nresponse = requests.get(\n    \"https://api.example.com/orders\",\n    timeout=(3, 10)\n\n)\n\nHere, the tuple specifies connection and read inactivity timeouts. It is not a strict\n13-second total deadline.",
        [
          [
            "text",
            "Different timeout categories include connection establishment, reading a response, and overall request deadlines."
          ],
          [
            "text",
            "For external services:"
          ],
          [
            "code",
            "import requests\nresponse = requests.get(\n    \"https://api.example.com/orders\",\n    timeout=(3, 10)\n)"
          ],
          [
            "text",
            "Here, the tuple specifies connection and read inactivity timeouts. It is not a strict 13-second total deadline."
          ]
        ]
      ],
      [
        "90. What is an API gateway?",
        30,
        "An API gateway is an entry point for backend services.\n\nIt can provide routing, authentication integration, rate limiting, TLS termination,\nrequest transformation, and observability.\n\nIt should not become a bottleneck or single point of failure.",
        [
          [
            "text",
            "An API gateway is an entry point for backend services."
          ],
          [
            "text",
            "It can provide routing, authentication integration, rate limiting, TLS termination, request transformation, and observability."
          ],
          [
            "text",
            "It should not become a bottleneck or single point of failure."
          ]
        ]
      ]
    ]
  },
  {
    "id": "scalability",
    "title": "System design and scalability",
    "page": 31,
    "questions": [
      [
        "91. Design a URL shortener like Bitly.",
        31,
        "Key concepts: unique IDs, Base62, caching, database indexing, redirects\n\nUse an API to generate unique short codes and store their mappings to original\nURLs.\n\nThe redirect path checks Redis first, then the database.\n\nUse stateless application servers behind a load balancer, cache popular mappings,\nand process analytics asynchronously.\n\nAlso consider code collisions, expiration, abuse prevention, and custom aliases.",
        [
          [
            "text",
            "Key concepts: unique IDs, Base62, caching, database indexing, redirects"
          ],
          [
            "text",
            "Use an API to generate unique short codes and store their mappings to original URLs."
          ],
          [
            "text",
            "The redirect path checks Redis first, then the database."
          ],
          [
            "text",
            "Use stateless application servers behind a load balancer, cache popular mappings, and process analytics asynchronously."
          ],
          [
            "text",
            "Also consider code collisions, expiration, abuse prevention, and custom aliases."
          ]
        ]
      ],
      [
        "92. Design a rate limiter allowing 100 requests per minute.",
        31,
        "Use Redis with an atomic sliding-window or token-bucket implementation.\n\nIdentify users using authenticated identities or API keys.\n\nReturn HTTP 429 when limits are exceeded.\n\nFor strict enforcement across application servers, use a shared atomic\nimplementation, not per-process counters.",
        [
          [
            "text",
            "Use Redis with an atomic sliding-window or token-bucket implementation."
          ],
          [
            "text",
            "Identify users using authenticated identities or API keys."
          ],
          [
            "text",
            "Return HTTP 429 when limits are exceeded."
          ],
          [
            "text",
            "For strict enforcement across application servers, use a shared atomic implementation, not per-process counters."
          ]
        ]
      ],
      [
        "93. Design a notification system.",
        31,
        "Key concepts: queues, retries, idempotency, dead-letter queues\n\nAccept notification requests through an API and persist notification records.\n\nPublish jobs to a queue.\n\nSeparate workers send email, SMS, and push notifications.\n\nImplement exponential-backoff retries, provider rate limiting, status tracking, and\ndead-letter queues.",
        [
          [
            "text",
            "Key concepts: queues, retries, idempotency, dead-letter queues"
          ],
          [
            "text",
            "Accept notification requests through an API and persist notification records."
          ],
          [
            "text",
            "Publish jobs to a queue."
          ],
          [
            "text",
            "Separate workers send email, SMS, and push notifications."
          ],
          [
            "text",
            "Implement exponential-backoff retries, provider rate limiting, status tracking, and dead-letter queues."
          ]
        ]
      ],
      [
        "94. Design a real-time chat application.",
        31,
        "Use WebSockets for bidirectional communication.\n\nStore messages durably in a database.\n\nUse Redis or a message broker for communication between WebSocket servers.\n\nSupport offline message retrieval, acknowledgments, authentication, and\nconversation-level authorization.",
        [
          [
            "text",
            "Use WebSockets for bidirectional communication."
          ],
          [
            "text",
            "Store messages durably in a database."
          ],
          [
            "text",
            "Use Redis or a message broker for communication between WebSocket servers."
          ],
          [
            "text",
            "Support offline message retrieval, acknowledgments, authentication, and conversation-level authorization."
          ]
        ]
      ],
      [
        "95. Design an e-commerce order-processing system.",
        32,
        "A typical flow is:\n\nThe API validates the request, reserves inventory, and creates an order\ntransactionally.\n\nA transactional outbox can reliably record events that must be published after\ndatabase commits.\n\nWorkers process payments, shipping, and notifications.\n\nUse idempotency keys, unique marketplace order IDs, state transitions, and\nreconciliation jobs.",
        [
          [
            "text",
            "A typical flow is:"
          ],
          [
            "text",
            "The API validates the request, reserves inventory, and creates an order transactionally."
          ],
          [
            "text",
            "A transactional outbox can reliably record events that must be published after database commits."
          ],
          [
            "text",
            "Workers process payments, shipping, and notifications."
          ],
          [
            "text",
            "Use idempotency keys, unique marketplace order IDs, state transitions, and reconciliation jobs."
          ]
        ]
      ],
      [
        "96. How would you scale an API from 100 to 100,000 requests per second?",
        32,
        "First benchmark the actual workload and identify the bottleneck.\n\nThen consider:\n\nStateless application replicas.\n\nLoad balancing.\n\nCDN and response caching.\n\nRedis for high-read workloads.\n\nDatabase indexing, pooling, replicas, and partitioning.\n\nAsynchronous processing.\n\nHorizontal scaling and autoscaling.\n\nBackpressure and rate limiting.\n\nScaling the API servers alone will not help if PostgreSQL or an external\ndependency is the bottleneck.",
        [
          [
            "text",
            "First benchmark the actual workload and identify the bottleneck."
          ],
          [
            "text",
            "Then consider:"
          ],
          [
            "text",
            "Stateless application replicas."
          ],
          [
            "text",
            "Load balancing."
          ],
          [
            "text",
            "CDN and response caching."
          ],
          [
            "text",
            "Redis for high-read workloads."
          ],
          [
            "text",
            "Database indexing, pooling, replicas, and partitioning."
          ],
          [
            "text",
            "Asynchronous processing."
          ],
          [
            "text",
            "Horizontal scaling and autoscaling."
          ],
          [
            "text",
            "Backpressure and rate limiting."
          ],
          [
            "text",
            "Scaling the API servers alone will not help if PostgreSQL or an external dependency is the bottleneck."
          ]
        ]
      ],
      [
        "97. What is horizontal vs vertical scaling?",
        32,
        "Vertical scaling increases resources on an existing server.\n\nHorizontal scaling adds more servers.\n\nHorizontal scaling is useful for stateless application workloads and high\navailability, but introduces distributed coordination and operational complexity.",
        [
          [
            "text",
            "Vertical scaling increases resources on an existing server."
          ],
          [
            "text",
            "Horizontal scaling adds more servers."
          ],
          [
            "text",
            "Horizontal scaling is useful for stateless application workloads and high availability, but introduces distributed coordination and operational complexity."
          ]
        ]
      ],
      [
        "98. What is load balancing?",
        32,
        "A load balancer distributes traffic among healthy backend instances.\n\nCommon algorithms include round robin, weighted round robin, and least\nconnections.\n\n\n\n\n\nHealth checks and graceful connection draining are essential during failures and\ndeployments.",
        [
          [
            "text",
            "A load balancer distributes traffic among healthy backend instances."
          ],
          [
            "text",
            "Common algorithms include round robin, weighted round robin, and least connections."
          ],
          [
            "text",
            "Health checks and graceful connection draining are essential during failures and deployments."
          ]
        ]
      ],
      [
        "99. What is the CAP theorem?",
        33,
        "CAP states that a distributed data system cannot simultaneously guarantee\nconsistency and availability during a network partition.\n\nWhen a partition occurs, a system must make trade-offs between serving every\nrequest and preserving a consistent view of data.\n\nCAP does not mean systems simply choose any two properties under all operating\nconditions.",
        [
          [
            "text",
            "CAP states that a distributed data system cannot simultaneously guarantee consistency and availability during a network partition."
          ],
          [
            "text",
            "When a partition occurs, a system must make trade-offs between serving every request and preserving a consistent view of data."
          ],
          [
            "text",
            "CAP does not mean systems simply choose any two properties under all operating conditions."
          ]
        ]
      ],
      [
        "100. What is eventual consistency?",
        33,
        "Eventual consistency means replicas may temporarily disagree, but converge\nwhen updates stop and communication continues, assuming the system's\nconvergence guarantees hold.\n\nFor example, a newly created order might not immediately appear on an\nasynchronously replicated read database.",
        [
          [
            "text",
            "Eventual consistency means replicas may temporarily disagree, but converge when updates stop and communication continues, assuming the system's convergence guarantees hold."
          ],
          [
            "text",
            "For example, a newly created order might not immediately appear on an asynchronously replicated read database."
          ]
        ]
      ],
      [
        "101. What is a circuit breaker?",
        33,
        "A circuit breaker prevents repeated calls to an unhealthy dependency.\n\nIt typically has three states:\n\nClosed: Requests are allowed.\n\nOpen: Requests fail fast.\n\nHalf-open: Limited requests test recovery.\n\nThis helps prevent cascading failures and resource exhaustion.",
        [
          [
            "text",
            "A circuit breaker prevents repeated calls to an unhealthy dependency."
          ],
          [
            "text",
            "It typically has three states:"
          ],
          [
            "text",
            "Closed: Requests are allowed."
          ],
          [
            "text",
            "Open: Requests fail fast."
          ],
          [
            "text",
            "Half-open: Limited requests test recovery."
          ],
          [
            "text",
            "This helps prevent cascading failures and resource exhaustion."
          ]
        ]
      ],
      [
        "102. What is exponential backoff?",
        33,
        "Exponential backoff increases retry delays after successive failures.\n\nFor example:\n\nAttempt 1 → wait 1 second\n\nAttempt 2 → wait 2 seconds\n\nAttempt 3 → wait 4 seconds\n\nAttempt 4 → wait 8 seconds\n\nAdd random jitter to prevent many clients from retrying simultaneously.",
        [
          [
            "text",
            "Exponential backoff increases retry delays after successive failures."
          ],
          [
            "text",
            "For example:"
          ],
          [
            "text",
            "Attempt 1 → wait 1 second"
          ],
          [
            "text",
            "Attempt 2 → wait 2 seconds"
          ],
          [
            "text",
            "Attempt 3 → wait 4 seconds"
          ],
          [
            "text",
            "Attempt 4 → wait 8 seconds"
          ],
          [
            "text",
            "Add random jitter to prevent many clients from retrying simultaneously."
          ]
        ]
      ],
      [
        "103. How would you implement zero-downtime deployments?",
        33,
        "Use rolling or blue-green deployments.\n\n\n\n\nMake database migrations backward-compatible.\n\nStart new instances, verify readiness, gradually shift traffic, and drain old\nconnections.\n\nMonitor error rates and latency during rollout.",
        [
          [
            "text",
            "Use rolling or blue-green deployments."
          ],
          [
            "text",
            "Make database migrations backward-compatible."
          ],
          [
            "text",
            "Start new instances, verify readiness, gradually shift traffic, and drain old connections."
          ],
          [
            "text",
            "Monitor error rates and latency during rollout."
          ]
        ]
      ],
      [
        "104. How do you design multi-tenant SaaS?",
        34,
        "Common approaches include:\n\nShared database and shared tables with tenant IDs.\n\nShared database with separate schemas.\n\nSeparate databases per tenant.\n\nFor shared tables, enforce tenant isolation at the query and authorization layers.\n\nOrder.objects.filter(\n    tenant_id=request.user.tenant_id\n\n)\n\nNever trust a tenant ID supplied by the client without authorization checks.",
        [
          [
            "text",
            "Common approaches include:"
          ],
          [
            "text",
            "Shared database and shared tables with tenant IDs."
          ],
          [
            "text",
            "Shared database with separate schemas."
          ],
          [
            "text",
            "Separate databases per tenant."
          ],
          [
            "text",
            "For shared tables, enforce tenant isolation at the query and authorization layers."
          ],
          [
            "code",
            "Order.objects.filter(\n    tenant_id=request.user.tenant_id\n)"
          ],
          [
            "text",
            "Never trust a tenant ID supplied by the client without authorization checks."
          ]
        ]
      ],
      [
        "105. How would you design a globally available API?",
        34,
        "Use geographically distributed application infrastructure where justified.\n\nAdd CDN caching, regional load balancing, health checks, database replication,\nand disaster recovery.\n\nConsider latency, consistency, data residency, failover, and the operational cost of\nmulti-region writes.",
        [
          [
            "text",
            "Use geographically distributed application infrastructure where justified."
          ],
          [
            "text",
            "Add CDN caching, regional load balancing, health checks, database replication, and disaster recovery."
          ],
          [
            "text",
            "Consider latency, consistency, data residency, failover, and the operational cost of multi-region writes."
          ]
        ]
      ]
    ]
  },
  {
    "id": "debugging",
    "title": "Production debugging scenarios",
    "page": 35,
    "questions": [
      [
        "106. An API suddenly takes 10 seconds. How would you debug it?",
        35,
        "Answer:\n\nFirst determine whether the delay is consistent, intermittent, or load-dependent.\n\nTrace the request across Nginx, Gunicorn, Django, database queries, and external\nAPIs.\n\nUse request IDs and distributed tracing to identify where time is spent.\n\nIf PostgreSQL is slow, inspect query plans, locks, and connection waits.\n\nIf application execution is slow, profile CPU, serialization, and memory.\n\nIf external services are slow, inspect timeouts, retries, and network behavior.\n\nFinally, validate the fix using p50, p95, and p99 latency.",
        [
          [
            "text",
            "Answer:"
          ],
          [
            "text",
            "First determine whether the delay is consistent, intermittent, or load-dependent."
          ],
          [
            "text",
            "Trace the request across Nginx, Gunicorn, Django, database queries, and external APIs."
          ],
          [
            "text",
            "Use request IDs and distributed tracing to identify where time is spent."
          ],
          [
            "text",
            "If PostgreSQL is slow, inspect query plans, locks, and connection waits."
          ],
          [
            "text",
            "If application execution is slow, profile CPU, serialization, and memory."
          ],
          [
            "text",
            "If external services are slow, inspect timeouts, retries, and network behavior."
          ],
          [
            "text",
            "Finally, validate the fix using p50, p95, and p99 latency."
          ]
        ]
      ],
      [
        "107. Two identical requests arrive simultaneously. How do you prevent duplicate processing?",
        35,
        "Use an idempotency key and a durable unique constraint.\n\nAtomically reserve the operation before executing it.\n\nIf the operation is already completed, return the stored result.\n\nIf it is processing, return an appropriate conflict or retry response.\n\nFor critical database writes, commit the business change and completion record in\nthe same transaction.\n\nFor external payments, propagate a stable idempotency key to the provider.",
        [
          [
            "text",
            "Use an idempotency key and a durable unique constraint."
          ],
          [
            "text",
            "Atomically reserve the operation before executing it."
          ],
          [
            "text",
            "If the operation is already completed, return the stored result."
          ],
          [
            "text",
            "If it is processing, return an appropriate conflict or retry response."
          ],
          [
            "text",
            "For critical database writes, commit the business change and completion record in the same transaction."
          ],
          [
            "text",
            "For external payments, propagate a stable idempotency key to the provider."
          ]
        ]
      ],
      [
        "108. Two users try to buy the last item in stock. What happens?",
        35,
        "A naive read-modify-write implementation can oversell inventory.\n\nUse an atomic conditional update:\nfrom django.db.models import F\n\nupdated = Product.objects.filter(\n    id=product_id,\n    stock__gt=0\n\n\n\n\n\n).update(stock=F(\"stock\") - 1)\n\nif updated == 0:\n    raise OutOfStockError()\n\nThe database ensures only one request successfully decrements the final unit.",
        [
          [
            "text",
            "A naive read-modify-write implementation can oversell inventory."
          ],
          [
            "text",
            "Use an atomic conditional update:"
          ],
          [
            "code",
            "from django.db.models import F\nupdated = Product.objects.filter(\n    id=product_id,\n    stock__gt=0\n).update(stock=F(\"stock\") - 1)\nif updated == 0:\n    raise OutOfStockError()"
          ],
          [
            "text",
            "The database ensures only one request successfully decrements the final unit."
          ]
        ]
      ],
      [
        "109. Your Celery task executes twice. How do you debug it?",
        36,
        "Check task acknowledgment configuration, worker crashes, retries, broker\nvisibility timeouts, and duplicate scheduling.\n\nThen inspect whether the task has a durable idempotency mechanism.\n\nDo not assume Celery guarantees exactly-once execution.",
        [
          [
            "text",
            "Check task acknowledgment configuration, worker crashes, retries, broker visibility timeouts, and duplicate scheduling."
          ],
          [
            "text",
            "Then inspect whether the task has a durable idempotency mechanism."
          ],
          [
            "text",
            "Do not assume Celery guarantees exactly-once execution."
          ]
        ]
      ],
      [
        "110. Database CPU is 100%. What would you check?",
        36,
        "Inspect active queries, pg_stat_statements, execution plans, missing indexes,\nexpensive joins, and query frequency.\n\nAlso check connection counts, long transactions, vacuum activity, and recent\ndeployments.\n\nHigh database CPU may result from one expensive query or thousands of\ninefficient small queries.",
        [
          [
            "text",
            "Inspect active queries, pg_stat_statements, execution plans, missing indexes, expensive joins, and query frequency."
          ],
          [
            "text",
            "Also check connection counts, long transactions, vacuum activity, and recent deployments."
          ],
          [
            "text",
            "High database CPU may result from one expensive query or thousands of inefficient small queries."
          ]
        ]
      ],
      [
        "111. Your API works locally but returns 502 in production. Why?",
        36,
        "A 502 Bad Gateway commonly indicates that a reverse proxy could not obtain a\nvalid response from its upstream.\n\nCheck Nginx error logs, Gunicorn logs, upstream host and port, socket\npermissions, worker crashes, and network connectivity.\n\nA 504 is more specifically associated with gateway timeout.",
        [
          [
            "text",
            "A 502 Bad Gateway commonly indicates that a reverse proxy could not obtain a valid response from its upstream."
          ],
          [
            "text",
            "Check Nginx error logs, Gunicorn logs, upstream host and port, socket permissions, worker crashes, and network connectivity."
          ],
          [
            "text",
            "A 504 is more specifically associated with gateway timeout."
          ]
        ]
      ],
      [
        "112. Gunicorn workers keep restarting. How would you debug?",
        36,
        "Check worker timeout logs, OOM kills, memory usage, blocking operations, and\ndeployment configuration.\n\nInspect whether workers are being terminated because requests exceed\nconfigured timeouts.\n\nAlso investigate memory leaks and unusually large request payloads.",
        [
          [
            "text",
            "Check worker timeout logs, OOM kills, memory usage, blocking operations, and deployment configuration."
          ],
          [
            "text",
            "Inspect whether workers are being terminated because requests exceed configured timeouts."
          ],
          [
            "text",
            "Also investigate memory leaks and unusually large request payloads."
          ]
        ]
      ],
      [
        "113. An API works with one user but fails under 1,000 concurrent users. Why?",
        36,
        "Possible causes include:\n\nDatabase connection exhaustion.\n\n\n\n\n\nGunicorn worker saturation.\n\nRedis connection limits.\n\nExternal API rate limits.\n\nLock contention.\n\nExcessive memory usage.\n\nThread or process exhaustion.\n\nUse controlled load tests and monitor queueing, resource utilization, and latency.",
        [
          [
            "text",
            "Possible causes include:"
          ],
          [
            "text",
            "Database connection exhaustion."
          ],
          [
            "text",
            "Gunicorn worker saturation."
          ],
          [
            "text",
            "Redis connection limits."
          ],
          [
            "text",
            "External API rate limits."
          ],
          [
            "text",
            "Lock contention."
          ],
          [
            "text",
            "Excessive memory usage."
          ],
          [
            "text",
            "Thread or process exhaustion."
          ],
          [
            "text",
            "Use controlled load tests and monitor queueing, resource utilization, and latency."
          ]
        ]
      ],
      [
        "114. A database query is fast, but the endpoint is slow. What next?",
        37,
        "Check connection acquisition time, serialization, Python loops, external calls,\nmiddleware, response rendering, and reverse-proxy queueing.\n\nA 100 ms SQL execution time does not mean the entire database interaction takes\nonly 100 ms.",
        [
          [
            "text",
            "Check connection acquisition time, serialization, Python loops, external calls, middleware, response rendering, and reverse-proxy queueing."
          ],
          [
            "text",
            "A 100 ms SQL execution time does not mean the entire database interaction takes only 100 ms."
          ]
        ]
      ],
      [
        "115. Redis goes down. How should your application behave?",
        37,
        "It depends on Redis's role.\n\nIf Redis is only a cache, fall back to the database with protection against overload.\n\nIf Redis is the Celery broker or stores critical coordination state, the affected\nworkflows may need to stop or enter a degraded mode.\n\nUse timeouts, health checks, monitoring, and recovery procedures.",
        [
          [
            "text",
            "It depends on Redis's role."
          ],
          [
            "text",
            "If Redis is only a cache, fall back to the database with protection against overload."
          ],
          [
            "text",
            "If Redis is the Celery broker or stores critical coordination state, the affected workflows may need to stop or enter a degraded mode."
          ],
          [
            "text",
            "Use timeouts, health checks, monitoring, and recovery procedures."
          ]
        ]
      ],
      [
        "116. A third-party API sometimes takes 30 seconds. What would you do?",
        37,
        "Configure connection and read timeouts.\n\nUse bounded retries with exponential backoff and jitter.\n\nApply a circuit breaker when appropriate.\n\nMove long-running operations to background workers if the API contract allows it.\n\nUse idempotency keys when retrying operations that can create side effects.",
        [
          [
            "text",
            "Configure connection and read timeouts."
          ],
          [
            "text",
            "Use bounded retries with exponential backoff and jitter."
          ],
          [
            "text",
            "Apply a circuit breaker when appropriate."
          ],
          [
            "text",
            "Move long-running operations to background workers if the API contract allows it."
          ],
          [
            "text",
            "Use idempotency keys when retrying operations that can create side effects."
          ]
        ]
      ],
      [
        "117. Memory usage increases continuously. How do you debug a memory leak?",
        37,
        "First determine whether memory growth is caused by live objects, caching,\nfragmentation, or expected workload behavior.\n\nUse tools such as tracemalloc, memory profilers, and process metrics.\n\nInspect large QuerySets, unbounded caches, retained references, large file\nprocessing, and background worker lifetimes.",
        [
          [
            "text",
            "First determine whether memory growth is caused by live objects, caching, fragmentation, or expected workload behavior."
          ],
          [
            "text",
            "Use tools such as tracemalloc, memory profilers, and process metrics."
          ],
          [
            "text",
            "Inspect large QuerySets, unbounded caches, retained references, large file processing, and background worker lifetimes."
          ]
        ]
      ],
      [
        "118. A production deployment introduces errors. What do you do?",
        38,
        "Assess impact, stop the rollout, and roll back application code when safe.\n\nCheck logs, traces, error rates, and deployment changes.\n\nIf database migrations are involved, ensure rollback is compatible with the current\nschema.\n\nCommunicate incident status and perform a root-cause analysis afterward.",
        [
          [
            "text",
            "Assess impact, stop the rollout, and roll back application code when safe."
          ],
          [
            "text",
            "Check logs, traces, error rates, and deployment changes."
          ],
          [
            "text",
            "If database migrations are involved, ensure rollback is compatible with the current schema."
          ],
          [
            "text",
            "Communicate incident status and perform a root-cause analysis afterward."
          ]
        ]
      ],
      [
        "119. A payment succeeded, but your database says it failed. What would you do?",
        38,
        "Do not immediately retry the charge.\n\nQuery the payment provider using the stable payment reference or idempotency\nkey.\n\nReconcile the provider's confirmed state with the internal transaction record.\n\nUse webhooks, reconciliation jobs, and an explicit payment state machine.\n\nThe objective is to avoid both duplicate charges and incorrectly marking\nsuccessful payments as failed.",
        [
          [
            "text",
            "Do not immediately retry the charge."
          ],
          [
            "text",
            "Query the payment provider using the stable payment reference or idempotency key."
          ],
          [
            "text",
            "Reconcile the provider's confirmed state with the internal transaction record."
          ],
          [
            "text",
            "Use webhooks, reconciliation jobs, and an explicit payment state machine."
          ],
          [
            "text",
            "The objective is to avoid both duplicate charges and incorrectly marking successful payments as failed."
          ]
        ]
      ],
      [
        "120. Your order-processing service must handle 100,000 orders per hour. How would you design it?",
        38,
        "That averages approximately 28 orders per second, but I would design for peak\nbursts rather than just the average.\n\nMy architecture would include:\n\nStateless order ingestion APIs.\n\nUnique external order IDs and idempotency keys.\n\nPostgreSQL transactions for critical state changes.\n\nA durable queue for asynchronous processing.\n\nCelery workers for fulfillment and integrations.\n\nRedis caching where appropriate.\n\nBounded retries and dead-letter queues.\n\nMonitoring, tracing, and reconciliation.\n\nI would benchmark each stage independently, especially database writes and\nthird-party API limits.",
        [
          [
            "text",
            "That averages approximately 28 orders per second, but I would design for peak bursts rather than just the average."
          ],
          [
            "text",
            "My architecture would include:"
          ],
          [
            "text",
            "Stateless order ingestion APIs."
          ],
          [
            "text",
            "Unique external order IDs and idempotency keys."
          ],
          [
            "text",
            "PostgreSQL transactions for critical state changes."
          ],
          [
            "text",
            "A durable queue for asynchronous processing."
          ],
          [
            "text",
            "Celery workers for fulfillment and integrations."
          ],
          [
            "text",
            "Redis caching where appropriate."
          ],
          [
            "text",
            "Bounded retries and dead-letter queues."
          ],
          [
            "text",
            "Monitoring, tracing, and reconciliation."
          ],
          [
            "text",
            "I would benchmark each stage independently, especially database writes and third-party API limits."
          ]
        ]
      ]
    ]
  },
  {
    "id": "advanced-django",
    "title": "Advanced Django",
    "page": 58,
    "questions": [
      [
        "121. What happens internally when you call Model.objects.create()?",
        58,
        "Model.objects.create() creates a model instance and immediately inserts it into the\ndatabase.\n\nInternally, Django roughly performs:\n\n1. Initializes the model instance using the provided fields.\n\n2. Calls save(force_insert=True).\n\n3. Sends the pre_save signal.\n\n4. Prepares field values for database storage.\n\n5. Executes an SQL INSERT.\n\n6. Populates the primary key when supported by the database.\n\n7. Sends the post_save signal with created=True.\n\nExample:\norder = Order.objects.create(       reference=\"ORD123\",      status=\"pending\")\n\nEquivalent in intent to:\norder = Order(     reference=\"ORD123\",      status=\"pending\")order.save(force_insert\n=True)\n\nImportant interview points:\n\n• objects.create() invokes the model's save() method.\n\n• It does not automatically call full_clean().\n\n• Signals execute synchronously unless receivers implement their own\nasynchronous handling.\n\n• If a transaction is active, the insert is not visible to other transactions until\ncommit, subject to isolation behavior.\n\nFollow-up: What happens if post_save raises an exception?\n\n\n\n\n\nThe exception propagates unless caught. Whether the inserted row is rolled back\ndepends on the surrounding transaction. Without an encompassing transaction,\nthe insert may already have committed.",
        [
          [
            "text",
            "Model.objects.create() creates a model instance and immediately inserts it into the database."
          ],
          [
            "text",
            "Internally, Django roughly performs:"
          ],
          [
            "text",
            "1. Initializes the model instance using the provided fields."
          ],
          [
            "text",
            "2. Calls save(force_insert=True)."
          ],
          [
            "text",
            "3. Sends the pre_save signal."
          ],
          [
            "text",
            "4. Prepares field values for database storage."
          ],
          [
            "text",
            "5. Executes an SQL INSERT."
          ],
          [
            "text",
            "6. Populates the primary key when supported by the database."
          ],
          [
            "text",
            "7. Sends the post_save signal with created=True."
          ],
          [
            "text",
            "Example:"
          ],
          [
            "code",
            "order = Order.objects.create(\n    reference=\"ORD123\",\n    status=\"pending\")"
          ],
          [
            "text",
            "Equivalent in intent to:"
          ],
          [
            "code",
            "order = Order(\n    reference=\"ORD123\",\n    status=\"pending\")\norder.save(force_insert=True)"
          ],
          [
            "text",
            "Important interview points:"
          ],
          [
            "text",
            "• objects.create() invokes the model's save() method."
          ],
          [
            "text",
            "• It does not automatically call full_clean()."
          ],
          [
            "text",
            "• Signals execute synchronously unless receivers implement their own asynchronous handling."
          ],
          [
            "text",
            "• If a transaction is active, the insert is not visible to other transactions until commit, subject to isolation behavior."
          ],
          [
            "text",
            "Follow-up: What happens if post_save raises an exception?"
          ],
          [
            "text",
            "The exception propagates unless caught. Whether the inserted row is rolled back depends on the surrounding transaction. Without an encompassing transaction, the insert may already have committed."
          ]
        ]
      ],
      [
        "122. What is the difference between save(), update(), bulk_update(), and bulk_create()?",
        59,
        "Operation            Calls model save()        Sends save signals   Purpose\n\n save()               Yes                       Yes                  Save one instance\n\n QuerySet.update()    No                        No                   Update matching\n                                                                     rows\n\n bulk_update()        No                        No                   Update multiple\n                                                                     existing objects\n\n bulk_create()        No                        No                   Insert multiple\n                                                                     objects\n\n\nExample:\n# One instanceorder.status = \"shipped\"order.save(update_fields=[\"status\"])# Multi\nple rows, one SQL updateOrder.objects.filter(    status=\"pending\").update(status=\n\"processing\")# Multiple instancesOrder.objects.bulk_update(    orders,    [\"statu\ns\"],    batch_size=500)# Multiple insertsOrder.objects.bulk_create(    new_orders\n,    batch_size=500)\n\nPerformance: Bulk operations generally reduce database round trips.\n\nImportant: None of these methods automatically runs full model validation.\nsave() runs model save logic but does not call full_clean() by default.\n\nUse save() when instance-level business behavior or signals matter. Use bulk\noperations when you explicitly want efficient database changes without\nper-instance hooks.",
        [
          [
            "table",
            [
              [
                "Operation",
                "Calls model save()",
                "Sends save signals",
                "Purpose"
              ],
              [
                "save()",
                "Yes",
                "Yes",
                "Save one instance"
              ],
              [
                "QuerySet.update()",
                "No",
                "No",
                "Update matching rows"
              ],
              [
                "bulk_update()",
                "No",
                "No",
                "Update multiple existing objects"
              ],
              [
                "bulk_create()",
                "No",
                "No",
                "Insert multiple objects"
              ]
            ]
          ],
          [
            "text",
            "Example:"
          ],
          [
            "code",
            "# One instance\norder.status = \"shipped\"\norder.save(update_fields=[\"status\"])\n# Multiple rows, one SQL update\nOrder.objects.filter(\n    status=\"pending\").update(status=\"processing\")\n# Multiple instances\nOrder.objects.bulk_update(\n    orders,\n    [\"status\"],\n    batch_size=500)\n# Multiple inserts\nOrder.objects.bulk_create(\n    new_orders,\n    batch_size=500)"
          ],
          [
            "text",
            "Performance: Bulk operations generally reduce database round trips."
          ],
          [
            "text",
            "Important: None of these methods automatically runs full model validation. save() runs model save logic but does not call full_clean() by default."
          ],
          [
            "text",
            "Use save() when instance-level business behavior or signals matter. Use bulk operations when you explicitly want efficient database changes without per-instance hooks."
          ]
        ]
      ],
      [
        "123. How does Django manage database connections?",
        59,
        "Django maintains database connections per execution context and can reuse them\nacross requests.\n\nBy default, Django's CONN_MAX_AGE is 0, which closes connections at the end of each\nrequest.\nDATABASES = {    \"default\": {        \"ENGINE\": \"django.db.backends.postgresql\",\n      \"NAME\": \"app\",        \"CONN_MAX_AGE\": 60,    }}\n\nThis permits connection reuse for up to approximately 60 seconds.\n\nPotential production problem:\n\nSuppose you run:\n\n• 8 Gunicorn worker processes.\n\n\n\n• 4 threads per worker.\n\n• One database connection per active thread.\n\nYou could need approximately 32 application database connections, potentially\nmore when background workers and other services are included.\n\nIf PostgreSQL reaches max_connections, new connection attempts may fail or wait\nat an external pool.\n\nSolutions: Configure connection limits appropriately, monitor usage, and\nconsider PgBouncer for connection pooling.\n\nWith Django ASGI, persistent connections require additional care; Django\nrecommends disabling persistent connections in async mode and using\ndatabase-backend or external pooling instead.",
        [
          [
            "text",
            "Django maintains database connections per execution context and can reuse them across requests."
          ],
          [
            "text",
            "By default, Django's CONN_MAX_AGE is 0, which closes connections at the end of each request."
          ],
          [
            "code",
            "DATABASES = {\n    \"default\": {\n        \"ENGINE\": \"django.db.backends.postgresql\",\n        \"NAME\": \"app\",\n        \"CONN_MAX_AGE\": 60,\n    }\n}"
          ],
          [
            "text",
            "This permits connection reuse for up to approximately 60 seconds."
          ],
          [
            "text",
            "Potential production problem:"
          ],
          [
            "text",
            "Suppose you run:"
          ],
          [
            "text",
            "• 8 Gunicorn worker processes."
          ],
          [
            "text",
            "• 4 threads per worker."
          ],
          [
            "text",
            "• One database connection per active thread."
          ],
          [
            "text",
            "You could need approximately 32 application database connections, potentially more when background workers and other services are included."
          ],
          [
            "text",
            "If PostgreSQL reaches max_connections, new connection attempts may fail or wait at an external pool."
          ],
          [
            "text",
            "Solutions: Configure connection limits appropriately, monitor usage, and consider PgBouncer for connection pooling."
          ],
          [
            "text",
            "With Django ASGI, persistent connections require additional care; Django recommends disabling persistent connections in async mode and using database-backend or external pooling instead."
          ]
        ]
      ],
      [
        "124. What is the difference between transaction.atomic() and transaction.on_commit()?",
        60,
        "transaction.atomic() controls transaction boundaries.\n\ntransaction.on_commit() registers a callback that runs only after the surrounding\ntransaction successfully commits.\n\nConsider:\nfrom django.db import transactionwith transaction.atomic():    order = Order.obje\ncts.create(        reference=\"ORD123\"    )    send_order_email.delay(order.id)\n\nProblem: A Celery worker may execute before the database transaction commits.\n\nThe worker could query the order and receive DoesNotExist.\n\nCorrect approach:\nwith transaction.atomic():    order = Order.objects.create(        reference=\"ORD\n123\"    )    transaction.on_commit(        lambda: send_order_email.delay(order.i\nd)    )\n\nNow the task is dispatched after a successful commit.\n\nIf the transaction rolls back, the callback is discarded.\n\nImportant limitation: on_commit() does not guarantee durable task publication.\nThe process could crash after the commit but before publishing the task. For\ncritical workflows, use a transactional outbox.",
        [
          [
            "text",
            "transaction.atomic() controls transaction boundaries."
          ],
          [
            "text",
            "transaction.on_commit() registers a callback that runs only after the surrounding transaction successfully commits."
          ],
          [
            "text",
            "Consider:"
          ],
          [
            "code",
            "from django.db import transaction\nwith transaction.atomic():\n    order = Order.objects.create(\n        reference=\"ORD123\"\n    )\n    send_order_email.delay(order.id)"
          ],
          [
            "text",
            "Problem: A Celery worker may execute before the database transaction commits."
          ],
          [
            "text",
            "The worker could query the order and receive DoesNotExist."
          ],
          [
            "text",
            "Correct approach:"
          ],
          [
            "code",
            "with transaction.atomic():\n    order = Order.objects.create(\n        reference=\"ORD123\"\n    )\n    transaction.on_commit(\n        lambda: send_order_email.delay(order.id)\n    )"
          ],
          [
            "text",
            "Now the task is dispatched after a successful commit."
          ],
          [
            "text",
            "If the transaction rolls back, the callback is discarded."
          ],
          [
            "text",
            "Important limitation: on_commit() does not guarantee durable task publication. The process could crash after the commit but before publishing the task. For critical workflows, use a transactional outbox."
          ]
        ]
      ],
      [
        "125. What happens if an exception occurs inside a nested transaction.atomic() block?",
        60,
        "Django generally uses savepoints for nested atomic blocks.\n\nExample:\n\n\n\n\n\nfrom django.db import transactionwith transaction.atomic():    Order.objects.crea\nte(reference=\"A\")    try:        with transaction.atomic():            Order.obje\ncts.create(reference=\"B\")            raise ValueError(\"Something failed\")    exce\npt ValueError:        pass    Order.objects.create(reference=\"C\")\n\nResult:\n\n• Order A is committed.\n\n• Order B is rolled back to the inner savepoint.\n\n• Order C is committed.\n\nThis assumes the outer transaction commits successfully.\n\nImportant: Catch exceptions outside the atomic block that should roll back.\nCatching database exceptions inside an atomic block and continuing to query can\nleave the transaction in a broken state until the block exits.",
        [
          [
            "text",
            "Django generally uses savepoints for nested atomic blocks."
          ],
          [
            "text",
            "Example:"
          ],
          [
            "code",
            "from django.db import transaction\nwith transaction.atomic():\n    Order.objects.create(reference=\"A\")\n    try:\n        with transaction.atomic():\n            Order.objects.create(reference=\"B\")\n            raise ValueError(\"Something failed\")\n    except ValueError:\n        pass\n    Order.objects.create(reference=\"C\")"
          ],
          [
            "text",
            "Result:"
          ],
          [
            "text",
            "• Order A is committed."
          ],
          [
            "text",
            "• Order B is rolled back to the inner savepoint."
          ],
          [
            "text",
            "• Order C is committed."
          ],
          [
            "text",
            "This assumes the outer transaction commits successfully."
          ],
          [
            "text",
            "Important: Catch exceptions outside the atomic block that should roll back. Catching database exceptions inside an atomic block and continuing to query can leave the transaction in a broken state until the block exits."
          ]
        ]
      ],
      [
        "126. How would you implement optimistic locking in Django?",
        61,
        "Optimistic locking prevents lost updates by checking whether a record changed\nsince it was read.\n\nAdd a version field:\nclass Product(models.Model):     stock = models.IntegerField()     version = models\n.PositiveIntegerField(default=1)\n\nThen use a conditional update:\nfrom django.db.models import Fupdated = Product.objects.filter(     id=product_id,\n    version=expected_version,    stock__gte=quantity).update(     stock=F(\"stock\")\n - quantity,    version=F(\"version\") + 1)if updated == 0:     raise ConflictError(\n        \"Product was modified by another request\"    )\n\nOnly an update matching the expected version succeeds.\n\nOptimistic vs pessimistic locking:\n\n• Optimistic locking is useful when conflicts are rare.\n\n• Pessimistic locking uses row locks to serialize conflicting operations.",
        [
          [
            "text",
            "Optimistic locking prevents lost updates by checking whether a record changed since it was read."
          ],
          [
            "text",
            "Add a version field:"
          ],
          [
            "code",
            "class Product(models.Model):\n    stock = models.IntegerField()\n    version = models.PositiveIntegerField(default=1)"
          ],
          [
            "text",
            "Then use a conditional update:"
          ],
          [
            "code",
            "from django.db.models import F\nupdated = Product.objects.filter(\n    id=product_id,\n    version=expected_version,\n    stock__gte=quantity).update(\n    stock=F(\"stock\") - quantity,\n    version=F(\"version\") + 1)\nif updated == 0:\n    raise ConflictError(\n        \"Product was modified by another request\"\n    )"
          ],
          [
            "text",
            "Only an update matching the expected version succeeds."
          ],
          [
            "text",
            "Optimistic vs pessimistic locking:"
          ],
          [
            "text",
            "• Optimistic locking is useful when conflicts are rare."
          ],
          [
            "text",
            "• Pessimistic locking uses row locks to serialize conflicting operations."
          ]
        ]
      ],
      [
        "127. What is the difference between select_for_update(nowait=True) and select_for_update(skip_locked=True)?",
        61,
        "Both options modify how PostgreSQL handles row-lock contention.\n\nnowait=True: Raise an error immediately if a selected row cannot be locked.\n\nskip_locked=True: Skip rows currently locked by other transactions.\n\nExample of claiming jobs:\n\n\n\n\n\nfrom django.db import transactionwith transaction.atomic():    jobs = list(\n  Job.objects        .select_for_update(skip_locked=True)        .filter(status=\"\npending\")        .order_by(\"id\")[:10]    )    job_ids = [job.id for job in jobs]\n   Job.objects.filter(        id__in=job_ids    ).update(status=\"processing\")\n\nAfter committing, workers process the claimed jobs.\n\nMultiple workers can claim different rows without waiting for the same locked\njobs.\n\nImportant: skip_locked produces an intentionally inconsistent view and is\nappropriate for queue-like workloads, not general-purpose consistent reads.\n\nYou also need recovery for jobs abandoned after worker crashes.",
        [
          [
            "text",
            "Both options modify how PostgreSQL handles row-lock contention."
          ],
          [
            "text",
            "nowait=True: Raise an error immediately if a selected row cannot be locked."
          ],
          [
            "text",
            "skip_locked=True: Skip rows currently locked by other transactions."
          ],
          [
            "text",
            "Example of claiming jobs:"
          ],
          [
            "code",
            "from django.db import transaction\nwith transaction.atomic():\n    jobs = list(\n        Job.objects\n        .select_for_update(skip_locked=True)\n        .filter(status=\"pending\")\n        .order_by(\"id\")[:10]\n    )\n    job_ids = [job.id for job in jobs]\n    Job.objects.filter(\n        id__in=job_ids\n    ).update(status=\"processing\")"
          ],
          [
            "text",
            "After committing, workers process the claimed jobs."
          ],
          [
            "text",
            "Multiple workers can claim different rows without waiting for the same locked jobs."
          ],
          [
            "text",
            "Important: skip_locked produces an intentionally inconsistent view and is appropriate for queue-like workloads, not general-purpose consistent reads."
          ],
          [
            "text",
            "You also need recovery for jobs abandoned after worker crashes."
          ]
        ]
      ],
      [
        "128. What happens when you call len(queryset), queryset.count(), and queryset.exists()?",
        62,
        "Consider:\nqs = Order.objects.filter(status=\"pending\")\n\nlen(qs)\n\nEvaluates the QuerySet and loads matching model objects into its result cache.\nqs.count()\n\nUsually executes SELECT COUNT(*) if the QuerySet has not already been evaluated.\nqs.exists()\n\nUsually executes a minimal existence query, often with a limit of one row.\n\n Operation                                    Typical use\n\n len(qs)                                      You need the objects and their count\n\n qs.count()                                   You only need the number of rows\n\n qs.exists()                                  You only need to know whether any row exists\n\n\nInterview trap: If you will iterate over all records anyway, calling exists() first\ncan add an unnecessary query.",
        [
          [
            "text",
            "Consider:"
          ],
          [
            "code",
            "qs = Order.objects.filter(status=\"pending\")\nlen(qs)"
          ],
          [
            "text",
            "Evaluates the QuerySet and loads matching model objects into its result cache."
          ],
          [
            "code",
            "qs.count()"
          ],
          [
            "text",
            "Usually executes SELECT COUNT(*) if the QuerySet has not already been evaluated."
          ],
          [
            "text",
            "qs.exists()"
          ],
          [
            "text",
            "Usually executes a minimal existence query, often with a limit of one row."
          ],
          [
            "table",
            [
              [
                "Operation",
                "Typical use"
              ],
              [
                "len(qs)",
                "You need the objects and their count"
              ],
              [
                "qs.count()",
                "You only need the number of rows"
              ],
              [
                "qs.exists()",
                "You only need to know whether any row exists"
              ]
            ]
          ],
          [
            "text",
            "Interview trap: If you will iterate over all records anyway, calling exists() first can add an unnecessary query."
          ]
        ]
      ],
      [
        "129. How would you debug a Django endpoint executing 500 SQL queries?",
        62,
        "I would first reproduce the issue and measure query counts.\n\nTools include Django Debug Toolbar, Django query logging, APM tracing, and\ndjango.test.utils.CaptureQueriesContext.\n\nThen I'd classify the queries.\n\nFor example:\n\n\n\n\norders = Order.objects.all()for order in orders:          print(order.customer.name)\n\nThis is a likely N+1 problem.\n\nFix:\norders = Order.objects.select_related(          \"customer\")\n\nFor reverse relationships:\norders = Order.objects.prefetch_related(          \"items\")\n\nI would also inspect nested serializers, signals, loops containing .get(), and\nrepeated queries for identical data.\n\nInterview takeaway: Reducing query count is useful, but the real objective is\nreducing total latency and database load. One expensive query can be worse than\nseveral efficient queries.",
        [
          [
            "text",
            "I would first reproduce the issue and measure query counts."
          ],
          [
            "text",
            "Tools include Django Debug Toolbar, Django query logging, APM tracing, and django.test.utils.CaptureQueriesContext."
          ],
          [
            "text",
            "Then I'd classify the queries."
          ],
          [
            "text",
            "For example:"
          ],
          [
            "code",
            "orders = Order.objects.all()\nfor order in orders:\n    print(order.customer.name)"
          ],
          [
            "text",
            "This is a likely N+1 problem."
          ],
          [
            "text",
            "Fix:"
          ],
          [
            "code",
            "orders = Order.objects.select_related(\n    \"customer\")"
          ],
          [
            "text",
            "For reverse relationships:"
          ],
          [
            "code",
            "orders = Order.objects.prefetch_related(\n    \"items\")"
          ],
          [
            "text",
            "I would also inspect nested serializers, signals, loops containing .get(), and repeated queries for identical data."
          ],
          [
            "text",
            "Interview takeaway: Reducing query count is useful, but the real objective is reducing total latency and database load. One expensive query can be worse than several efficient queries."
          ]
        ]
      ],
      [
        "130. What are Django Subquery, OuterRef, and Exists expressions?",
        63,
        "These let you express correlated subqueries directly in SQL through Django ORM.\n\nSuppose you want to annotate each customer with their latest order amount.\nfrom django.db.models import OuterRef, Subquerylatest_order = (    Order.objects\n   .filter(customer_id=OuterRef(\"pk\"))    .order_by(\"-created_at\"))customers = Cu\nstomer.objects.annotate(    latest_amount=Subquery(        latest_order.values(\"t\notal_price\")[:1]    ))\n\nOuterRef(\"pk\") references the outer customer query.\n\nSubquery() embeds the nested query.\n\nExists() evaluates whether a matching record exists.\n\nfrom django.db.models import Existscustomers = Customer.objects.annotate(    has_\norders=Exists(        Order.objects.filter(            customer_id=OuterRef(\"pk\")\n        )    ))\n\nThis can avoid fetching large datasets into Python just to compute relationships.",
        [
          [
            "text",
            "These let you express correlated subqueries directly in SQL through Django ORM."
          ],
          [
            "text",
            "Suppose you want to annotate each customer with their latest order amount."
          ],
          [
            "code",
            "from django.db.models import OuterRef, Subquery\nlatest_order = (\n    Order.objects\n    .filter(customer_id=OuterRef(\"pk\"))\n    .order_by(\"-created_at\"))\ncustomers = Customer.objects.annotate(\n    latest_amount=Subquery(\n        latest_order.values(\"total_price\")[:1]\n    ))"
          ],
          [
            "text",
            "OuterRef(\"pk\") references the outer customer query."
          ],
          [
            "text",
            "Subquery() embeds the nested query."
          ],
          [
            "text",
            "Exists() evaluates whether a matching record exists."
          ],
          [
            "code",
            "from django.db.models import Exists\ncustomers = Customer.objects.annotate(\n    has_orders=Exists(\n        Order.objects.filter(\n            customer_id=OuterRef(\"pk\")\n        )\n    ))"
          ],
          [
            "text",
            "This can avoid fetching large datasets into Python just to compute relationships."
          ]
        ]
      ],
      [
        "131. What is the difference between annotate() and aggregate()?",
        63,
        "annotate() adds computed values to individual results or groups.\n\nfrom django.db.models import Countcustomers = Customer.objects.annotate(          order\n_count=Count(\"orders\"))\n\nEach customer gets an order_count attribute.\n\naggregate() returns a summary dictionary.\n\nfrom django.db.models import Sumresult = Order.objects.aggregate(          total_revenu\ne=Sum(\"total_price\"))\n\nExample result:\n{\"total_revenue\": 250000}\n\n\n\n\nInterview takeaway: annotate() enriches QuerySet rows, while aggregate()\ncomputes overall summary values.",
        [
          [
            "text",
            "annotate() adds computed values to individual results or groups."
          ],
          [
            "code",
            "from django.db.models import Count\ncustomers = Customer.objects.annotate(\n    order_count=Count(\"orders\"))"
          ],
          [
            "text",
            "Each customer gets an order_count attribute."
          ],
          [
            "text",
            "aggregate() returns a summary dictionary."
          ],
          [
            "code",
            "from django.db.models import Sum\nresult = Order.objects.aggregate(\n    total_revenue=Sum(\"total_price\"))"
          ],
          [
            "text",
            "Example result:"
          ],
          [
            "code",
            "{\"total_revenue\": 250000}"
          ],
          [
            "text",
            "Interview takeaway: annotate() enriches QuerySet rows, while aggregate() computes overall summary values."
          ]
        ]
      ],
      [
        "132. How does Django handle concurrent requests across Gunicorn workers?",
        64,
        "Gunicorn typically runs multiple worker processes.\n\nEach worker has separate process memory, so ordinary Python global variables\nare not shared across workers.\n\nFor example:\ncounter = 0def increment(request):     global counter    counter += 1\n\nThis is unsafe as a global counter.\n\nDifferent workers maintain independent copies, and threads may introduce\nadditional races.\n\nCorrect approach: Use PostgreSQL, Redis, or another shared system.\n\nFor critical counters, use atomic database operations.\n\nAlso understand that Gunicorn worker types affect concurrency: sync workers,\nthreaded workers, and ASGI-compatible workers behave differently.",
        [
          [
            "text",
            "Gunicorn typically runs multiple worker processes."
          ],
          [
            "text",
            "Each worker has separate process memory, so ordinary Python global variables are not shared across workers."
          ],
          [
            "text",
            "For example:"
          ],
          [
            "code",
            "counter = 0\n\ndef increment(request):\n    global counter\n    counter += 1"
          ],
          [
            "text",
            "This is unsafe as a global counter."
          ],
          [
            "text",
            "Different workers maintain independent copies, and threads may introduce additional races."
          ],
          [
            "text",
            "Correct approach: Use PostgreSQL, Redis, or another shared system."
          ],
          [
            "text",
            "For critical counters, use atomic database operations."
          ],
          [
            "text",
            "Also understand that Gunicorn worker types affect concurrency: sync workers, threaded workers, and ASGI-compatible workers behave differently."
          ]
        ]
      ],
      [
        "133. What happens if Django middleware raises an exception?",
        64,
        "Django converts many exceptions into HTTP error responses through its\nexception-handling machinery.\n\nCommon cases include:\n\n• Http404 → 404 response.\n\n• PermissionDenied → 403 response.\n\n• Unhandled exception → 500 response.\n\nThe exact behavior depends on exception type, settings, middleware structure,\nand configured error handlers.\n\nMiddleware ordering matters because request processing occurs in configured\norder, while response processing unwinds in reverse order.\n\nInterview detail: Middleware can return a response early, preventing later\nmiddleware and the view from executing.",
        [
          [
            "text",
            "Django converts many exceptions into HTTP error responses through its exception-handling machinery."
          ],
          [
            "text",
            "Common cases include:"
          ],
          [
            "text",
            "• Http404 → 404 response."
          ],
          [
            "text",
            "• PermissionDenied → 403 response."
          ],
          [
            "text",
            "• Unhandled exception → 500 response."
          ],
          [
            "text",
            "The exact behavior depends on exception type, settings, middleware structure, and configured error handlers."
          ],
          [
            "text",
            "Middleware ordering matters because request processing occurs in configured order, while response processing unwinds in reverse order."
          ],
          [
            "text",
            "Interview detail: Middleware can return a response early, preventing later middleware and the view from executing."
          ]
        ]
      ],
      [
        "134. What is the difference between Django's synchronous and asynchronous views?",
        64,
        "A synchronous view uses def.\ndef get_orders(request):     return JsonResponse({\"status\": \"ok\"})\n\n\n\n\n\nAn asynchronous view uses async def.\nimport asyncioasync def get_orders(request):     await asyncio.sleep(1)      return\nJsonResponse({\"status\": \"ok\"})\n\nAsync views are useful for overlapping independent I/O operations.\n\nHowever, blocking calls inside an async view can block the event loop.\n\nFor synchronous functions:\nfrom asgiref.sync import sync_to_asyncresult = await sync_to_async(       blocking_f\nunction)()\n\nDjango supports asynchronous ORM methods for many operations, but not every\nORM feature is async-compatible. Transactional workflows may still need\nsynchronous functions executed through an appropriate adapter.\n\nInterview takeaway: Async improves concurrency for suitable I/O workloads; it\ndoes not automatically improve CPU-bound performance.",
        [
          [
            "text",
            "A synchronous view uses def."
          ],
          [
            "code",
            "def get_orders(request):\n    return JsonResponse({\"status\": \"ok\"})"
          ],
          [
            "text",
            "An asynchronous view uses async def."
          ],
          [
            "code",
            "import asyncio\n\nasync def get_orders(request):\n    await asyncio.sleep(1)\n    return JsonResponse({\"status\": \"ok\"})"
          ],
          [
            "text",
            "Async views are useful for overlapping independent I/O operations."
          ],
          [
            "text",
            "However, blocking calls inside an async view can block the event loop."
          ],
          [
            "text",
            "For synchronous functions:"
          ],
          [
            "code",
            "from asgiref.sync import sync_to_async\nresult = await sync_to_async(\n    blocking_function)()"
          ],
          [
            "text",
            "Django supports asynchronous ORM methods for many operations, but not every ORM feature is async-compatible. Transactional workflows may still need synchronous functions executed through an appropriate adapter."
          ],
          [
            "text",
            "Interview takeaway: Async improves concurrency for suitable I/O workloads; it does not automatically improve CPU-bound performance."
          ]
        ]
      ],
      [
        "135. How would you implement soft deletion in Django?",
        65,
        "Soft deletion marks a record as deleted instead of physically removing it.\nclass ActiveManager(models.Manager):    def get_queryset(self):        return sup\ner().get_queryset().filter(            deleted_at__isnull=True        )class Prod\nuct(models.Model):    deleted_at = models.DateTimeField(        null=True,\n blank=True    )    objects = ActiveManager()    all_objects = models.Manager()\n\nDeletion becomes:\nfrom django.utils import timezoneproduct.deleted_at = timezone.now()product.save(\nupdate_fields=[\"deleted_at\"])\n\nProduction considerations:\n\n• Unique constraints may need conditional uniqueness.\n\n• Related objects may need coordinated soft deletion.\n\n• Queries must consistently exclude deleted records.\n\n• Restoration may conflict with records created afterward.\n\nFor PostgreSQL, conditional unique constraints are useful.",
        [
          [
            "text",
            "Soft deletion marks a record as deleted instead of physically removing it."
          ],
          [
            "code",
            "class ActiveManager(models.Manager):\n    def get_queryset(self):\n        return super().get_queryset().filter(\n            deleted_at__isnull=True\n        )\n\nclass Product(models.Model):\n    deleted_at = models.DateTimeField(\n        null=True,\n        blank=True\n    )\n    objects = ActiveManager()\n    all_objects = models.Manager()"
          ],
          [
            "text",
            "Deletion becomes:"
          ],
          [
            "code",
            "from django.utils import timezone\nproduct.deleted_at = timezone.now()\nproduct.save(update_fields=[\"deleted_at\"])"
          ],
          [
            "text",
            "Production considerations:"
          ],
          [
            "text",
            "• Unique constraints may need conditional uniqueness."
          ],
          [
            "text",
            "• Related objects may need coordinated soft deletion."
          ],
          [
            "text",
            "• Queries must consistently exclude deleted records."
          ],
          [
            "text",
            "• Restoration may conflict with records created afterward."
          ],
          [
            "text",
            "For PostgreSQL, conditional unique constraints are useful."
          ]
        ]
      ],
      [
        "136. How would you implement audit logging in Django?",
        65,
        "Audit logging records who changed data, what changed, and when.\n\nA basic model:\nclass AuditLog(models.Model):    actor = models.ForeignKey(         settings.AUTH_\nUSER_MODEL,        null=True,        on_delete=models.SET_NULL    )     action = m\nodels.CharField(max_length=50)    object_id = models.CharField(max_length=100)\n changes = models.JSONField()    created_at = models.DateTimeField(         auto_n\now_add=True    )\n\n\n\n\n\nExample audit record:\n{\n    \"action\": \"ORDER_STATUS_CHANGED\",\n    \"object_id\": \"123\",\n    \"changes\": {\n      \"status\": {\n        \"old\": \"pending\",\n        \"new\": \"shipped\"\n      }\n    }\n}\n\nFor critical audit trails, record the business change and audit event in the same\ntransaction.\n\nDo not rely only on model signals, because bulk updates bypass normal model save\nsignals.\n\nAvoid recording passwords, tokens, and sensitive fields unnecessarily.",
        [
          [
            "text",
            "Audit logging records who changed data, what changed, and when."
          ],
          [
            "text",
            "A basic model:"
          ],
          [
            "code",
            "class AuditLog(models.Model):\n    actor = models.ForeignKey(\n        settings.AUTH_USER_MODEL,\n        null=True,\n        on_delete=models.SET_NULL\n    )\n    action = models.CharField(max_length=50)\n    object_id = models.CharField(max_length=100)\n    changes = models.JSONField()\n    created_at = models.DateTimeField(\n        auto_now_add=True\n    )"
          ],
          [
            "text",
            "Example audit record:"
          ],
          [
            "code",
            "{\n  \"action\": \"ORDER_STATUS_CHANGED\",\n  \"object_id\": \"123\",\n  \"changes\": {\n    \"status\": {\n      \"old\": \"pending\",\n      \"new\": \"shipped\"\n    }\n  }\n}"
          ],
          [
            "text",
            "For critical audit trails, record the business change and audit event in the same transaction."
          ],
          [
            "text",
            "Do not rely only on model signals, because bulk updates bypass normal model save signals."
          ],
          [
            "text",
            "Avoid recording passwords, tokens, and sensitive fields unnecessarily."
          ]
        ]
      ],
      [
        "137. How would you implement a multi-tenant Django application securely?",
        66,
        "In a shared-database design, each tenant-owned record contains a tenant\nidentifier.\nclass Order(models.Model):      tenant = models.ForeignKey(        Tenant,           o\nn_delete=models.PROTECT    )      reference = models.CharField(max_length=100)\n\nEvery query must be scoped to the authenticated tenant.\ndef get_queryset(self):      return Order.objects.filter(        tenant=self.reques\nt.user.tenant    )\n\nSecurity requirements:\n\n1. Never trust an arbitrary client-provided tenant ID.\n\n2. Validate tenant membership and permissions.\n\n3. Scope foreign-key lookups and nested serializers.\n\n4. Use tenant-aware unique constraints.\n\n5. Consider PostgreSQL row-level security as defense in depth.\n\n6. Test cross-tenant access attempts.\n\nA common vulnerability is filtering list endpoints correctly but forgetting tenant\nisolation in detail or update endpoints.",
        [
          [
            "text",
            "In a shared-database design, each tenant-owned record contains a tenant identifier."
          ],
          [
            "code",
            "class Order(models.Model):\n    tenant = models.ForeignKey(\n        Tenant,\n        on_delete=models.PROTECT\n    )\n    reference = models.CharField(max_length=100)"
          ],
          [
            "text",
            "Every query must be scoped to the authenticated tenant."
          ],
          [
            "code",
            "def get_queryset(self):\n    return Order.objects.filter(\n        tenant=self.request.user.tenant\n    )"
          ],
          [
            "text",
            "Security requirements:"
          ],
          [
            "text",
            "1. Never trust an arbitrary client-provided tenant ID."
          ],
          [
            "text",
            "2. Validate tenant membership and permissions."
          ],
          [
            "text",
            "3. Scope foreign-key lookups and nested serializers."
          ],
          [
            "text",
            "4. Use tenant-aware unique constraints."
          ],
          [
            "text",
            "5. Consider PostgreSQL row-level security as defense in depth."
          ],
          [
            "text",
            "6. Test cross-tenant access attempts."
          ],
          [
            "text",
            "A common vulnerability is filtering list endpoints correctly but forgetting tenant isolation in detail or update endpoints."
          ]
        ]
      ],
      [
        "138. How do you handle large file uploads in Django without exhausting memory?",
        67,
        "Django uses upload handlers that can store larger uploads in temporary files\nrather than entirely in memory.\n\nFor large files, process chunks:\ndef upload_file(request):    uploaded = request.FILES[\"file\"]    with open(\"/tmp/\nupload.bin\", \"wb\") as destination:        for chunk in uploaded.chunks():\n    destination.write(chunk)\n\nFor cloud-based systems, a better design may be:\n\n1. Client requests an upload URL.\n\n2. Backend generates a short-lived S3 presigned URL.\n\n3. Client uploads directly to S3.\n\n4. Backend verifies the uploaded object.\n\n5. A background worker processes the file.\n\nThis reduces application-server bandwidth and memory pressure.\n\nUse file-size limits, content validation, safe filenames, malware scanning where\nappropriate, and access controls.",
        [
          [
            "text",
            "Django uses upload handlers that can store larger uploads in temporary files rather than entirely in memory."
          ],
          [
            "text",
            "For large files, process chunks:"
          ],
          [
            "code",
            "def upload_file(request):\n    uploaded = request.FILES[\"file\"]\n    with open(\"/tmp/upload.bin\", \"wb\") as destination:\n        for chunk in uploaded.chunks():\n            destination.write(chunk)"
          ],
          [
            "text",
            "For cloud-based systems, a better design may be:"
          ],
          [
            "text",
            "1. Client requests an upload URL."
          ],
          [
            "text",
            "2. Backend generates a short-lived S3 presigned URL."
          ],
          [
            "text",
            "3. Client uploads directly to S3."
          ],
          [
            "text",
            "4. Backend verifies the uploaded object."
          ],
          [
            "text",
            "5. A background worker processes the file."
          ],
          [
            "text",
            "This reduces application-server bandwidth and memory pressure."
          ],
          [
            "text",
            "Use file-size limits, content validation, safe filenames, malware scanning where appropriate, and access controls."
          ]
        ]
      ],
      [
        "139. How would you implement zero-downtime Django migrations on a table containing 50 million rows?",
        67,
        "I would use an expand → backfill → switch → contract approach.\n\nSuppose we need to add a required column.\n\nPhase 1: Add a nullable column using a backward-compatible migration.\n\nPhase 2: Deploy application code that supports both old and new schemas.\n\nPhase 3: Backfill existing rows in controlled batches, monitoring database load\nand replication lag.\n\nPhase 4: Add constraints safely, using database-supported low-lock techniques\nwhere possible.\n\nPhase 5: Switch application reads and writes to the new schema.\n\nPhase 6: Remove obsolete columns in a later deployment.\n\nFor PostgreSQL indexes:\nCREATE INDEX CONCURRENTLY\nidx_orders_reference\nON orders(reference);\n\nCREATE INDEX CONCURRENTLY cannot run inside a normal transaction block, so Django\nmigrations using it must be configured appropriately.\n\n\n\nInterview takeaway: Avoid long locks, large single-transaction backfills, and\nschema changes that break older application versions during rolling deployments.",
        [
          [
            "text",
            "I would use an expand → backfill → switch → contract approach."
          ],
          [
            "text",
            "Suppose we need to add a required column."
          ],
          [
            "text",
            "Phase 1: Add a nullable column using a backward-compatible migration."
          ],
          [
            "text",
            "Phase 2: Deploy application code that supports both old and new schemas."
          ],
          [
            "text",
            "Phase 3: Backfill existing rows in controlled batches, monitoring database load and replication lag."
          ],
          [
            "text",
            "Phase 4: Add constraints safely, using database-supported low-lock techniques where possible."
          ],
          [
            "text",
            "Phase 5: Switch application reads and writes to the new schema."
          ],
          [
            "text",
            "Phase 6: Remove obsolete columns in a later deployment."
          ],
          [
            "text",
            "For PostgreSQL indexes:"
          ],
          [
            "code",
            "CREATE INDEX CONCURRENTLY\nidx_orders_reference\nON orders(reference);"
          ],
          [
            "text",
            "CREATE INDEX CONCURRENTLY cannot run inside a normal transaction block, so Django migrations using it must be configured appropriately."
          ],
          [
            "text",
            "Interview takeaway: Avoid long locks, large single-transaction backfills, and schema changes that break older application versions during rolling deployments."
          ]
        ]
      ],
      [
        "140. How would you investigate memory leaks in a long-running Django/Gunicorn application?",
        68,
        "First, I would distinguish a true memory leak from expected caching, Python\nmemory allocator behavior, and workload-dependent memory growth.\n\nI would monitor memory per worker over time and correlate growth with\nendpoints.\n\nTools include:\n\n• tracemalloc\n\n• memray\n\n• objgraph\n\n• Process-level RSS monitoring\n\n• APM memory profiling\n\nCommon causes:\n\n• Loading huge QuerySets into memory.\n\n• Retaining references in global caches.\n\n• Large JSON serialization.\n\n• Unbounded in-memory queues.\n\n• Reading entire files instead of streaming.\n\n• Background tasks retaining objects.\n\nFor large QuerySets:\nfor order in Order.objects.iterator(       chunk_size=2000):   process(order)\n\nGunicorn's max_requests can periodically recycle workers as a mitigation, but it\ndoes not fix the underlying leak.",
        [
          [
            "text",
            "First, I would distinguish a true memory leak from expected caching, Python memory allocator behavior, and workload-dependent memory growth."
          ],
          [
            "text",
            "I would monitor memory per worker over time and correlate growth with endpoints."
          ],
          [
            "text",
            "Tools include:"
          ],
          [
            "text",
            "• tracemalloc"
          ],
          [
            "text",
            "• memray"
          ],
          [
            "text",
            "• objgraph"
          ],
          [
            "text",
            "• Process-level RSS monitoring"
          ],
          [
            "text",
            "• APM memory profiling"
          ],
          [
            "text",
            "Common causes:"
          ],
          [
            "text",
            "• Loading huge QuerySets into memory."
          ],
          [
            "text",
            "• Retaining references in global caches."
          ],
          [
            "text",
            "• Large JSON serialization."
          ],
          [
            "text",
            "• Unbounded in-memory queues."
          ],
          [
            "text",
            "• Reading entire files instead of streaming."
          ],
          [
            "text",
            "• Background tasks retaining objects."
          ],
          [
            "text",
            "For large QuerySets:"
          ],
          [
            "code",
            "for order in Order.objects.iterator(\n    chunk_size=2000):\n    process(order)"
          ],
          [
            "text",
            "Gunicorn's max_requests can periodically recycle workers as a mitigation, but it does not fix the underlying leak."
          ]
        ]
      ]
    ]
  },
  {
    "id": "advanced-drf",
    "title": "Advanced Django REST Framework",
    "page": 69,
    "questions": [
      [
        "141. Explain the complete DRF request lifecycle.",
        69,
        "A DRF request generally follows this flow:\n\nImportant details:\n\n• Django middleware runs outside DRF's view processing.\n\n• DRF wraps the Django request in a DRF Request.\n\n• Authentication, permissions, and throttling occur during initial view processing.\n\n• Request-body parsing is generally lazy and occurs when request.data is\naccessed.\n\n• The view performs business logic.\n\n• The response is finalized and rendered.\n\n• Django response middleware processes the outgoing response.\n\nInterview takeaway: Understanding the lifecycle helps debug permission\nfailures, parser errors, middleware behavior, and unexpected response formats.",
        [
          [
            "text",
            "A DRF request generally follows this flow:"
          ],
          [
            "flow",
            "Django middleware → DRF Request → Authentication → Permissions → Throttling → View → Response rendering → Django response middleware"
          ],
          [
            "text",
            "Important details:"
          ],
          [
            "text",
            "• Django middleware runs outside DRF's view processing."
          ],
          [
            "text",
            "• DRF wraps the Django request in a DRF Request."
          ],
          [
            "text",
            "• Authentication, permissions, and throttling occur during initial view processing."
          ],
          [
            "text",
            "• Request-body parsing is generally lazy and occurs when request.data is accessed."
          ],
          [
            "text",
            "• The view performs business logic."
          ],
          [
            "text",
            "• The response is finalized and rendered."
          ],
          [
            "text",
            "• Django response middleware processes the outgoing response."
          ],
          [
            "text",
            "Interview takeaway: Understanding the lifecycle helps debug permission failures, parser errors, middleware behavior, and unexpected response formats."
          ]
        ]
      ],
      [
        "142. What is the difference between get_queryset() and the queryset attribute?",
        69,
        "The queryset attribute defines a default QuerySet for a generic view.\n\nget_queryset() returns the QuerySet used for a specific request and can apply\ndynamic filtering.\nclass OrderViewSet(ModelViewSet):    serializer_class = OrderSerializer    def ge\nt_queryset(self):        return Order.objects.filter(            user=self.reques\nt.user        )\n\nWhy use get_queryset()?\n\n• User-specific filtering.\n\n• Tenant isolation.\n\n• Query optimization.\n\n• Different query behavior for different actions.\n\nAvoid evaluating and reusing a class-level QuerySet directly because evaluated\nQuerySets can cache results across requests.",
        [
          [
            "text",
            "The queryset attribute defines a default QuerySet for a generic view."
          ],
          [
            "text",
            "get_queryset() returns the QuerySet used for a specific request and can apply dynamic filtering."
          ],
          [
            "code",
            "class OrderViewSet(ModelViewSet):\n    serializer_class = OrderSerializer\n    def get_queryset(self):\n        return Order.objects.filter(\n            user=self.request.user\n        )"
          ],
          [
            "text",
            "Why use get_queryset()?"
          ],
          [
            "text",
            "• User-specific filtering."
          ],
          [
            "text",
            "• Tenant isolation."
          ],
          [
            "text",
            "• Query optimization."
          ],
          [
            "text",
            "• Different query behavior for different actions."
          ],
          [
            "text",
            "Avoid evaluating and reusing a class-level QuerySet directly because evaluated QuerySets can cache results across requests."
          ]
        ]
      ],
      [
        "143. What is the difference between get_serializer_class() and get_serializer()?",
        70,
        "get_serializer_class() chooses which serializer class to use.\n\nget_serializer() creates a serializer instance and supplies context such as the\nrequest and view.\n\nExample:\nclass OrderViewSet(ModelViewSet):    queryset = Order.objects.all()    def get_se\nrializer_class(self):        if self.action == \"list\":            return OrderLis\ntSerializer        if self.action == \"create\":            return OrderCreateSeria\nlizer        return OrderDetailSerializer\n\nUse separate serializers when different actions need different fields or validation\nrules.",
        [
          [
            "text",
            "get_serializer_class() chooses which serializer class to use."
          ],
          [
            "text",
            "get_serializer() creates a serializer instance and supplies context such as the request and view."
          ],
          [
            "text",
            "Example:"
          ],
          [
            "code",
            "class OrderViewSet(ModelViewSet):\n    queryset = Order.objects.all()\n    def get_serializer_class(self):\n        if self.action == \"list\":\n            return OrderListSerializer\n        if self.action == \"create\":\n            return OrderCreateSerializer\n        return OrderDetailSerializer"
          ],
          [
            "text",
            "Use separate serializers when different actions need different fields or validation rules."
          ]
        ]
      ],
      [
        "144. What happens internally when serializer.is_valid() is called?",
        70,
        "Suppose:\nserializer = OrderSerializer(data=request.data)serializer.is_valid(raise_exceptio\nn=True)\n\nDRF broadly performs:\n\n1. Checks the supplied input.\n\n2. Converts primitive values into internal Python representations.\n\n3. Validates individual fields.\n\n4. Runs field-specific validate_<field>() methods.\n\n5. Runs object-level validate().\n\n6. Populates validated_data or errors.\n\nExample:\nclass OrderSerializer(serializers.Serializer):    quantity = serializers.IntegerF\nield(min_value=1)    def validate_quantity(self, value):        if value > 100:\n          raise serializers.ValidationError(                \"Maximum quantity is\n100\"            )        return value\n\nImportant: is_valid() does not automatically save the object. You must call\nserializer.save() after successful validation.",
        [
          [
            "text",
            "Suppose:"
          ],
          [
            "code",
            "serializer = OrderSerializer(data=request.data)\nserializer.is_valid(raise_exception=True)"
          ],
          [
            "text",
            "DRF broadly performs:"
          ],
          [
            "text",
            "1. Checks the supplied input."
          ],
          [
            "text",
            "2. Converts primitive values into internal Python representations."
          ],
          [
            "text",
            "3. Validates individual fields."
          ],
          [
            "text",
            "4. Runs field-specific validate_<field>() methods."
          ],
          [
            "text",
            "5. Runs object-level validate()."
          ],
          [
            "text",
            "6. Populates validated_data or errors."
          ],
          [
            "text",
            "Example:"
          ],
          [
            "code",
            "class OrderSerializer(serializers.Serializer):\n    quantity = serializers.IntegerField(min_value=1)\n    def validate_quantity(self, value):\n        if value > 100:\n            raise serializers.ValidationError(\n                \"Maximum quantity is 100\"\n            )\n        return value"
          ],
          [
            "text",
            "Important: is_valid() does not automatically save the object. You must call serializer.save() after successful validation."
          ]
        ]
      ],
      [
        "145. What is the difference between serializer.data, serializer.validated_data, and serializer.initial_data?",
        70,
        "Attribute                                  Meaning\n\n    initial_data                               Raw input supplied to the serializer\n\n    validated_data                             Successfully validated internal values\n\n    data                                       Serialized output representation\n\n\nExample:\nserializer = OrderSerializer(    data={\"quantity\": \"5\"})print(serializer.initial_\ndata)# {\"quantity\": \"5\"}serializer.is_valid(raise_exception=True)print(serializer\n.validated_data)# {\"quantity\": 5}print(serializer.data)# {\"quantity\": 5}\n\nImportant: After passing data=, call is_valid() before accessing validated_data or\ndata.\n\nFor writable serializers, access validated_data when implementing business logic\nand use serializer.save() for persistence.",
        [
          [
            "table",
            [
              [
                "Attribute",
                "Meaning"
              ],
              [
                "initial_data",
                "Raw input supplied to the serializer"
              ],
              [
                "validated_data",
                "Successfully validated internal values"
              ],
              [
                "data",
                "Serialized output representation"
              ]
            ]
          ],
          [
            "text",
            "Example:"
          ],
          [
            "code",
            "serializer = OrderSerializer(\n    data={\"quantity\": \"5\"})\nprint(serializer.initial_data)\n# {\"quantity\": \"5\"}\nserializer.is_valid(raise_exception=True)\nprint(serializer.validated_data)\n# {\"quantity\": 5}\nprint(serializer.data)\n# {\"quantity\": 5}"
          ],
          [
            "text",
            "Important: After passing data=, call is_valid() before accessing validated_data or data."
          ],
          [
            "text",
            "For writable serializers, access validated_data when implementing business logic and use serializer.save() for persistence."
          ]
        ]
      ],
      [
        "146. How would you implement nested writes in DRF?",
        71,
        "Suppose an API creates an order with multiple items.\n\nRequest:\n{\n    \"customer_id\": 10,\n    \"items\": [\n      {\"product_id\": 1, \"quantity\": 2},\n      {\"product_id\": 2, \"quantity\": 1}\n    ]\n}\n\nA writable nested serializer can implement an explicit create() method.\nfrom django.db import transactionclass OrderSerializer(serializers.ModelSerialize\nr):     items = OrderItemSerializer(many=True)    class Meta:         model = Order\n         fields = [\"customer\", \"items\"]    @transaction.atomic     def create(self,\n  validated_data):        items_data = validated_data.pop(\"items\")         order =\nOrder.objects.create(**validated_data)         OrderItem.objects.bulk_create([\n         OrderItem(order=order, **item)            for item in items_data         ]\n)         return order\n\nIf creating any item fails, the transaction rolls back.\n\nProduction considerations: Validate product ownership, price integrity,\ninventory availability, and duplicate items. Never trust client-supplied prices\nwithout server-side verification.",
        [
          [
            "text",
            "Suppose an API creates an order with multiple items."
          ],
          [
            "text",
            "Request:"
          ],
          [
            "code",
            "{\n  \"customer_id\": 10,\n  \"items\": [\n    {\"product_id\": 1, \"quantity\": 2},\n    {\"product_id\": 2, \"quantity\": 1}\n  ]\n}"
          ],
          [
            "text",
            "A writable nested serializer can implement an explicit create() method."
          ],
          [
            "code",
            "from django.db import transaction\n\nclass OrderSerializer(serializers.ModelSerializer):\n    items = OrderItemSerializer(many=True)\n    class Meta:\n        model = Order\n        fields = [\"customer\", \"items\"]\n    @transaction.atomic\n    def create(self, validated_data):\n        items_data = validated_data.pop(\"items\")\n        order = Order.objects.create(**validated_data)\n        OrderItem.objects.bulk_create([\n            OrderItem(order=order, **item)\n            for item in items_data\n        ])\n        return order"
          ],
          [
            "text",
            "If creating any item fails, the transaction rolls back."
          ],
          [
            "text",
            "Production considerations: Validate product ownership, price integrity, inventory availability, and duplicate items. Never trust client-supplied prices without server-side verification."
          ]
        ]
      ],
      [
        "147. How do you prevent mass-assignment vulnerabilities in DRF serializers?",
        71,
        "Mass assignment occurs when a client can set fields that should be controlled by\nthe server.\n\n\n\n\nFor example, a malicious client submits:\n{\n    \"product_id\": 10,\n    \"quantity\": 2,\n    \"is_admin\": true,\n    \"tenant_id\": 999\n}\n\nPrevent this by explicitly declaring writable fields.\nclass OrderSerializer(serializers.ModelSerializer):    class Meta:        model =\n Order        fields = [            \"id\",            \"product\",            \"quant\nity\",            \"created_at\"        ]        read_only_fields = [            \"id\n\",            \"created_at\"        ]\n\nSet server-controlled fields in the view:\ndef perform_create(self, serializer):    serializer.save(        user=self.reques\nt.user,        tenant=self.request.user.tenant    )\n\nAlways enforce authorization and business constraints independently of field\nvisibility.",
        [
          [
            "text",
            "Mass assignment occurs when a client can set fields that should be controlled by the server."
          ],
          [
            "text",
            "For example, a malicious client submits:"
          ],
          [
            "code",
            "{\n  \"product_id\": 10,\n  \"quantity\": 2,\n  \"is_admin\": true,\n  \"tenant_id\": 999\n}"
          ],
          [
            "text",
            "Prevent this by explicitly declaring writable fields."
          ],
          [
            "code",
            "class OrderSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = Order\n        fields = [\n            \"id\",\n            \"product\",\n            \"quantity\",\n            \"created_at\"\n        ]\n        read_only_fields = [\n            \"id\",\n            \"created_at\"\n        ]"
          ],
          [
            "text",
            "Set server-controlled fields in the view:"
          ],
          [
            "code",
            "def perform_create(self, serializer):\n    serializer.save(\n        user=self.request.user,\n        tenant=self.request.user.tenant\n    )"
          ],
          [
            "text",
            "Always enforce authorization and business constraints independently of field visibility."
          ]
        ]
      ],
      [
        "148. What happens if two PATCH requests update the same object simultaneously?",
        72,
        "A lost update can occur.\n\nExample:\n\n1. Request A reads version 5.\n\n2. Request B reads version 5.\n\n3. Request A updates the object.\n\n4. Request B updates it using stale data.\n\n5. Request A's changes may be overwritten.\n\nOne solution is optimistic locking.\nupdated = Order.objects.filter(    id=order_id,    version=expected_version).upda\nte(    status=new_status,    version=F(\"version\") + 1)if updated == 0:    return\nResponse(        {\"error\": \"Resource was modified\"},        status=409    )\n\nAnother approach uses HTTP ETags with conditional requests such as If-Match.\n\nFor ETag-based conditional updates, HTTP 412 Precondition Failed is commonly\nappropriate when the condition does not match.",
        [
          [
            "text",
            "A lost update can occur."
          ],
          [
            "text",
            "Example:"
          ],
          [
            "text",
            "1. Request A reads version 5."
          ],
          [
            "text",
            "2. Request B reads version 5."
          ],
          [
            "text",
            "3. Request A updates the object."
          ],
          [
            "text",
            "4. Request B updates it using stale data."
          ],
          [
            "text",
            "5. Request A's changes may be overwritten."
          ],
          [
            "text",
            "One solution is optimistic locking."
          ],
          [
            "code",
            "updated = Order.objects.filter(\n    id=order_id,\n    version=expected_version).update(\n    status=new_status,\n    version=F(\"version\") + 1)\nif updated == 0:\n    return Response(\n        {\"error\": \"Resource was modified\"},\n        status=409\n    )"
          ],
          [
            "text",
            "Another approach uses HTTP ETags with conditional requests such as If-Match."
          ],
          [
            "text",
            "For ETag-based conditional updates, HTTP 412 Precondition Failed is commonly appropriate when the condition does not match."
          ]
        ]
      ],
      [
        "149. How would you implement a bulk-create API for 10,000 records?",
        72,
        "I would avoid creating records one at a time.\n\n\n\n\n\nSteps:\n\n1. Validate request size and permissions.\n\n2. Validate records in bounded batches.\n\n3. Enforce uniqueness and business constraints.\n\n4. Use bulk_create() with an appropriate batch size.\n\n5. Define whether partial success is allowed.\n\n6. Return a structured result.\n\nExample:\nOrder.objects.bulk_create(       orders,    batch_size=1000)\n\nFor expensive operations, I would consider accepting the upload asynchronously\nand returning HTTP 202 with a job ID.\n\nImportant: Large bulk operations can still cause database locks, high memory\nusage, and long transactions. Batch size should be measured rather than assumed.",
        [
          [
            "text",
            "I would avoid creating records one at a time."
          ],
          [
            "text",
            "Steps:"
          ],
          [
            "text",
            "1. Validate request size and permissions."
          ],
          [
            "text",
            "2. Validate records in bounded batches."
          ],
          [
            "text",
            "3. Enforce uniqueness and business constraints."
          ],
          [
            "text",
            "4. Use bulk_create() with an appropriate batch size."
          ],
          [
            "text",
            "5. Define whether partial success is allowed."
          ],
          [
            "text",
            "6. Return a structured result."
          ],
          [
            "text",
            "Example:"
          ],
          [
            "code",
            "Order.objects.bulk_create(\n    orders,\n    batch_size=1000)"
          ],
          [
            "text",
            "For expensive operations, I would consider accepting the upload asynchronously and returning HTTP 202 with a job ID."
          ],
          [
            "text",
            "Important: Large bulk operations can still cause database locks, high memory usage, and long transactions. Batch size should be measured rather than assumed."
          ]
        ]
      ],
      [
        "150. How would you implement idempotency for a DRF POST endpoint?",
        73,
        "The client sends:\nPOST /api/orders/\nIdempotency-Key: abc-123\n\nThe server stores a record associated with the key, authenticated identity,\nendpoint, and request fingerprint.\n\nThe workflow is:\n\n1. Atomically reserve the idempotency key.\n\n2. Reject reuse of the key with a different payload.\n\n3. Process the business operation.\n\n4. Commit the result and completion state durably.\n\n5. Return the original response for subsequent retries.\n\nUse a database unique constraint for concurrency safety.\n\nImportant failure scenario: The server commits the order but crashes before\nresponding. A retry should retrieve the completed operation instead of creating a\nsecond order.\n\nFor external services, propagate a stable idempotency key or use reconciliation.",
        [
          [
            "text",
            "The client sends:"
          ],
          [
            "code",
            "POST /api/orders/\nIdempotency-Key: abc-123"
          ],
          [
            "text",
            "The server stores a record associated with the key, authenticated identity, endpoint, and request fingerprint."
          ],
          [
            "text",
            "The workflow is:"
          ],
          [
            "text",
            "1. Atomically reserve the idempotency key."
          ],
          [
            "text",
            "2. Reject reuse of the key with a different payload."
          ],
          [
            "text",
            "3. Process the business operation."
          ],
          [
            "text",
            "4. Commit the result and completion state durably."
          ],
          [
            "text",
            "5. Return the original response for subsequent retries."
          ],
          [
            "text",
            "Use a database unique constraint for concurrency safety."
          ],
          [
            "text",
            "Important failure scenario: The server commits the order but crashes before responding. A retry should retrieve the completed operation instead of creating a second order."
          ],
          [
            "text",
            "For external services, propagate a stable idempotency key or use reconciliation."
          ]
        ]
      ],
      [
        "151. How do you implement object-level permissions in DRF without introducing N+1 queries?",
        74,
        "Object-level permissions can become expensive when they query related data for\nevery object.\n\nFor example, checking order.customer.organization repeatedly can trigger\nadditional SQL queries.\n\nOptimize the queryset:\ndef get_queryset(self):    return (        Order.objects          .filter(\n   organization__members=self.request.user        )          .select_related(\"custo\nmer\")        .distinct()    )\n\nThe exact filtering depends on the data model.\n\nFor list endpoints, enforce access through queryset filtering.\n\nFor detail endpoints, apply object-level permission checks as needed.\n\nInterview takeaway: Authorization must be correct first, but its implementation\nshould also avoid repeated database queries.",
        [
          [
            "text",
            "Object-level permissions can become expensive when they query related data for every object."
          ],
          [
            "text",
            "For example, checking order.customer.organization repeatedly can trigger additional SQL queries."
          ],
          [
            "text",
            "Optimize the queryset:"
          ],
          [
            "code",
            "def get_queryset(self):\n    return (\n        Order.objects\n        .filter(\n            organization__members=self.request.user\n        )\n        .select_related(\"customer\")\n        .distinct()\n    )"
          ],
          [
            "text",
            "The exact filtering depends on the data model."
          ],
          [
            "text",
            "For list endpoints, enforce access through queryset filtering."
          ],
          [
            "text",
            "For detail endpoints, apply object-level permission checks as needed."
          ],
          [
            "text",
            "Interview takeaway: Authorization must be correct first, but its implementation should also avoid repeated database queries."
          ]
        ]
      ],
      [
        "152. How would you optimize a DRF endpoint that takes 8 seconds to serialize 50,000 records?",
        74,
        "First, I would question whether returning 50,000 records in one response is\nnecessary.\n\nI would measure database execution, object construction, serializer execution, and\nJSON rendering separately.\n\nPossible optimizations:\n\n• Introduce pagination.\n\n• Avoid deeply nested serializers.\n\n• Eliminate N+1 queries.\n\n• Replace expensive SerializerMethodField database lookups with annotations or\nprefetching.\n\n• Retrieve only required fields.\n\n• Use values() for suitable read-only data paths.\n\n• Cache frequently requested results.\n\n• Stream or asynchronously export large datasets.\n\nExample:\norders = (    Order.objects    .select_related(\"customer\")       .only(       \"id\",\n        \"status\",        \"customer__name\"    ))\n\n\n\n\n\nImportant: only() can make performance worse if the serializer later accesses\ndeferred fields, triggering extra queries.",
        [
          [
            "text",
            "First, I would question whether returning 50,000 records in one response is necessary."
          ],
          [
            "text",
            "I would measure database execution, object construction, serializer execution, and JSON rendering separately."
          ],
          [
            "text",
            "Possible optimizations:"
          ],
          [
            "text",
            "• Introduce pagination."
          ],
          [
            "text",
            "• Avoid deeply nested serializers."
          ],
          [
            "text",
            "• Eliminate N+1 queries."
          ],
          [
            "text",
            "• Replace expensive SerializerMethodField database lookups with annotations or prefetching."
          ],
          [
            "text",
            "• Retrieve only required fields."
          ],
          [
            "text",
            "• Use values() for suitable read-only data paths."
          ],
          [
            "text",
            "• Cache frequently requested results."
          ],
          [
            "text",
            "• Stream or asynchronously export large datasets."
          ],
          [
            "text",
            "Example:"
          ],
          [
            "code",
            "orders = (\n    Order.objects\n    .select_related(\"customer\")\n    .only(\n        \"id\",\n        \"status\",\n        \"customer__name\"\n    ))"
          ],
          [
            "text",
            "Important: only() can make performance worse if the serializer later accesses deferred fields, triggering extra queries."
          ]
        ]
      ],
      [
        "153. How would you implement custom exception handling with a standardized API error format?",
        75,
        "A consistent error response might look like:\n{\n    \"error\": {\n      \"code\": \"INVALID_ORDER\",\n      \"message\": \"Order quantity must be positive\",\n      \"request_id\": \"req-123\"\n    }\n}\n\nDRF supports a global exception handler:\nfrom rest_framework.views import exception_handlerdef custom_exception_handler(ex\nc, context):    response = exception_handler(exc, context)    if response is not\nNone:        response.data = {            \"error\": {                \"code\": \"REQU\nEST_ERROR\",                \"details\": response.data            }        }    retu\nrn response\n\nProduction error handling should preserve appropriate HTTP status codes, log\nunexpected failures, and avoid exposing sensitive internals.\n\nUse correlation IDs to connect client errors with server logs and traces.",
        [
          [
            "text",
            "A consistent error response might look like:"
          ],
          [
            "code",
            "{\n  \"error\": {\n    \"code\": \"INVALID_ORDER\",\n    \"message\": \"Order quantity must be positive\",\n    \"request_id\": \"req-123\"\n  }\n}"
          ],
          [
            "text",
            "DRF supports a global exception handler:"
          ],
          [
            "code",
            "from rest_framework.views import exception_handler\n\ndef custom_exception_handler(exc, context):\n    response = exception_handler(exc, context)\n    if response is not None:\n        response.data = {\n            \"error\": {\n                \"code\": \"REQUEST_ERROR\",\n                \"details\": response.data\n            }\n        }\n    return response"
          ],
          [
            "text",
            "Production error handling should preserve appropriate HTTP status codes, log unexpected failures, and avoid exposing sensitive internals."
          ],
          [
            "text",
            "Use correlation IDs to connect client errors with server logs and traces."
          ]
        ]
      ],
      [
        "154. How would you implement cursor pagination for a rapidly changing orders table?",
        75,
        "Offset pagination can produce duplicates or skipped records when new rows are\ninserted.\n\nCursor pagination uses a stable ordering and a cursor representing the last\nposition.\n\nFor example:\nSELECT id, created_at\nFROM orders\nWHERE (created_at, id) < (\n    '2026-11-19 12:00:00',\n    5000\n)\nORDER BY created_at DESC, id DESC\nLIMIT 50;\n\nThe (created_at, id) combination provides deterministic ordering even when\ntimestamps are equal.\n\nAdd a matching index.\n\n\n\n\n\nImportant: Cursor pagination does not automatically provide a consistent\nsnapshot across multiple requests. Updates to ordering fields and deletions can\nstill affect traversal.",
        [
          [
            "text",
            "Offset pagination can produce duplicates or skipped records when new rows are inserted."
          ],
          [
            "text",
            "Cursor pagination uses a stable ordering and a cursor representing the last position."
          ],
          [
            "text",
            "For example:"
          ],
          [
            "code",
            "SELECT id, created_at\nFROM orders\nWHERE (created_at, id) < (\n    '2026-11-19 12:00:00',\n    5000\n)\nORDER BY created_at DESC, id DESC\nLIMIT 50;"
          ],
          [
            "text",
            "The (created_at, id) combination provides deterministic ordering even when timestamps are equal."
          ],
          [
            "text",
            "Add a matching index."
          ],
          [
            "text",
            "Important: Cursor pagination does not automatically provide a consistent snapshot across multiple requests. Updates to ordering fields and deletions can still affect traversal."
          ]
        ]
      ],
      [
        "155. How would you prevent users from abusing expensive filtering and ordering parameters?",
        76,
        "I would restrict filters and ordering to explicitly allowed fields.\nclass OrderViewSet(ModelViewSet):      ordering_fields = [            \"created_at\",\n    \"total_price\"    ]\n\nOther protections include:\n\n• Maximum page sizes.\n\n• Query timeouts.\n\n• Rate limiting.\n\n• Indexes for supported filters.\n\n• Limits on date ranges.\n\n• Avoiding unrestricted regex searches.\n\n• Monitoring expensive queries.\n\nFor complex query APIs, I would also enforce query-complexity limits.",
        [
          [
            "text",
            "I would restrict filters and ordering to explicitly allowed fields."
          ],
          [
            "code",
            "class OrderViewSet(ModelViewSet):\n    ordering_fields = [\n        \"created_at\",\n        \"total_price\"\n    ]"
          ],
          [
            "text",
            "Other protections include:"
          ],
          [
            "text",
            "• Maximum page sizes."
          ],
          [
            "text",
            "• Query timeouts."
          ],
          [
            "text",
            "• Rate limiting."
          ],
          [
            "text",
            "• Indexes for supported filters."
          ],
          [
            "text",
            "• Limits on date ranges."
          ],
          [
            "text",
            "• Avoiding unrestricted regex searches."
          ],
          [
            "text",
            "• Monitoring expensive queries."
          ],
          [
            "text",
            "For complex query APIs, I would also enforce query-complexity limits."
          ]
        ]
      ],
      [
        "156. How would you securely implement JWT refresh-token rotation and revocation?",
        76,
        "A common design uses short-lived access tokens and longer-lived refresh tokens.\n\nOn refresh:\n\n1. Validate the refresh token.\n\n2. Verify it has not been revoked.\n\n3. Issue a new access token.\n\n4. Rotate the refresh token.\n\n5. Invalidate the previous refresh token.\n\n6. Detect reuse of already-rotated tokens.\n\nStore refresh tokens securely. For browser applications, HttpOnly, Secure cookies\ncan reduce JavaScript access to tokens, but require appropriate CSRF protections.\n\nFor revocation, maintain token identifiers or session state in a database or Redis.\n\nInterview takeaway: Stateless access tokens simplify verification, but immediate\nrevocation generally requires additional state or short expiration periods.",
        [
          [
            "text",
            "A common design uses short-lived access tokens and longer-lived refresh tokens."
          ],
          [
            "text",
            "On refresh:"
          ],
          [
            "text",
            "1. Validate the refresh token."
          ],
          [
            "text",
            "2. Verify it has not been revoked."
          ],
          [
            "text",
            "3. Issue a new access token."
          ],
          [
            "text",
            "4. Rotate the refresh token."
          ],
          [
            "text",
            "5. Invalidate the previous refresh token."
          ],
          [
            "text",
            "6. Detect reuse of already-rotated tokens."
          ],
          [
            "text",
            "Store refresh tokens securely. For browser applications, HttpOnly, Secure cookies can reduce JavaScript access to tokens, but require appropriate CSRF protections."
          ],
          [
            "text",
            "For revocation, maintain token identifiers or session state in a database or Redis."
          ],
          [
            "text",
            "Interview takeaway: Stateless access tokens simplify verification, but immediate revocation generally requires additional state or short expiration periods."
          ]
        ]
      ],
      [
        "157. How would you implement an API that starts a long-running Celery task and lets clients track its progress?",
        77,
        "The API should acknowledge the job rather than holding the HTTP request open.\n\nExample:\ndef create_report(request):    job = ReportJob.objects.create(        status=\"pen\nding\"    )    transaction.on_commit(        lambda: generate_report.delay(job.id)\n    )    return JsonResponse(        {             \"job_id\": job.id,           \"s\ntatus\": \"pending\"        },        status=202    )\n\nThe client polls:\nGET /api/report-jobs/123/\n\nPossible statuses:\nPENDING\nPROCESSING\nCOMPLETED\nFAILED\n\nPersist progress in a database or durable job store.\n\nFor critical dispatch guarantees, use a transactional outbox instead of relying\nsolely on on_commit().",
        [
          [
            "text",
            "The API should acknowledge the job rather than holding the HTTP request open."
          ],
          [
            "text",
            "Example:"
          ],
          [
            "code",
            "def create_report(request):\n    job = ReportJob.objects.create(\n        status=\"pending\"\n    )\n    transaction.on_commit(\n        lambda: generate_report.delay(job.id)\n    )\n    return JsonResponse(\n        {\n            \"job_id\": job.id,\n            \"status\": \"pending\"\n        },\n        status=202\n    )"
          ],
          [
            "text",
            "The client polls:"
          ],
          [
            "code",
            "GET /api/report-jobs/123/"
          ],
          [
            "text",
            "Possible statuses:"
          ],
          [
            "code",
            "PENDING\nPROCESSING\nCOMPLETED\nFAILED"
          ],
          [
            "text",
            "Persist progress in a database or durable job store."
          ],
          [
            "text",
            "For critical dispatch guarantees, use a transactional outbox instead of relying solely on on_commit()."
          ]
        ]
      ],
      [
        "158. How would you implement webhooks in Django REST Framework?",
        77,
        "A secure webhook handler should:\n\n1. Read the raw request body.\n\n2. Verify the provider's signature.\n\n3. Validate timestamp freshness if supported.\n\n4. Check for duplicate event IDs.\n\n5. Persist the event or processing intent.\n\n6. Acknowledge quickly.\n\n7. Process business logic asynchronously.\n\nExample concept:\nimport hmacimport hashlibexpected = hmac.new(    secret.encode(),    request.body\n,    hashlib.sha256).hexdigest()if not hmac.compare_digest(    expected,    recei\nved_signature):    raise PermissionDenied()\n\nThe actual signature format must match the provider's documented algorithm.\nMany providers sign a timestamp together with the raw payload, not just the body.\n\nImportant: Webhooks may arrive more than once or out of order. Use unique\nevent IDs, idempotent processing, and appropriate event-state handling.",
        [
          [
            "text",
            "A secure webhook handler should:"
          ],
          [
            "text",
            "1. Read the raw request body."
          ],
          [
            "text",
            "2. Verify the provider's signature."
          ],
          [
            "text",
            "3. Validate timestamp freshness if supported."
          ],
          [
            "text",
            "4. Check for duplicate event IDs."
          ],
          [
            "text",
            "5. Persist the event or processing intent."
          ],
          [
            "text",
            "6. Acknowledge quickly."
          ],
          [
            "text",
            "7. Process business logic asynchronously."
          ],
          [
            "text",
            "Example concept:"
          ],
          [
            "code",
            "import hmac\nimport hashlib\nexpected = hmac.new(\n    secret.encode(),\n    request.body,\n    hashlib.sha256).hexdigest()\nif not hmac.compare_digest(\n    expected,\n    received_signature):\n    raise PermissionDenied()"
          ],
          [
            "text",
            "The actual signature format must match the provider's documented algorithm. Many providers sign a timestamp together with the raw payload, not just the body."
          ],
          [
            "text",
            "Important: Webhooks may arrive more than once or out of order. Use unique event IDs, idempotent processing, and appropriate event-state handling."
          ]
        ]
      ],
      [
        "159. How would you implement API throttling across 20 Django servers?",
        78,
        "A local in-memory counter will not work correctly because each server has\nindependent state.\n\nUse shared Redis storage and atomic operations.\n\nPossible algorithms:\n\n• Fixed-window counter.\n\n• Sliding-window counter.\n\n• Sliding-window log.\n\n• Token bucket.\n\nFor strict rate limiting, implement the check and update atomically, for example\nusing a Redis Lua script.\n\nA DRF throttle class can call the shared limiter.\n\nImportant: DRF's built-in throttling is not designed to provide perfectly strict\nconcurrency-safe limits. For security-sensitive enforcement, use a stronger atomic\ndesign.",
        [
          [
            "text",
            "A local in-memory counter will not work correctly because each server has independent state."
          ],
          [
            "text",
            "Use shared Redis storage and atomic operations."
          ],
          [
            "text",
            "Possible algorithms:"
          ],
          [
            "text",
            "• Fixed-window counter."
          ],
          [
            "text",
            "• Sliding-window counter."
          ],
          [
            "text",
            "• Sliding-window log."
          ],
          [
            "text",
            "• Token bucket."
          ],
          [
            "text",
            "For strict rate limiting, implement the check and update atomically, for example using a Redis Lua script."
          ],
          [
            "text",
            "A DRF throttle class can call the shared limiter."
          ],
          [
            "text",
            "Important: DRF's built-in throttling is not designed to provide perfectly strict concurrency-safe limits. For security-sensitive enforcement, use a stronger atomic design."
          ]
        ]
      ],
      [
        "160. How would you test a DRF endpoint for concurrency, race conditions, and transaction failures?",
        78,
        "I would test the endpoint using real concurrent requests against a production-like\ndatabase.\n\nFor database concurrency tests, Django's TransactionTestCase is often more\nappropriate than TestCase, because TestCase wraps tests in transactions that can\naffect lock behavior.\n\nExample test scenario:\n\n1. Create a product with stock = 1.\n\n2. Start two concurrent requests attempting to purchase it.\n\n3. Synchronize them so they overlap.\n\n4. Assert that exactly one purchase succeeds.\n\n5. Assert that final stock is 0.\n\n6. Assert that no duplicate order is created.\n\nAlso test:\n\n• Duplicate idempotency keys.\n\n• Worker crashes.\n\n\n\n\n\n• Transaction rollbacks.\n\n• Database lock timeouts.\n\n• External API failures.\n\n• Retried requests after successful commits.\n\nInterview takeaway: Testing only the happy path is insufficient for systems\ninvolving money, inventory, or distributed processing.",
        [
          [
            "text",
            "I would test the endpoint using real concurrent requests against a production-like database."
          ],
          [
            "text",
            "For database concurrency tests, Django's TransactionTestCase is often more appropriate than TestCase, because TestCase wraps tests in transactions that can affect lock behavior."
          ],
          [
            "text",
            "Example test scenario:"
          ],
          [
            "text",
            "1. Create a product with stock = 1."
          ],
          [
            "text",
            "2. Start two concurrent requests attempting to purchase it."
          ],
          [
            "text",
            "3. Synchronize them so they overlap."
          ],
          [
            "text",
            "4. Assert that exactly one purchase succeeds."
          ],
          [
            "text",
            "5. Assert that final stock is 0."
          ],
          [
            "text",
            "6. Assert that no duplicate order is created."
          ],
          [
            "text",
            "Also test:"
          ],
          [
            "text",
            "• Duplicate idempotency keys."
          ],
          [
            "text",
            "• Worker crashes."
          ],
          [
            "text",
            "• Transaction rollbacks."
          ],
          [
            "text",
            "• Database lock timeouts."
          ],
          [
            "text",
            "• External API failures."
          ],
          [
            "text",
            "• Retried requests after successful commits."
          ],
          [
            "text",
            "Interview takeaway: Testing only the happy path is insufficient for systems involving money, inventory, or distributed processing."
          ]
        ]
      ]
    ]
  },
  {
    "id": "practice",
    "title": "Supplemental backend practice",
    "page": 39,
    "questions": [
      [
        "1. What is the role of a backend in a web application, and how does it differ from the frontend?",
        39,
        "The frontend is the part of an application users interact with. The backend\nhandles business logic, data storage, authentication, and communication with\nother services.\n\nFor example, when a user logs in:\n\n1. The frontend collects the email and password.\n\n2. It sends an HTTP request to the backend.\n\n3. The backend validates the credentials against stored password hashes.\n\n4. The backend creates a session or issues an authentication token.\n\n5. The frontend displays the authenticated user's dashboard.\n\nInterview takeaway: The frontend manages presentation and user interactions,\nwhile the backend manages business rules, security, persistence, and server-side\nprocessing.",
        [
          [
            "text",
            "The frontend is the part of an application users interact with. The backend handles business logic, data storage, authentication, and communication with other services."
          ],
          [
            "text",
            "For example, when a user logs in:"
          ],
          [
            "text",
            "1. The frontend collects the email and password."
          ],
          [
            "text",
            "2. It sends an HTTP request to the backend."
          ],
          [
            "text",
            "3. The backend validates the credentials against stored password hashes."
          ],
          [
            "text",
            "4. The backend creates a session or issues an authentication token."
          ],
          [
            "text",
            "5. The frontend displays the authenticated user's dashboard."
          ],
          [
            "text",
            "Interview takeaway: The frontend manages presentation and user interactions, while the backend manages business rules, security, persistence, and server-side processing."
          ]
        ]
      ],
      [
        "2. Explain what an HTTP request is and list the common HTTP methods.",
        39,
        "An HTTP request is a message sent by a client to a server to request a resource or\nperform an operation.\n\nA request generally contains a method, URL, headers, and optionally a body.\nPOST /api/users/ HTTP/1.1\nContent-Type: application/json\nAuthorization: Bearer <token>\n\n{\n    \"name\": \"Alex\",\n    \"email\": \"alex@example.com\"\n}\n\n\n\n\n\nCommon methods:\n\n Method                                       Purpose\n\n GET                                          Retrieve data\n\n POST                                         Create a resource or trigger processing\n\n PUT                                          Replace a resource\n\n PATCH                                        Partially update a resource\n\n DELETE                                       Remove a resource\n\n HEAD                                         Retrieve response headers\n\n OPTIONS                                      Discover supported communication options\n\n\nImportant: GET, PUT, and DELETE are defined as idempotent methods.\nRepeating an identical idempotent request should have the same intended\nserver-side effect as performing it once. POST is not inherently idempotent.",
        [
          [
            "text",
            "An HTTP request is a message sent by a client to a server to request a resource or perform an operation."
          ],
          [
            "text",
            "A request generally contains a method, URL, headers, and optionally a body."
          ],
          [
            "code",
            "POST /api/users/ HTTP/1.1\nContent-Type: application/json\nAuthorization: Bearer <token>\n{\n  \"name\": \"Alex\",\n  \"email\": \"alex@example.com\"\n}"
          ],
          [
            "text",
            "Common methods:"
          ],
          [
            "table",
            [
              [
                "Method",
                "Purpose"
              ],
              [
                "GET",
                "Retrieve data"
              ],
              [
                "POST",
                "Create a resource or trigger processing"
              ],
              [
                "PUT",
                "Replace a resource"
              ],
              [
                "PATCH",
                "Partially update a resource"
              ],
              [
                "DELETE",
                "Remove a resource"
              ],
              [
                "HEAD",
                "Retrieve response headers"
              ],
              [
                "OPTIONS",
                "Discover supported communication options"
              ]
            ]
          ],
          [
            "text",
            "Important: GET, PUT, and DELETE are defined as idempotent methods. Repeating an identical idempotent request should have the same intended server-side effect as performing it once. POST is not inherently idempotent."
          ]
        ]
      ],
      [
        "3. What is a server, and how does it handle a client's request?",
        40,
        "A server is a program or computer that accepts client requests and returns\nresponses.\n\nConsider a Django application deployed with Nginx and Gunicorn.\n\nThe typical flow:\n\n1. A client sends an HTTP request.\n\n2. Nginx accepts the connection and may terminate TLS.\n\n3. Nginx forwards dynamic requests to Gunicorn.\n\n4. Gunicorn passes the request to Django.\n\n5. Django middleware, URL routing, and views process the request.\n\n6. Django may query PostgreSQL.\n\n7. The HTTP response returns to the client.\n\nInterview takeaway: A server handles requests through networking, application\nprocessing, database operations, and response generation.",
        [
          [
            "text",
            "A server is a program or computer that accepts client requests and returns responses."
          ],
          [
            "text",
            "Consider a Django application deployed with Nginx and Gunicorn."
          ],
          [
            "text",
            "The typical flow:"
          ],
          [
            "text",
            "1. A client sends an HTTP request."
          ],
          [
            "text",
            "2. Nginx accepts the connection and may terminate TLS."
          ],
          [
            "text",
            "3. Nginx forwards dynamic requests to Gunicorn."
          ],
          [
            "text",
            "4. Gunicorn passes the request to Django."
          ],
          [
            "text",
            "5. Django middleware, URL routing, and views process the request."
          ],
          [
            "text",
            "6. Django may query PostgreSQL."
          ],
          [
            "text",
            "7. The HTTP response returns to the client."
          ],
          [
            "text",
            "Interview takeaway: A server handles requests through networking, application processing, database operations, and response generation."
          ]
        ]
      ],
      [
        "4. What's the difference between a relational database and a non-relational (NoSQL) database?",
        40,
        "A relational database stores data in tables with rows, columns, and relationships.\n\nA NoSQL database may use documents, key-value pairs, wide-column structures,\nor graphs.\n\n\n\n\n\n Feature                       SQL                        NoSQL\n\n Examples                      PostgreSQL, MySQL          MongoDB, Redis, Cassandra\n\n Data model                    Tables and relationships   Varies by database\n\n Schema                        Typically structured       Often flexible\n\n Joins                         Native SQL support         Varies by system\n\n Transactions                  Strong ACID support        Varies by database\n\n Scaling                       Vertical and horizontal    Often designed for\n                               options                    distributed scaling\n\n\nSQL example:\nSELECT *\nFROM users\nWHERE id = 10;\n\nMongoDB example:\ndb.users.findOne({ id: 10 })\n\nChoose PostgreSQL for systems needing relational integrity, complex queries, and\ntransactions. Choose a document database when flexible document-oriented\naccess patterns are more appropriate.\n\nImportant: NoSQL does not automatically mean faster, and SQL databases can\nalso scale horizontally.",
        [
          [
            "text",
            "A relational database stores data in tables with rows, columns, and relationships."
          ],
          [
            "text",
            "A NoSQL database may use documents, key-value pairs, wide-column structures, or graphs."
          ],
          [
            "table",
            [
              [
                "Feature",
                "SQL",
                "NoSQL"
              ],
              [
                "Examples",
                "PostgreSQL, MySQL",
                "MongoDB, Redis, Cassandra"
              ],
              [
                "Data model",
                "Tables and relationships",
                "Varies by database"
              ],
              [
                "Schema",
                "Typically structured",
                "Often flexible"
              ],
              [
                "Joins",
                "Native SQL support",
                "Varies by system"
              ],
              [
                "Transactions",
                "Strong ACID support",
                "Varies by database"
              ],
              [
                "Scaling",
                "Vertical and horizontal options",
                "Often designed for distributed scaling"
              ]
            ]
          ],
          [
            "text",
            "SQL example:"
          ],
          [
            "code",
            "SELECT *\nFROM users\nWHERE id = 10;"
          ],
          [
            "text",
            "MongoDB example:"
          ],
          [
            "code",
            "db.users.findOne({ id: 10 })"
          ],
          [
            "text",
            "Choose PostgreSQL for systems needing relational integrity, complex queries, and transactions. Choose a document database when flexible document-oriented access patterns are more appropriate."
          ],
          [
            "text",
            "Important: NoSQL does not automatically mean faster, and SQL databases can also scale horizontally."
          ]
        ]
      ],
      [
        "5. How does a backend application use environment variables, and why are they important?",
        41,
        "Environment variables provide configuration values to an application without\nhardcoding them into the source code.\n\nExamples include database URLs, API keys, deployment environments, and secret\nkeys.\nimport osDEBUG = os.getenv(\"DEBUG\", \"false\").lower() == \"true\"DATABASE_URL = os.e\nnviron[\"DATABASE_URL\"]SECRET_KEY = os.environ[\"SECRET_KEY\"]\n\nBenefits:\n\n• Different configurations for development, staging, and production.\n\n• Reduced risk of accidentally committing credentials.\n\n• Easier deployment across environments.\n\n• Separation of configuration from application code.\n\nEnvironment variables are not automatically secure; secrets must still be\nprotected through access controls and secret-management systems.",
        [
          [
            "text",
            "Environment variables provide configuration values to an application without hardcoding them into the source code."
          ],
          [
            "text",
            "Examples include database URLs, API keys, deployment environments, and secret keys."
          ],
          [
            "code",
            "import os\nDEBUG = os.getenv(\"DEBUG\", \"false\").lower() == \"true\"\nDATABASE_URL = os.environ[\"DATABASE_URL\"]\nSECRET_KEY = os.environ[\"SECRET_KEY\"]"
          ],
          [
            "text",
            "Benefits:"
          ],
          [
            "text",
            "• Different configurations for development, staging, and production."
          ],
          [
            "text",
            "• Reduced risk of accidentally committing credentials."
          ],
          [
            "text",
            "• Easier deployment across environments."
          ],
          [
            "text",
            "• Separation of configuration from application code."
          ],
          [
            "text",
            "Environment variables are not automatically secure; secrets must still be protected through access controls and secret-management systems."
          ]
        ]
      ],
      [
        "6. What is an API, and why do we use it in backend development?",
        42,
        "An Application Programming Interface (API) is a defined way for software\nsystems to communicate.\n\nFor example, a frontend might call:\nGET /api/products/\n\nThe backend returns:\n{\n    \"products\": [\n      {\"id\": 1, \"name\": \"Laptop\"},\n      {\"id\": 2, \"name\": \"Phone\"}\n    ]\n}\n\nAPIs are useful because they:\n\n• Separate frontend and backend implementations.\n\n• Allow mobile and web applications to reuse backend functionality.\n\n• Support integrations with third-party services.\n\n• Define consistent contracts between systems.\n\nA REST API commonly exposes resources through URLs and standard HTTP\nmethods.",
        [
          [
            "text",
            "An Application Programming Interface (API) is a defined way for software systems to communicate."
          ],
          [
            "text",
            "For example, a frontend might call:"
          ],
          [
            "code",
            "GET /api/products/"
          ],
          [
            "text",
            "The backend returns:"
          ],
          [
            "code",
            "{\n  \"products\": [\n    {\"id\": 1, \"name\": \"Laptop\"},\n    {\"id\": 2, \"name\": \"Phone\"}\n  ]\n}"
          ],
          [
            "text",
            "APIs are useful because they:"
          ],
          [
            "text",
            "• Separate frontend and backend implementations."
          ],
          [
            "text",
            "• Allow mobile and web applications to reuse backend functionality."
          ],
          [
            "text",
            "• Support integrations with third-party services."
          ],
          [
            "text",
            "• Define consistent contracts between systems."
          ],
          [
            "text",
            "A REST API commonly exposes resources through URLs and standard HTTP methods."
          ]
        ]
      ],
      [
        "7. Explain what a primary key is in a database and why it's necessary.",
        42,
        "A primary key uniquely identifies each record in a database table.\nCREATE TABLE users (\n    id BIGINT PRIMARY KEY,\n    name VARCHAR(100),\n    email VARCHAR(255)\n);\n\nProperties:\n\n• Must be unique.\n\n• Cannot contain NULL.\n\n• A table has one primary-key constraint, which can include multiple columns.\n\n• Can be referenced by foreign keys.\n\nDjango example:\nclass UserProfile(models.Model):    id = models.BigAutoField(primary_key=True)\n name = models.CharField(max_length=100)\n\n\n\n\n\nPrimary keys help maintain data integrity and support efficient record\nidentification.",
        [
          [
            "text",
            "A primary key uniquely identifies each record in a database table."
          ],
          [
            "code",
            "CREATE TABLE users (\n    id BIGINT PRIMARY KEY,\n    name VARCHAR(100),\n    email VARCHAR(255)\n);"
          ],
          [
            "text",
            "Properties:"
          ],
          [
            "text",
            "• Must be unique."
          ],
          [
            "text",
            "• Cannot contain NULL."
          ],
          [
            "text",
            "• A table has one primary-key constraint, which can include multiple columns."
          ],
          [
            "text",
            "• Can be referenced by foreign keys."
          ],
          [
            "text",
            "Django example:"
          ],
          [
            "code",
            "class UserProfile(models.Model):\n    id = models.BigAutoField(primary_key=True)\n    name = models.CharField(max_length=100)"
          ],
          [
            "text",
            "Primary keys help maintain data integrity and support efficient record identification."
          ]
        ]
      ],
      [
        "8. What does it mean for a server to be stateless, and how does this relate to REST APIs?",
        43,
        "A stateless server does not rely on remembering previous client requests to\nunderstand the current request.\n\nEach request must contain the information necessary to process it.\n\nFor example:\nGET /api/orders/\nAuthorization: Bearer <access_token>\n\nThe server authenticates the request using the supplied token instead of\ndepending on an earlier request in the conversation.\n\nBenefits include easier horizontal scaling, improved fault isolation, and simpler\nload balancing.\n\nImportant distinction: Statelessness does not mean a server cannot use a\ndatabase, Redis, or persistent storage. It means request processing does not\ndepend on server-held conversational context from earlier requests.",
        [
          [
            "text",
            "A stateless server does not rely on remembering previous client requests to understand the current request."
          ],
          [
            "text",
            "Each request must contain the information necessary to process it."
          ],
          [
            "text",
            "For example:"
          ],
          [
            "code",
            "GET /api/orders/\nAuthorization: Bearer <access_token>"
          ],
          [
            "text",
            "The server authenticates the request using the supplied token instead of depending on an earlier request in the conversation."
          ],
          [
            "text",
            "Benefits include easier horizontal scaling, improved fault isolation, and simpler load balancing."
          ],
          [
            "text",
            "Important distinction: Statelessness does not mean a server cannot use a database, Redis, or persistent storage. It means request processing does not depend on server-held conversational context from earlier requests."
          ]
        ]
      ],
      [
        "9. How would you store user passwords securely in a database?",
        43,
        "Never store plaintext passwords or encrypt passwords using reversible encryption\nfor normal authentication.\n\nUse a password-hashing algorithm designed for password storage, such as\nArgon2id, scrypt, or bcrypt, with unique salts.\n\nIn Django:\nfrom django.contrib.auth.hashers import (    make_password,     check_password,)ha\nshed = make_password(\"user_password\")is_valid = check_password(     \"user_password\n\",    hashed)\n\nDjango's authentication system manages password hashing automatically when\nusing methods such as set_password().\n\nAdditional protections include HTTPS, rate limiting, MFA, and secure\npassword-reset flows.\n\nInterview takeaway: Passwords should be salted and hashed using a deliberately\nexpensive password-hashing algorithm, not SHA-256 alone.",
        [
          [
            "text",
            "Never store plaintext passwords or encrypt passwords using reversible encryption for normal authentication."
          ],
          [
            "text",
            "Use a password-hashing algorithm designed for password storage, such as Argon2id, scrypt, or bcrypt, with unique salts."
          ],
          [
            "text",
            "In Django:"
          ],
          [
            "code",
            "from django.contrib.auth.hashers import (\n    make_password,\n    check_password,\n)\nhashed = make_password(\"user_password\")\nis_valid = check_password(\n    \"user_password\",\n    hashed)"
          ],
          [
            "text",
            "Django's authentication system manages password hashing automatically when using methods such as set_password()."
          ],
          [
            "text",
            "Additional protections include HTTPS, rate limiting, MFA, and secure password-reset flows."
          ],
          [
            "text",
            "Interview takeaway: Passwords should be salted and hashed using a deliberately expensive password-hashing algorithm, not SHA-256 alone."
          ]
        ]
      ],
      [
        "10. What is the purpose of a configuration file in a backend application?",
        43,
        "A configuration file defines settings controlling application behavior.\n\n\n\n\n\nIn Django, settings.py is the primary configuration module.\nINSTALLED_APPS = [    \"django.contrib.auth\",     \"rest_framework\",   \"orders\",]DA\nTABASES = {    \"default\": {        \"ENGINE\": \"django.db.backends.postgresql\",\n    \"NAME\": \"app_db\",        \"USER\": \"app_user\",     }}\n\nConfiguration commonly includes database settings, installed applications,\nmiddleware, caching, logging, and security options.\n\nKeep environment-specific secrets outside version-controlled configuration files.",
        [
          [
            "text",
            "A configuration file defines settings controlling application behavior."
          ],
          [
            "text",
            "In Django, settings.py is the primary configuration module."
          ],
          [
            "code",
            "INSTALLED_APPS = [\n    \"django.contrib.auth\",\n    \"rest_framework\",\n    \"orders\",\n]\nDATABASES = {\n    \"default\": {\n        \"ENGINE\": \"django.db.backends.postgresql\",\n        \"NAME\": \"app_db\",\n        \"USER\": \"app_user\",\n    }\n}"
          ],
          [
            "text",
            "Configuration commonly includes database settings, installed applications, middleware, caching, logging, and security options."
          ],
          [
            "text",
            "Keep environment-specific secrets outside version-controlled configuration files."
          ]
        ]
      ],
      [
        "11. How would you handle a situation where a client sends invalid data to your API?",
        44,
        "Invalid data should be rejected with a clear, consistent error response.\n\nDjango REST Framework provides serializers for validation.\nfrom rest_framework import serializersclass UserSerializer(serializers.Serializer\n):    name = serializers.CharField(max_length=100)    age = serializers.IntegerFi\neld(min_value=18)\n\nUsage:\nserializer = UserSerializer(      data={\"name\": \"Alex\", \"age\": 15})serializer.is_va\nlid(raise_exception=True)\n\nDRF raises a ValidationError, typically producing HTTP 400:\n{\n    \"age\": [\n      \"Ensure this value is greater than or equal to 18.\"\n    ]\n}\n\nValidation should cover types, required fields, allowed values, business rules, and\ndatabase constraints.\n\nNever trust frontend validation alone.",
        [
          [
            "text",
            "Invalid data should be rejected with a clear, consistent error response."
          ],
          [
            "text",
            "Django REST Framework provides serializers for validation."
          ],
          [
            "code",
            "from rest_framework import serializers\n\nclass UserSerializer(serializers.Serializer):\n    name = serializers.CharField(max_length=100)\n    age = serializers.IntegerField(min_value=18)"
          ],
          [
            "text",
            "Usage:"
          ],
          [
            "code",
            "serializer = UserSerializer(\n    data={\"name\": \"Alex\", \"age\": 15})\nserializer.is_valid(raise_exception=True)"
          ],
          [
            "text",
            "DRF raises a ValidationError, typically producing HTTP 400:"
          ],
          [
            "code",
            "{\n  \"age\": [\n    \"Ensure this value is greater than or equal to 18.\"\n  ]\n}"
          ],
          [
            "text",
            "Validation should cover types, required fields, allowed values, business rules, and database constraints."
          ],
          [
            "text",
            "Never trust frontend validation alone."
          ]
        ]
      ],
      [
        "12. Explain the difference between authentication and authorization with a simple example.",
        44,
        "Authentication verifies who a user is.\n\nAuthorization determines what that user is allowed to do.\n\nExample:\n\nA user logs into an e-commerce dashboard.\n\nAuthentication confirms the user's identity. Authorization determines whether that\nuser can view orders, edit products, or access administrative reports.\n\nIn DRF:\n\n\n\n\n\nfrom rest_framework.permissions import IsAuthenticatedfrom rest_framework.views i\nmport APIViewclass OrderView(APIView):    permission_classes = [IsAuthenticated]\n\nIsAuthenticated ensures the user is logged in. Additional object-level or role-based\npermissions are required to restrict which orders the user may access.",
        [
          [
            "text",
            "Authentication verifies who a user is."
          ],
          [
            "text",
            "Authorization determines what that user is allowed to do."
          ],
          [
            "text",
            "Example:"
          ],
          [
            "text",
            "A user logs into an e-commerce dashboard."
          ],
          [
            "text",
            "Authentication confirms the user's identity. Authorization determines whether that user can view orders, edit products, or access administrative reports."
          ],
          [
            "text",
            "In DRF:"
          ],
          [
            "code",
            "from rest_framework.permissions import IsAuthenticated\nfrom rest_framework.views import APIView\n\nclass OrderView(APIView):\n    permission_classes = [IsAuthenticated]"
          ],
          [
            "text",
            "IsAuthenticated ensures the user is logged in. Additional object-level or role-based permissions are required to restrict which orders the user may access."
          ]
        ]
      ],
      [
        "13. What's the purpose of middleware in a backend application, and how might you use it?",
        45,
        "Middleware is a processing layer that runs around request and response handling.\n\nCommon uses include authentication, security headers, logging, CORS handling,\nand request timing.\n\nDjango example:\nimport timeclass TimingMiddleware:     def __init__(self, get_response):        se\nlf.get_response = get_response     def __call__(self, request):        start = tim\ne.perf_counter()        response = self.get_response(request)         duration = t\nime.perf_counter() - start         print(f\"Request took {duration:.3f}s\")        r\neturn response\n\nRegister it in MIDDLEWARE inside settings.py.\n\nMiddleware is useful for cross-cutting behavior that applies across multiple\nendpoints.",
        [
          [
            "text",
            "Middleware is a processing layer that runs around request and response handling."
          ],
          [
            "text",
            "Common uses include authentication, security headers, logging, CORS handling, and request timing."
          ],
          [
            "text",
            "Django example:"
          ],
          [
            "code",
            "import time\n\nclass TimingMiddleware:\n    def __init__(self, get_response):\n        self.get_response = get_response\n    def __call__(self, request):\n        start = time.perf_counter()\n        response = self.get_response(request)\n        duration = time.perf_counter() - start\n        print(f\"Request took {duration:.3f}s\")\n        return response"
          ],
          [
            "text",
            "Register it in MIDDLEWARE inside settings.py."
          ],
          [
            "text",
            "Middleware is useful for cross-cutting behavior that applies across multiple endpoints."
          ]
        ]
      ],
      [
        "14. How would you design a simple database schema for a blog with users, posts, and comments?",
        45,
        "We need three main entities:\n\n• Users: authors and commenters.\n\n• Posts: articles created by users.\n\n• Comments: messages attached to posts and users.\n\nRelationships:\n\nDjango models:\nfrom django.db import modelsfrom django.conf import settingsclass Post(models.Mod\nel):    author = models.ForeignKey(         settings.AUTH_USER_MODEL,         on_de\nlete=models.CASCADE    )     title = models.CharField(max_length=200)     content =\n models.TextField()    created_at = models.DateTimeField(auto_now_add=True)class\nComment(models.Model):     post = models.ForeignKey(        Post,         on_delete\n=models.CASCADE,         related_name=\"comments\"     )   author = models.ForeignKe\ny(        settings.AUTH_USER_MODEL,         on_delete=models.CASCADE    )     text\n= models.TextField()\n\nIndexes on foreign keys help queries such as retrieving all comments for a post.",
        [
          [
            "text",
            "We need three main entities:"
          ],
          [
            "text",
            "• Users: authors and commenters."
          ],
          [
            "text",
            "• Posts: articles created by users."
          ],
          [
            "text",
            "• Comments: messages attached to posts and users."
          ],
          [
            "text",
            "Relationships:"
          ],
          [
            "text",
            "User → Posts (one-to-many)."
          ],
          [
            "text",
            "Post → Comments (one-to-many)."
          ],
          [
            "text",
            "User → Comments (one-to-many)."
          ],
          [
            "text",
            "Django models:"
          ],
          [
            "code",
            "from django.db import models\nfrom django.conf import settings\n\nclass Post(models.Model):\n    author = models.ForeignKey(\n        settings.AUTH_USER_MODEL,\n        on_delete=models.CASCADE\n    )\n    title = models.CharField(max_length=200)\n    content = models.TextField()\n    created_at = models.DateTimeField(auto_now_add=True)\n\nclass Comment(models.Model):\n    post = models.ForeignKey(\n        Post,\n        on_delete=models.CASCADE,\n        related_name=\"comments\"\n    )\n    author = models.ForeignKey(\n        settings.AUTH_USER_MODEL,\n        on_delete=models.CASCADE\n    )\n    text = models.TextField()"
          ],
          [
            "text",
            "Indexes on foreign keys help queries such as retrieving all comments for a post."
          ]
        ]
      ],
      [
        "15. What are HTTP status codes, and what do 200, 404, and 500 specifically mean?",
        46,
        "HTTP status codes indicate the result of an HTTP request.\n\n Code                                         Meaning\n\n 200                                          OK — request succeeded\n\n 201                                          Created\n\n 204                                          Success, no response body\n\n 400                                          Bad Request\n\n 401                                          Authentication required or invalid\n\n 403                                          Forbidden\n\n 404                                          Resource not found\n\n 409                                          Conflict\n\n 429                                          Too Many Requests\n\n 500                                          Internal Server Error\n\n 503                                          Service Unavailable\n\n\nThe three specifically requested:\n\n200 OK: The server successfully processed the request.\n\n404 Not Found: The requested resource does not exist or is not exposed at that\nURL.\n\n500 Internal Server Error: The server encountered an unexpected condition\npreventing it from fulfilling the request.",
        [
          [
            "text",
            "HTTP status codes indicate the result of an HTTP request."
          ],
          [
            "table",
            [
              [
                "Code",
                "Meaning"
              ],
              [
                "200",
                "OK — request succeeded"
              ],
              [
                "201",
                "Created"
              ],
              [
                "204",
                "Success, no response body"
              ],
              [
                "400",
                "Bad Request"
              ],
              [
                "401",
                "Authentication required or invalid"
              ],
              [
                "403",
                "Forbidden"
              ],
              [
                "404",
                "Resource not found"
              ],
              [
                "409",
                "Conflict"
              ],
              [
                "429",
                "Too Many Requests"
              ],
              [
                "500",
                "Internal Server Error"
              ],
              [
                "503",
                "Service Unavailable"
              ]
            ]
          ],
          [
            "text",
            "The three specifically requested:"
          ],
          [
            "text",
            "200 OK: The server successfully processed the request."
          ],
          [
            "text",
            "404 Not Found: The requested resource does not exist or is not exposed at that URL."
          ],
          [
            "text",
            "500 Internal Server Error: The server encountered an unexpected condition preventing it from fulfilling the request."
          ]
        ]
      ],
      [
        "16. How would you write a basic API endpoint to retrieve a list of users from a database?",
        46,
        "Using Django REST Framework:\nfrom django.contrib.auth import get_user_modelfrom rest_framework import serializ\ners, genericsfrom rest_framework.permissions import IsAdminUserUser = get_user_mo\ndel()class UserSerializer(serializers.ModelSerializer):    class Meta:        mod\nel = User        fields = [\"id\", \"username\", \"email\"]class UserListView(generics.\nListAPIView):    queryset = User.objects.all()    serializer_class = UserSerializ\ner    permission_classes = [IsAdminUser]\n\nURL configuration:\nfrom django.urls import pathurlpatterns = [       path(\"users/\", UserListView.as_vie\nw())]\n\n\n\n\n\nA GET request to /users/ retrieves serialized user records.\n\nIn production, also use pagination, appropriate permissions, and careful control\nover exposed fields.",
        [
          [
            "text",
            "Using Django REST Framework:"
          ],
          [
            "code",
            "from django.contrib.auth import get_user_model\nfrom rest_framework import serializers, generics\nfrom rest_framework.permissions import IsAdminUser\nUser = get_user_model()\n\nclass UserSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = User\n        fields = [\"id\", \"username\", \"email\"]\n\nclass UserListView(generics.ListAPIView):\n    queryset = User.objects.all()\n    serializer_class = UserSerializer\n    permission_classes = [IsAdminUser]"
          ],
          [
            "text",
            "URL configuration:"
          ],
          [
            "code",
            "from django.urls import path\nurlpatterns = [\n    path(\"users/\", UserListView.as_view())]"
          ],
          [
            "text",
            "A GET request to /users/ retrieves serialized user records."
          ],
          [
            "text",
            "In production, also use pagination, appropriate permissions, and careful control over exposed fields."
          ]
        ]
      ],
      [
        "17. What's the difference between a GET request and a POST request in terms of data handling?",
        47,
        "GET retrieves a representation of a resource. POST submits data for processing,\ncommonly creating a resource.\n\nExample GET:\nGET /api/products/?category=electronics\n\nExample POST:\nPOST /api/products/\nContent-Type: application/json\n\n{\n    \"name\": \"Laptop\",\n    \"price\": 50000\n}\n\nKey differences:\n\n    GET                                        POST\n\n    Retrieves data                             Submits data\n\n    Safe by HTTP semantics                     May change server state\n\n    Idempotent                                 Not inherently idempotent\n\n    Often uses query parameters                Commonly uses a request body\n\n    Responses may be cached                    Caching is less common\n\n\nGET requests can technically contain a body, but its semantics are not generally\ndefined, so APIs should not depend on it.",
        [
          [
            "text",
            "GET retrieves a representation of a resource. POST submits data for processing, commonly creating a resource."
          ],
          [
            "text",
            "Example GET:"
          ],
          [
            "code",
            "GET /api/products/?category=electronics"
          ],
          [
            "text",
            "Example POST:"
          ],
          [
            "code",
            "POST /api/products/\nContent-Type: application/json\n{\n  \"name\": \"Laptop\",\n  \"price\": 50000\n}"
          ],
          [
            "text",
            "Key differences:"
          ],
          [
            "table",
            [
              [
                "GET",
                "POST"
              ],
              [
                "Retrieves data",
                "Submits data"
              ],
              [
                "Safe by HTTP semantics",
                "May change server state"
              ],
              [
                "Idempotent",
                "Not inherently idempotent"
              ],
              [
                "Often uses query parameters",
                "Commonly uses a request body"
              ],
              [
                "Responses may be cached",
                "Caching is less common"
              ]
            ]
          ],
          [
            "text",
            "GET requests can technically contain a body, but its semantics are not generally defined, so APIs should not depend on it."
          ]
        ]
      ],
      [
        "18. How would you prevent a backend API from crashing if a database connection fails?",
        47,
        "Database failures should be handled gracefully, without hiding unexpected errors.\n\nStrategies include connection timeouts, controlled retries, health checks, logging,\nand returning HTTP 503 when the dependency is unavailable.\n\nDjango example:\n\n\n\n\n\nimport loggingfrom django.db import OperationalErrorfrom django.http import JsonR\nesponselogger = logging.getLogger(__name__)def get_products(request):    try:\n    products = list(            Product.objects.values(\"id\", \"name\")[:100]\n )        return JsonResponse({\"products\": products})    except OperationalError:\n        logger.exception(\"Database unavailable\")        return JsonResponse(\n       {\"error\": \"Service temporarily unavailable\"},            status=503\n )\n\nIn production, use bounded retries with backoff where appropriate. Avoid blindly\nretrying writes because an earlier attempt might have committed successfully.",
        [
          [
            "text",
            "Database failures should be handled gracefully, without hiding unexpected errors."
          ],
          [
            "text",
            "Strategies include connection timeouts, controlled retries, health checks, logging, and returning HTTP 503 when the dependency is unavailable."
          ],
          [
            "text",
            "Django example:"
          ],
          [
            "code",
            "import logging\nfrom django.db import OperationalError\nfrom django.http import JsonResponse\nlogger = logging.getLogger(__name__)\n\ndef get_products(request):\n    try:\n        products = list(\n            Product.objects.values(\"id\", \"name\")[:100]\n        )\n        return JsonResponse({\"products\": products})\n    except OperationalError:\n        logger.exception(\"Database unavailable\")\n        return JsonResponse(\n            {\"error\": \"Service temporarily unavailable\"},\n            status=503\n        )"
          ],
          [
            "text",
            "In production, use bounded retries with backoff where appropriate. Avoid blindly retrying writes because an earlier attempt might have committed successfully."
          ]
        ]
      ],
      [
        "19. Explain what caching is and how it can improve the performance of a backend system.",
        48,
        "Caching stores frequently accessed or expensive-to-compute data in a faster\nstorage layer.\n\nFor example, a product catalog endpoint may query PostgreSQL repeatedly for the\nsame data.\n\nWith Redis caching:\n\nDjango example:\nfrom django.core.cache import cachedef get_product(product_id):    key = f\"produc\nt:{product_id}\"    product = cache.get(key)    if product is None:        product\n = Product.objects.get(id=product_id)        cache.set(key, product, timeout=300)\n    return product\n\nBenefits include reduced database load, lower latency, and higher throughput.\n\nInterview detail: The hard part of caching is often invalidation. Common\nstrategies include TTL expiration, explicit invalidation on writes, and versioned\ncache keys.",
        [
          [
            "text",
            "Caching stores frequently accessed or expensive-to-compute data in a faster storage layer."
          ],
          [
            "text",
            "For example, a product catalog endpoint may query PostgreSQL repeatedly for the same data."
          ],
          [
            "text",
            "With Redis caching:"
          ],
          [
            "flow",
            "Request → Redis cache → Cache hit: return data / Cache miss: query database, populate cache, return data"
          ],
          [
            "text",
            "Django example:"
          ],
          [
            "code",
            "from django.core.cache import cache\n\ndef get_product(product_id):\n    key = f\"product:{product_id}\"\n    product = cache.get(key)\n    if product is None:\n        product = Product.objects.get(id=product_id)\n        cache.set(key, product, timeout=300)\n    return product"
          ],
          [
            "text",
            "Benefits include reduced database load, lower latency, and higher throughput."
          ],
          [
            "text",
            "Interview detail: The hard part of caching is often invalidation. Common strategies include TTL expiration, explicit invalidation on writes, and versioned cache keys."
          ]
        ]
      ],
      [
        "20. How would you log errors in a backend application, and why is logging important?",
        48,
        "Logging records application events to help with debugging, monitoring, auditing,\nand incident investigation.\n\nPython example:\nimport logginglogger = logging.getLogger(__name__)def process_order(order_id):\n try:        process_payment(order_id)    except PaymentError:        logger.exce\nption(            \"Payment processing failed for order %s\",            order_id\n      )        raise\n\nCommon log levels:\n\n\n\n\n\n Level                                        Usage\n\n DEBUG                                        Detailed debugging\n\n INFO                                         Normal operational events\n\n WARNING                                      Potential problems\n\n ERROR                                        Operation failed\n\n CRITICAL                                     Severe application failure\n\n\nProduction logging should include request IDs, timestamps, service identifiers,\nand relevant contextual metadata.\n\nNever log passwords, authentication tokens, or unnecessary sensitive information.",
        [
          [
            "text",
            "Logging records application events to help with debugging, monitoring, auditing, and incident investigation."
          ],
          [
            "text",
            "Python example:"
          ],
          [
            "code",
            "import logging\nlogger = logging.getLogger(__name__)\n\ndef process_order(order_id):\n    try:\n        process_payment(order_id)\n    except PaymentError:\n        logger.exception(\n            \"Payment processing failed for order %s\",\n            order_id\n        )\n        raise"
          ],
          [
            "text",
            "Common log levels:"
          ],
          [
            "table",
            [
              [
                "Level",
                "Usage"
              ],
              [
                "DEBUG",
                "Detailed debugging"
              ],
              [
                "INFO",
                "Normal operational events"
              ],
              [
                "WARNING",
                "Potential problems"
              ],
              [
                "ERROR",
                "Operation failed"
              ],
              [
                "CRITICAL",
                "Severe application failure"
              ]
            ]
          ],
          [
            "text",
            "Production logging should include request IDs, timestamps, service identifiers, and relevant contextual metadata."
          ],
          [
            "text",
            "Never log passwords, authentication tokens, or unnecessary sensitive information."
          ]
        ]
      ],
      [
        "21. How would you design a scalable URL shortening service like Bitly that handles millions of requests per day?",
        49,
        "A URL shortener converts a long URL into a short identifier.\n\nExample:\nhttps://example.com/articles/backend-system-design\n             ↓\nhttps://short.ly/aB92x\n\nCore requirements: Generate unique short codes, redirect quickly, support\ncustom expiration, and handle heavy read traffic.\n\nDatabase schema:\nCREATE TABLE urls (\n    id BIGSERIAL PRIMARY KEY,\n    short_code VARCHAR(16) UNIQUE NOT NULL,\n    original_url TEXT NOT NULL,\n    created_at TIMESTAMP NOT NULL,\n    expires_at TIMESTAMP NULL\n);\n\nShort-code generation: Use Base62 encoding of unique IDs, or generate random\ncodes with collision checking. Sequential IDs are simple but predictable.\n\nRedirect flow:\n\n1. Client requests /aB92x.\n\n2. Application checks Redis.\n\n\n\n3. On cache hit, return a redirect.\n\n4. On cache miss, query the database.\n\n5. Populate the cache and redirect.\n\nUse HTTP 302 or 307 when redirect destinations may change; 301 or 308 for\nintentionally permanent mappings.\n\nScaling considerations: Stateless application replicas, database read replicas\nwhere appropriate, caching, rate limiting, abuse prevention, and asynchronous\nanalytics.\n\nInterview takeaway: Since redirects greatly outnumber URL creations, optimize\nthe read path first.",
        [
          [
            "text",
            "A URL shortener converts a long URL into a short identifier."
          ],
          [
            "text",
            "Example:"
          ],
          [
            "code",
            "https://example.com/articles/backend-system-design\n             ↓\nhttps://short.ly/aB92x"
          ],
          [
            "text",
            "Core requirements: Generate unique short codes, redirect quickly, support custom expiration, and handle heavy read traffic."
          ],
          [
            "text",
            "Database schema:"
          ],
          [
            "code",
            "CREATE TABLE urls (\n    id BIGSERIAL PRIMARY KEY,\n    short_code VARCHAR(16) UNIQUE NOT NULL,\n    original_url TEXT NOT NULL,\n    created_at TIMESTAMP NOT NULL,\n    expires_at TIMESTAMP NULL\n);"
          ],
          [
            "text",
            "Short-code generation: Use Base62 encoding of unique IDs, or generate random codes with collision checking. Sequential IDs are simple but predictable."
          ],
          [
            "text",
            "Redirect flow:"
          ],
          [
            "text",
            "1. Client requests /aB92x."
          ],
          [
            "text",
            "2. Application checks Redis."
          ],
          [
            "text",
            "3. On cache hit, return a redirect."
          ],
          [
            "text",
            "4. On cache miss, query the database."
          ],
          [
            "text",
            "5. Populate the cache and redirect."
          ],
          [
            "text",
            "Use HTTP 302 or 307 when redirect destinations may change; 301 or 308 for intentionally permanent mappings."
          ],
          [
            "text",
            "Scaling considerations: Stateless application replicas, database read replicas where appropriate, caching, rate limiting, abuse prevention, and asynchronous analytics."
          ],
          [
            "text",
            "Interview takeaway: Since redirects greatly outnumber URL creations, optimize the read path first."
          ]
        ]
      ],
      [
        "22. Explain the trade-offs between monolithic and microservices architectures in terms of deployment, scalability, and maintenance.",
        50,
        "A monolith packages multiple application capabilities into one deployable\napplication.\n\nMicroservices separate capabilities into independently deployable services.\n\n Aspect                       Monolith                         Microservices\n\n Deployment                   Usually one application          Multiple services\n\n Scaling                      Often scale entire application   Scale individual services\n\n Development                  Simpler initially                More coordination\n\n Communication                In-process calls                 Network calls/events\n\n Transactions                 Easier within one DB             Distributed consistency\n                                                               challenges\n\n Operations                   Lower initial overhead           More monitoring and\n                                                               infrastructure\n\n Failure isolation            Shared process risks             Better isolation if designed\n                                                               well\n\n\nExample e-commerce microservices:\nOrder Service\nPayment Service\nInventory Service\nNotification Service\n\nA checkout might involve multiple services, creating challenges such as partial\nfailure, retries, idempotency, and distributed transactions.\n\nWhen to choose: Start with a modular monolith when team size and complexity\nare limited. Consider microservices when independent scaling, deployment\n\n\n\n\nautonomy, or organizational boundaries justify the additional operational cost.",
        [
          [
            "text",
            "A monolith packages multiple application capabilities into one deployable application."
          ],
          [
            "text",
            "Microservices separate capabilities into independently deployable services."
          ],
          [
            "table",
            [
              [
                "Aspect",
                "Monolith",
                "Microservices"
              ],
              [
                "Deployment",
                "Usually one application",
                "Multiple services"
              ],
              [
                "Scaling",
                "Often scale entire application",
                "Scale individual services"
              ],
              [
                "Development",
                "Simpler initially",
                "More coordination"
              ],
              [
                "Communication",
                "In-process calls",
                "Network calls/events"
              ],
              [
                "Transactions",
                "Easier within one DB",
                "Distributed consistency challenges"
              ],
              [
                "Operations",
                "Lower initial overhead",
                "More monitoring and infrastructure"
              ],
              [
                "Failure isolation",
                "Shared process risks",
                "Better isolation if designed well"
              ]
            ]
          ],
          [
            "text",
            "Example e-commerce microservices:"
          ],
          [
            "code",
            "Order Service\nPayment Service\nInventory Service\nNotification Service"
          ],
          [
            "text",
            "A checkout might involve multiple services, creating challenges such as partial failure, retries, idempotency, and distributed transactions."
          ],
          [
            "text",
            "When to choose: Start with a modular monolith when team size and complexity are limited. Consider microservices when independent scaling, deployment autonomy, or organizational boundaries justify the additional operational cost."
          ]
        ]
      ],
      [
        "23. How would you architect a real-time chat application backend to support thousands of concurrent users?",
        51,
        "A chat application requires persistent bidirectional communication, message\nstorage, authentication, and efficient delivery.\n\nWebSockets are a common choice because they allow clients and servers to\nexchange messages over a persistent connection.\n\nA typical message flow:\n\n1. User establishes an authenticated WebSocket connection.\n\n2. Server validates the user's permission to join a conversation.\n\n3. User sends a message with a unique client message ID.\n\n4. Backend persists the message.\n\n5. Backend publishes a delivery event.\n\n6. Connected recipients receive the message.\n\n7. Offline users retrieve missed messages after reconnecting.\n\nFor Django, use ASGI and Django Channels or another WebSocket-capable\nframework.\n\nScaling: Multiple WebSocket server instances, Redis or a durable event broker,\ndatabase indexing, connection limits, heartbeat handling, and backpressure.\n\nRedis Pub/Sub is useful for live fan-out, but messages are not durably retained for\ndisconnected consumers. Persist messages separately.",
        [
          [
            "text",
            "A chat application requires persistent bidirectional communication, message storage, authentication, and efficient delivery."
          ],
          [
            "text",
            "WebSockets are a common choice because they allow clients and servers to exchange messages over a persistent connection."
          ],
          [
            "text",
            "A typical message flow:"
          ],
          [
            "text",
            "1. User establishes an authenticated WebSocket connection."
          ],
          [
            "text",
            "2. Server validates the user's permission to join a conversation."
          ],
          [
            "text",
            "3. User sends a message with a unique client message ID."
          ],
          [
            "text",
            "4. Backend persists the message."
          ],
          [
            "text",
            "5. Backend publishes a delivery event."
          ],
          [
            "text",
            "6. Connected recipients receive the message."
          ],
          [
            "text",
            "7. Offline users retrieve missed messages after reconnecting."
          ],
          [
            "text",
            "For Django, use ASGI and Django Channels or another WebSocket-capable framework."
          ],
          [
            "text",
            "Scaling: Multiple WebSocket server instances, Redis or a durable event broker, database indexing, connection limits, heartbeat handling, and backpressure."
          ],
          [
            "text",
            "Redis Pub/Sub is useful for live fan-out, but messages are not durably retained for disconnected consumers. Persist messages separately."
          ]
        ]
      ],
      [
        "24. What strategies would you use to ensure high availability in a distributed system?",
        51,
        "High availability means keeping a service operational despite failures.\n\nKey techniques:\n\n• Redundancy: Run multiple application instances.\n\n• Load balancing: Route traffic to healthy instances.\n\n• Replication: Maintain redundant copies of data.\n\n• Failover: Switch to healthy infrastructure after a failure.\n\n• Health checks: Detect unhealthy instances.\n\n• Timeouts and circuit breakers: Prevent cascading failures.\n\n• Multi-AZ deployment: Reduce dependence on one availability zone.\n\n• Monitoring: Detect failures and measure recovery.\n\n\n\nAvailability is commonly measured as:\n\n\\[ Availability=\\frac{Uptime}{Total Time}\\times100 \\]\n\nApproximate annual downtime budgets\n\n 99%                                          3.65 days\n\n 99.9%                                        8.76 hours\n\n 99.99%                                       52.56 minutes\n\n 99.999%                                      5.26 minutes\n\n\nInterview detail: Replication alone is not enough. You also need tested failover,\nbackups, disaster recovery, and clear recovery objectives such as RTO and RPO.",
        [
          [
            "text",
            "High availability means keeping a service operational despite failures."
          ],
          [
            "text",
            "Key techniques:"
          ],
          [
            "text",
            "• Redundancy: Run multiple application instances."
          ],
          [
            "text",
            "• Load balancing: Route traffic to healthy instances."
          ],
          [
            "text",
            "• Replication: Maintain redundant copies of data."
          ],
          [
            "text",
            "• Failover: Switch to healthy infrastructure after a failure."
          ],
          [
            "text",
            "• Health checks: Detect unhealthy instances."
          ],
          [
            "text",
            "• Timeouts and circuit breakers: Prevent cascading failures."
          ],
          [
            "text",
            "• Multi-AZ deployment: Reduce dependence on one availability zone."
          ],
          [
            "text",
            "• Monitoring: Detect failures and measure recovery."
          ],
          [
            "text",
            "Availability is commonly measured as:"
          ],
          [
            "text",
            "\\[ Availability=\\frac{Uptime}{Total Time}\\times100 \\]"
          ],
          [
            "text",
            "Approximate annual downtime budgets"
          ],
          [
            "table",
            [
              [
                "Availability",
                "Annual downtime"
              ],
              [
                "99%",
                "3.65 days"
              ],
              [
                "99.9%",
                "8.76 hours"
              ],
              [
                "99.99%",
                "52.56 minutes"
              ],
              [
                "99.999%",
                "5.26 minutes"
              ]
            ]
          ],
          [
            "text",
            "Interview detail: Replication alone is not enough. You also need tested failover, backups, disaster recovery, and clear recovery objectives such as RTO and RPO."
          ]
        ]
      ],
      [
        "25. Design a rate-limiting system for an API that restricts users to 100 requests per minute.",
        52,
        "A rate limiter restricts how frequently a client can access an API.\n\nFor this requirement, one simple design is a fixed-window counter backed by\nRedis.\nimport timedef is_allowed(redis_client, user_id):    window = int(time.time()) //\n 60    key = f\"rate:{user_id}:{window}\"    count = redis_client.incr(key)    if c\nount == 1:        redis_client.expire(key, 120)    return count <= 100\n\nThis demonstrates the basic idea, but INCR and EXPIRE should be combined\natomically in production to avoid a counter without expiration after a crash.\n\nRequest flow:\n\n1. Identify the authenticated user.\n\n2. Construct the current time-window key.\n\n3. Atomically increment the counter.\n\n4. Allow requests up to 100.\n\n5. Return HTTP 429 when exceeded.\n\nExample:\nHTTP/1.1 429 Too Many Requests\nRetry-After: 30\n\nImportant edge case: A fixed-window limiter can permit 200 requests in a short\ninterval around a minute boundary.\n\nFor stricter enforcement, use a sliding-window log/counter or token-bucket\nalgorithm, with atomic Redis operations.",
        [
          [
            "text",
            "A rate limiter restricts how frequently a client can access an API."
          ],
          [
            "text",
            "For this requirement, one simple design is a fixed-window counter backed by Redis."
          ],
          [
            "code",
            "import time\n\ndef is_allowed(redis_client, user_id):\n    window = int(time.time()) // 60\n    key = f\"rate:{user_id}:{window}\"\n    count = redis_client.incr(key)\n    if count == 1:\n        redis_client.expire(key, 120)\n    return count <= 100"
          ],
          [
            "text",
            "This demonstrates the basic idea, but INCR and EXPIRE should be combined atomically in production to avoid a counter without expiration after a crash."
          ],
          [
            "text",
            "Request flow:"
          ],
          [
            "text",
            "1. Identify the authenticated user."
          ],
          [
            "text",
            "2. Construct the current time-window key."
          ],
          [
            "text",
            "3. Atomically increment the counter."
          ],
          [
            "text",
            "4. Allow requests up to 100."
          ],
          [
            "text",
            "5. Return HTTP 429 when exceeded."
          ],
          [
            "text",
            "Example:"
          ],
          [
            "code",
            "HTTP/1.1 429 Too Many Requests\nRetry-After: 30"
          ],
          [
            "text",
            "Important edge case: A fixed-window limiter can permit 200 requests in a short interval around a minute boundary."
          ],
          [
            "text",
            "For stricter enforcement, use a sliding-window log/counter or token-bucket algorithm, with atomic Redis operations."
          ]
        ]
      ],
      [
        "26. How would you handle database schema migrations in a zero-downtime deployment?",
        53,
        "Zero-downtime migrations require old and new application versions to work while\ndeployment is in progress.\n\nA common strategy is expand → migrate → contract.\n\nSuppose you want to rename full_name to display_name.\n\nPhase 1 — Expand\n\nAdd the new nullable column without removing the old one.\nALTER TABLE users\nADD COLUMN display_name VARCHAR(255);\n\nPhase 2 — Migrate\n\nDeploy application code that can read old and new data and safely populate both\ncolumns. Backfill existing rows in controlled batches.\n\nPhase 3 — Switch\n\nMove reads to the new column after verifying the backfill and ensuring writes\nremain consistent.\n\nPhase 4 — Contract\n\nAfter all application instances stop using the old column, remove it in a later\ndeployment.\n\nOther precautions include creating indexes concurrently where supported,\navoiding long-running locks, monitoring replication lag, and rehearsing migrations\non production-like data.\n\nInterview takeaway: Backward-compatible database changes are essential\nbecause rolling deployments temporarily run multiple application versions.",
        [
          [
            "text",
            "Zero-downtime migrations require old and new application versions to work while deployment is in progress."
          ],
          [
            "text",
            "A common strategy is expand → migrate → contract."
          ],
          [
            "text",
            "Suppose you want to rename full_name to display_name."
          ],
          [
            "text",
            "Phase 1 — Expand"
          ],
          [
            "text",
            "Add the new nullable column without removing the old one."
          ],
          [
            "code",
            "ALTER TABLE users\nADD COLUMN display_name VARCHAR(255);"
          ],
          [
            "text",
            "Phase 2 — Migrate"
          ],
          [
            "text",
            "Deploy application code that can read old and new data and safely populate both columns. Backfill existing rows in controlled batches."
          ],
          [
            "text",
            "Phase 3 — Switch"
          ],
          [
            "text",
            "Move reads to the new column after verifying the backfill and ensuring writes remain consistent."
          ],
          [
            "text",
            "Phase 4 — Contract"
          ],
          [
            "text",
            "After all application instances stop using the old column, remove it in a later deployment."
          ],
          [
            "text",
            "Other precautions include creating indexes concurrently where supported, avoiding long-running locks, monitoring replication lag, and rehearsing migrations on production-like data."
          ],
          [
            "text",
            "Interview takeaway: Backward-compatible database changes are essential because rolling deployments temporarily run multiple application versions."
          ]
        ]
      ],
      [
        "27. Explain how you'd design a content delivery system with low latency for global users.",
        53,
        "The goal is to serve content from infrastructure geographically close to users.\n\nA Content Delivery Network (CDN) caches content at distributed edge\nlocations.\n\nDesign components:\n\n1. Store original files in durable object storage such as Amazon S3.\n\n2. Put a CDN such as CloudFront in front of the origin.\n\n3. Use edge caching for images, videos, CSS, and JavaScript.\n\n4. Configure appropriate cache-control headers.\n\n\n\n\n\n5. Use compression, optimized image formats, and HTTP/2 or HTTP/3 where\nsupported.\n\n6. Use versioned asset URLs for efficient invalidation.\n\nFor personalized or dynamic content, use regional application infrastructure and\ncarefully designed caching rules.\n\nInterview takeaway: CDN caching reduces latency and origin load, but global\nperformance also depends on cache hit ratio, origin placement, network routing,\nand content size.",
        [
          [
            "text",
            "The goal is to serve content from infrastructure geographically close to users."
          ],
          [
            "text",
            "A Content Delivery Network (CDN) caches content at distributed edge locations."
          ],
          [
            "text",
            "Design components:"
          ],
          [
            "text",
            "1. Store original files in durable object storage such as Amazon S3."
          ],
          [
            "text",
            "2. Put a CDN such as CloudFront in front of the origin."
          ],
          [
            "text",
            "3. Use edge caching for images, videos, CSS, and JavaScript."
          ],
          [
            "text",
            "4. Configure appropriate cache-control headers."
          ],
          [
            "text",
            "5. Use compression, optimized image formats, and HTTP/2 or HTTP/3 where supported."
          ],
          [
            "text",
            "6. Use versioned asset URLs for efficient invalidation."
          ],
          [
            "text",
            "For personalized or dynamic content, use regional application infrastructure and carefully designed caching rules."
          ],
          [
            "text",
            "Interview takeaway: CDN caching reduces latency and origin load, but global performance also depends on cache hit ratio, origin placement, network routing, and content size."
          ]
        ]
      ],
      [
        "28. What's the difference between horizontal and vertical scaling, and when would you choose one over the other?",
        54,
        "Vertical scaling increases the resources of an existing machine.\n\nExample:\n4 CPU / 8 GB RAM\n        ↓\n16 CPU / 64 GB RAM\n\nHorizontal scaling adds more machines or application instances.\nServer 1\nServer 2\nServer 3\nServer 4\n\n\n Vertical scaling                             Horizontal scaling\n\n Bigger machine                               More machines\n\n Simpler initially                            Requires distributed design\n\n Hardware limits                              Greater scaling potential\n\n May require downtime                         Can scale with little downtime\n\n Single-machine failure risk                  Can provide redundancy\n\n\nChoose vertical scaling when a workload is difficult to distribute or when\nsimplicity is more valuable.\n\nChoose horizontal scaling when you need high availability, independent capacity\ngrowth, and the workload can be distributed effectively.\n\nInterview detail: Stateless API servers are generally easier to scale horizontally\nthan stateful database systems.",
        [
          [
            "text",
            "Vertical scaling increases the resources of an existing machine."
          ],
          [
            "text",
            "Example:"
          ],
          [
            "code",
            "4 CPU / 8 GB RAM\n        ↓\n16 CPU / 64 GB RAM"
          ],
          [
            "text",
            "Horizontal scaling adds more machines or application instances."
          ],
          [
            "code",
            "Server 1\nServer 2\nServer 3\nServer 4"
          ],
          [
            "table",
            [
              [
                "Vertical scaling",
                "Horizontal scaling"
              ],
              [
                "Bigger machine",
                "More machines"
              ],
              [
                "Simpler initially",
                "Requires distributed design"
              ],
              [
                "Hardware limits",
                "Greater scaling potential"
              ],
              [
                "May require downtime",
                "Can scale with little downtime"
              ],
              [
                "Single-machine failure risk",
                "Can provide redundancy"
              ]
            ]
          ],
          [
            "text",
            "Choose vertical scaling when a workload is difficult to distribute or when simplicity is more valuable."
          ],
          [
            "text",
            "Choose horizontal scaling when you need high availability, independent capacity growth, and the workload can be distributed effectively."
          ],
          [
            "text",
            "Interview detail: Stateless API servers are generally easier to scale horizontally than stateful database systems."
          ]
        ]
      ],
      [
        "29. How would you design a notification system that supports email, SMS, and push notifications with retry mechanisms?",
        55,
        "A scalable notification system should separate the API request from actual\ndelivery.\n\nComponents:\n\n• API service to accept notification requests.\n\n• Database to store notification status.\n\n• Queue such as RabbitMQ, SQS, or Redis-backed Celery.\n\n• Workers to process deliveries.\n\n• Provider integrations for email, SMS, and push.\n\n• Retry mechanism and dead-letter queue.\n\nExample Celery task:\nfrom celery import shared_task@shared_task(    bind=True,    autoretry_for=(Trans\nientProviderError,),    retry_backoff=True,    retry_jitter=True,    retry_kwargs\n={\"max_retries\": 5})def send_email_task(self, notification_id):    notification =\n Notification.objects.get(        id=notification_id    )    send_email(notificat\nion)\n\nFor production, use idempotency keys, delivery status tracking, provider timeouts,\nand retry only transient errors.\n\nCritical detail: A task queue typically provides at-least-once processing, so\nduplicate delivery is possible. Idempotency and provider-side deduplication are\nimportant.",
        [
          [
            "text",
            "A scalable notification system should separate the API request from actual delivery."
          ],
          [
            "text",
            "Components:"
          ],
          [
            "text",
            "• API service to accept notification requests."
          ],
          [
            "text",
            "• Database to store notification status."
          ],
          [
            "text",
            "• Queue such as RabbitMQ, SQS, or Redis-backed Celery."
          ],
          [
            "text",
            "• Workers to process deliveries."
          ],
          [
            "text",
            "• Provider integrations for email, SMS, and push."
          ],
          [
            "text",
            "• Retry mechanism and dead-letter queue."
          ],
          [
            "text",
            "Example Celery task:"
          ],
          [
            "code",
            "from celery import shared_task\n\n@shared_task(\n    bind=True,\n    autoretry_for=(TransientProviderError,\n),\n    retry_backoff=True,\n    retry_jitter=True,\n    retry_kwargs={\"max_retries\": 5})\n\ndef send_email_task(self, notification_id):\n    notification = Notification.objects.get(\n        id=notification_id\n    )\n    send_email(notification)"
          ],
          [
            "text",
            "For production, use idempotency keys, delivery status tracking, provider timeouts, and retry only transient errors."
          ],
          [
            "text",
            "Critical detail: A task queue typically provides at-least-once processing, so duplicate delivery is possible. Idempotency and provider-side deduplication are important."
          ]
        ]
      ],
      [
        "30. Describe how you'd implement a load balancer from scratch and handle session persistence.",
        55,
        "A load balancer distributes incoming requests among multiple backend servers.\n\nIts responsibilities include:\n\n• Selecting healthy backend instances.\n\n• Distributing requests.\n\n• Detecting failed servers.\n\n• Managing timeouts.\n\n• Supporting connection draining.\n\n• Optionally maintaining session affinity.\n\nBasic round-robin implementation\n\n\n\n\n\nfrom itertools import cycleservers = [    \"http://server1:8000\",    \"http://serve\nr2:8000\",    \"http://server3:8000\",]server_cycle = cycle(servers)def get_next_ser\nver():    return next(server_cycle)\n\nThis is only the backend-selection component, not a complete HTTP load balancer.\n\nA production implementation also needs an HTTP reverse proxy, connection\nmanagement, health checking, concurrency control, retries, and graceful\nshutdown.\n\nLoad-balancing algorithms:\n\n Algorithm                                    Description\n\n Round Robin                                  Requests rotate across servers\n\n Weighted Round Robin                         More traffic to higher-capacity servers\n\n Least Connections                            Prefer server with fewer active connections\n\n Consistent Hashing                           Stable mapping between keys and servers\n\n Random                                       Select a backend randomly\n\n\nSession persistence (sticky sessions) means routing subsequent requests from\nthe same user to the same backend.\n\nPossible implementations include a load-balancer cookie or consistent hashing\nbased on a stable session identifier.\n\nHowever, sticky sessions can create uneven traffic and complicate failover.\n\nA more scalable alternative is storing sessions in shared storage such as Redis or a\ndatabase, allowing requests to reach any healthy application instance.\n\nInterview takeaway: Prefer stateless application instances and shared session\nstorage when possible. Use sticky sessions only when application requirements\njustify them.",
        [
          [
            "text",
            "A load balancer distributes incoming requests among multiple backend servers."
          ],
          [
            "text",
            "Its responsibilities include:"
          ],
          [
            "text",
            "• Selecting healthy backend instances."
          ],
          [
            "text",
            "• Distributing requests."
          ],
          [
            "text",
            "• Detecting failed servers."
          ],
          [
            "text",
            "• Managing timeouts."
          ],
          [
            "text",
            "• Supporting connection draining."
          ],
          [
            "text",
            "• Optionally maintaining session affinity."
          ],
          [
            "text",
            "Basic round-robin implementation"
          ],
          [
            "code",
            "from itertools import cycle\nservers = [\n    \"http://server1:8000\",\n    \"http://server2:8000\",\n    \"http://server3:8000\",\n]\nserver_cycle = cycle(servers)\n\ndef get_next_server():\n    return next(server_cycle)"
          ],
          [
            "text",
            "This is only the backend-selection component, not a complete HTTP load balancer."
          ],
          [
            "text",
            "A production implementation also needs an HTTP reverse proxy, connection management, health checking, concurrency control, retries, and graceful shutdown."
          ],
          [
            "text",
            "Load-balancing algorithms:"
          ],
          [
            "table",
            [
              [
                "Algorithm",
                "Description"
              ],
              [
                "Round Robin",
                "Requests rotate across servers"
              ],
              [
                "Weighted Round Robin",
                "More traffic to higher-capacity servers"
              ],
              [
                "Least Connections",
                "Prefer server with fewer active connections"
              ],
              [
                "Consistent Hashing",
                "Stable mapping between keys and servers"
              ],
              [
                "Random",
                "Select a backend randomly"
              ]
            ]
          ],
          [
            "text",
            "Session persistence (sticky sessions) means routing subsequent requests from the same user to the same backend."
          ],
          [
            "text",
            "Possible implementations include a load-balancer cookie or consistent hashing based on a stable session identifier."
          ],
          [
            "text",
            "However, sticky sessions can create uneven traffic and complicate failover."
          ],
          [
            "text",
            "A more scalable alternative is storing sessions in shared storage such as Redis or a database, allowing requests to reach any healthy application instance."
          ],
          [
            "text",
            "Interview takeaway: Prefer stateless application instances and shared session storage when possible. Use sticky sessions only when application requirements justify them."
          ]
        ]
      ]
    ]
  }
];
