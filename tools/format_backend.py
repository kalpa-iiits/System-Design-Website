"""Recover semantic answer blocks from PDF coordinates and font metadata.

The advanced appendix in the textbook has some Python examples printed with hard
wraps and collapsed newlines. Restore their original whitespace without changing
the example's tokens.
"""
import re

# Exact boundaries between unindented statements lost in the PDF appendix.
BOUNDARIES = [
    'import os|DEBUG', '"true"|DATABASE_URL', '["DATABASE_URL"]|SECRET_KEY',
    'models|from django.conf', 'settings|class Post',
    'auto_now_add=True)|class Comment', 'generics|from rest_framework.permissions',
    'get_user_model|from rest_framework', 'IsAdminUser|User =', 'get_user_model()|class UserSerializer',
    '"email"]|class UserListView', 'import path|urlpatterns',
    'import logging|from django.db', 'OperationalError|from django.http',
    'JsonResponse|logger =', 'getLogger(__name__)|def get_products',
    'import cache|def get_product', 'import logging|logger =', 'getLogger(__name__)|def process_order',
    'import time|def is_allowed', 'import shared_task|@shared_task', '})|def send_email_task',
    'import cycle|servers =', ']|server_cycle', 'cycle(servers)|def get_next_server',
    'pending")|order.save', '# One instance|order.status', '"shipped"|order.save',
    'fields=["status"])|# Multiple rows', 'fields=["status"])|# Multiple instances',
    '# Multiple rows, one SQL update|Order.objects', '# Multiple instances|Order.objects',
    'status="processing")|# Multiple instances', 'batch_size=500)|# Multiple inserts',
    '# Multiple inserts|Order.objects', 'import transaction|with transaction.atomic',
    'import F|updated =', '+ 1)|if updated', 'all()|for order in orders',
    'OuterRef, Subquery|latest_order', 'order_by("-created_at"))|customers =',
    'import Exists|customers =', 'import Count|customers =', 'import Sum|result =',
    'counter = 0|def increment', 'import asyncio|async def', 'import sync_to_async|result =',
    ')|class Product', 'import timezone|product.deleted_at', 'timezone.now()|product.save',
    'data=request.data)|serializer.is_valid', 'data={"quantity": "5"})|print',
    'initial_data)|# {"quantity": "5"}', '# {"quantity": "5"}|serializer.is_valid',
    'raise_exception=True)|print', 'validated_data)|# {"quantity": 5}',
    '# {"quantity": 5}|print', 'serializer.data)|# {"quantity": 5}',
    'import transaction|class OrderSerializer', 'import hmac|import hashlib', 'import exception_handler|def custom_exception_handler',
    'import hashlib|expected =', 'hexdigest()|if not hmac',
    'check_password,)|hashed =', 'make_password("user_password")|is_valid =',
    '"orders",]|DATABASES', 'import serializers|class UserSerializer',
    'age": 15})|serializer.is_valid', 'IsAuthenticated|from rest_framework.views',
    'import APIView|class OrderView', 'import time|class TimingMiddleware',
]
# Only used for code which was collapsed by the source PDF. Preserve leading
# spaces lost to physical wrapping by joining the PDF spans without a separator.
def restore_flat_code(lines):
    s = ''.join(lines)
    for boundary in BOUNDARIES:
        old = boundary.replace('|', '')
        s = s.replace(old, boundary.replace('|', '\n'))
    # Source indentation is represented by four-space runs.
    s = re.sub(r'(?<=\S)( {4,})(?=\S)', r'\n\1', s)
    # Restore a few closing delimiters that were attached to the preceding line.
    s = s.replace(',]', ',\n]').replace(',)', ',\n)').replace('    }}', '    }\n}')
    # Separate adjacent declarations and decorators for readability.
    s = re.sub(r'(?m)^(?=(?:class |def |async def |@)\w)', '\n', s).strip('\n')
    return s

def line_text(line):
    return ''.join(''.join(x.itertext()) for x in line)

def lines_of(spans):
    lines=[]
    for x in spans:
        if not lines or abs(int(x.get('top'))-int(lines[-1][0].get('top'))) > 2 or int(x.get('left')) < int(lines[-1][-1].get('left')):
            lines.append([x])
        else: lines[-1].append(x)
    return lines

def table_rows(spans):
    # Headers identify column anchors, including when a header contains inline code.
    header=[x for x in spans if x.get('font') in ('6','13')]
    y0=int(header[0].get('top'))
    anchors=[]
    for x in header:
        left=int(x.get('left'))
        if abs(int(x.get('top'))-y0)<=2 and (not anchors or left > anchors[-1]+90):
            anchors.append(left)
    # Some columns are narrower than 90px; use body-cell starts to identify
    # the true anchors, excluding inline fragments.
    first_body=next((x for x in spans if x.get('font') not in ('6','13')),None)
    if first_body is not None:
        y=int(first_body.get('top'))
        starts=[int(x.get('left')) for x in spans if x.get('font') not in ('6','13') and abs(int(x.get('top'))-y)<=2]
        anchors=sorted(set(starts))
        # inline text fragments do not begin columns unless corroborated by header start
        header_starts={int(x.get('left')) for x in header if abs(int(x.get('top'))-y0)<=2}
        anchors=[x for x in anchors if x in header_starts]
    if len(anchors)<2: raise ValueError('Invalid table anchors')
    rows=[]; row=None; prev_y=None
    for line in lines_of(spans):
        y=int(line[0].get('top'))
        if row is None or y-prev_y>18:
            row=['']*len(anchors); rows.append(row)
        prev_y=y
        touched=set()
        for x in line:
            left=int(x.get('left'))
            col=max(i for i,a in enumerate(anchors) if a<=left+1)
            t=''.join(x.itertext())
            if row[col] and col not in touched: row[col]+=' '
            row[col]+=t
            touched.add(col)
    return rows

CODE_LINE = re.compile(r'''^(?:\s{2,}\S|[\]\)}][\]\)}.,;]*(?:\.\w.*)?$|\)\.\w|\w[\w.]*\([^)]*|(?:if|for|while|with|def|class|elif|else|try|except|finally)\b.*:$|(?:from \S+ import |import \S|@\w)|\w[\w.]*\s*(?:[+\-]?=)\s*\S|(?:SELECT|FROM|WHERE|JOIN|LEFT JOIN|ON|CREATE|ALTER|ADD|UPDATE|SET|AND|ORDER BY|LIMIT|PRIMARY KEY|PARTITION BY)\s+\S|(?:GET|POST|PUT|PATCH|DELETE|HTTP/\d)\s+[/\d]|(?:Authorization|Content-Type|Idempotency-Key|Retry-After):\s|python manage\.py |/api/|redis> |INCLUDE \(|FOR UPDATE;|\) PARTITION BY )''')
def code_like(line):
    t=line_text(line)
    if re.match(r'^(?:LEFT JOIN returns|CREATE INDEX CONCURRENTLY cannot|\w+=\w+: |async def creates|GET retrieves|POST submits|DELETE removes|PUT generally|PATCH applies|SET applies|SET stores|SET creates|SET sets|GET,|POST is|GET and|GET is|SELECT .* is |SELECT .* returns )',t):
        return False
    # Inline method calls at the beginning of an ordinary sentence aren't code.
    if re.match(r'^\w[\w.]*\([^)]*\)\s+[a-zA-Z]', t) and not re.match(r'^\w[\w.]*\([^)]*\)\s*(?:#|\.)',t):
        return False
    return bool(CODE_LINE.search(t))

def answer_blocks(spans, slug, number):
    out=[]; group=[]; kind=None; last=None
    def flush():
        nonlocal group, kind, last
        if not group:return
        ts=[line_text(l) for l in group]
        if kind=='code':
            # First text paragraph in question 12 was printed in code font.
            if slug=='python' and number==12 and ts[0].startswith('async def creates'):
                out.append(['text',''.join(ts[:2])]); ts=ts[2:]
            if ts:
                flattened = slug in ('advanced-django','advanced-drf','practice') and any(re.search(r'\S {4,}\S',t) or len(t)>=78 for t in ts) and not re.match(r'^(?:CREATE|SELECT|ALTER|UPDATE|GET |POST |HTTP/)',ts[0]) and not all(t.strip().startswith(('{','}', '"','[',']')) or t.startswith(' ') for t in ts)
                if flattened:
                    code=restore_flat_code(ts)
                else: code='\n'.join(ts)
                out.append(['code',code])
        else:
            out.append(['text',' '.join(t.strip() for t in ts)])
        group=[]; kind=None; last=None
    i=0
    while i<len(spans):
        x=spans[i]
        if x.get('font') in ('6','13'):
            flush(); j=i+1
            while j<len(spans) and spans[j].get('font') in ('6','7','11','13') and int(spans[j].get('left'))>=74:
                j+=1
            out.append(['table',table_rows(spans[i:j])]); i=j; continue
        # collect one visual line, including mixed inline font runs
        line=[x]; i+=1
        while i<len(spans) and abs(int(spans[i].get('top'))-int(x.get('top')))<=2 and int(spans[i].get('left'))>=int(line[-1].get('left')) and spans[i].get('_page')==x.get('_page'):
            line.append(spans[i]);i+=1
        t=line_text(line)
        mono=all(y.get('font')=='9' for y in line)
        standalone = re.match(r'^(?:python manage\.py |(?:GET|POST|PATCH|PUT|DELETE) /|/api/|Authorization: Bearer )',t)
        newkind='code' if mono or standalone or (code_like(line) and (kind=='code' or any(y.get('font')=='9' for y in spans[max(0,i-5):i+4]))) else 'text'
        y=int(x.get('top')); page=x.get('_page')
        continuation = kind=='text' and newkind=='text' and last and page!=last[0] and bool(re.match(r'^[a-z]',t)) and not line_text(group[-1]).endswith(('.',':','?','!'))
        if kind!=newkind or (kind=='text' and last and (page!=last[0] or y-last[1]>19) and not continuation):
            flush()
        if kind=='code' and last and page==last[0] and y-last[1]>19 and newkind=='code':
            # blank lines within an example are handled by the code formatter
            pass
        group.append(line);kind=newkind;last=(page,y)
    flush()
    if slug=='django' and number==22:
        # Keep the example illustrative, but use valid keyword-argument placeholders.
        for b in out:
            if b[0]=='code':
                b[1]=b[1].replace('Order.objects.create(...)','Order.objects.create(**order_fields)').replace('Payment.objects.create(order=order, ...)','Payment.objects.create(order=order, **payment_fields)')
    # Two early comparisons are typeset as alternating paragraphs rather than tables.
    if (slug,number) in {('drf',36),('postgresql',52)}:
        cells=[t for _,t in out[:10]]
        out=[['table',[cells[i:i+2] for i in range(0,10,2)]]]+out[10:]
    if slug=='practice' and number==24:
        for k,t in out:
            if k=='table' and t[0][0]=='99%':
                t.insert(0,['Availability','Annual downtime'])
    if slug=='practice' and number==30:
        out=[b for b in out if not (b[0]=='text' and b[1] in ('Final interview revision — Most important concepts','For a backend engineer interview, these are the concepts worth prioritizing:'))]
    if slug=='practice' and number==20:
        out=[b for b in out if not (b[0]=='text' and b[1].startswith('These questions focus more on system design'))]
    # Some prose headings introduce a diagram in the PDF that was not text-extractable.
    # Supply the relationships as readable text rather than showing an empty heading.
    if slug=='advanced-drf' and number==141:
        out.insert(1,['flow','Django middleware → DRF Request → Authentication → Permissions → Throttling → View → Response rendering → Django response middleware'])
    if slug=='practice' and number==14:
        i=out.index(['text','Relationships:'])
        out[i+1:i+1]=[['text','User → Posts (one-to-many).'],['text','Post → Comments (one-to-many).'],['text','User → Comments (one-to-many).']]
    if slug=='practice' and number==19:
        i=out.index(['text','With Redis caching:'])
        out.insert(i+1,['flow','Request → Redis cache → Cache hit: return data / Cache miss: query database, populate cache, return data'])
    return out

def formatted_chapters(chapters, specs, xml_pages):
    for chapter,spec in zip(chapters,specs):
        slug,_,first,last,start_num,end_num=spec
        bodies={}; current=None
        for pg in xml_pages[first-1:last]:
            page=pg.get('number')
            if slug=='practice' and int(page)==57:break
            spans=pg.findall('text');i=0
            while i<len(spans):
                x=spans[i]; f=x.get('font'); t=''.join(x.itertext());i+=1
                if f=='4':continue
                if f=='8' and x.get('left')=='66' and re.match(r'^\d+\. ',t):
                    current=int(t.split('.')[0]);bodies[current]=[]
                    while i<len(spans) and spans[i].get('font') in ('8','12') and not re.match(r'^\d+\. ',''.join(spans[i].itertext())):i+=1
                    continue
                if f=='5':
                    # section headings are separate from the answer
                    continue
                if current is not None:
                    x.set('_page',page);bodies[current].append(x)
        for number,question in zip(range(start_num,end_num+1),chapter['questions']):
            question.append(answer_blocks(bodies[number],slug,number))
    return chapters
