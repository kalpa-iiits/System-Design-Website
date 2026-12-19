// Each entry describes the reading order of one source figure. Comparisons
// use an array of entries without directional edges.
const mcpStudyPaths = {
  44:['The MCP trilogy','Why MCP exists > What the protocol standardizes > How to connect hosts and servers'],
  47:['Learning in the age of AI',['Rapid AI growth','New libraries and papers','New products daily','Obsolete roadmaps','Limited time for teachers and learners']],
  50:['Newsletter production',{Traditional:'Manual research > Manual writing > Manual design > Manual sending',MCP:'Research with MCP tools > AI content creation > AI design > Send via Mailchimp'}],
  53:['Newsletter structure',['Introduction','Big story of the week','Quick updates','Top research papers','Top GitHub repositories','Quick tutorial','Top AI products','Top X posts','Closing notes']],
  61:['Newsletter research','Review ideas, performance data, and feedback > Claude AI selects topics > Search the web, X, GitHub, Product Hunt, and arXiv > Save five research files'],
  67:['Editing the newsletter','Collect five research files > Load the sample newsletter template > Claude AI combines and formats the material > Save the final Markdown draft'],
  75:['Designing the newsletter','Load the final draft > Supply the design requirements > Generate HTML and plain text > Save the email and fallback version'],
  85:['Configuring MCP servers','Open the desktop configuration > Define each server command and arguments > Protocol handler connects > Tools become available'],
  87:['Three newsletter prompts','Research phase > Editing phase > Designing phase'],
  91:['Newsletter automation overview',['Universal adapter','MCP architecture','Three-part course','Learning challenges','Newsletter automation','Server tools','Configuration','Benefits']],
  100:['ChatGPT adoption timeline','Public launch > One million users > One hundred million users'],
  105:['Interaction models',{Conversational:'Human > Natural conversation > AI',Traditional:'Human > Button press > Machine > Result'}],
  109:['Three waves of adoption','Pure wonder > Professional adoption > API revolution'],
  113:['Sharing early chatbot responses',{LinkedIn:'ChatGPT response > Take screenshot > Share on LinkedIn > Wider awareness',Instagram:'ChatGPT response > Take screenshot > Share on Instagram > Wider awareness',WhatsApp:'ChatGPT response > Take screenshot > Share on WhatsApp > Wider awareness'}],
  118:['LLM adoption','Explore model capabilities > Adopt specialized professional tools > Integrate models through APIs'],
  119:['Unified AI agent',{Context:'User > Unified AI agent > Understand the entire work context',Action:'User > Unified AI agent > Solve a problem'}],
  123:['Fragmented context',['Notion AI','Slack AI','VS Code AI','Microsoft Teams AI','Context juggling and data silos']],
  126:['Conversation context','Ask about quantum physics > Store the exchange in context > Ask for learning resources > Add resources to context > Ask about difficulty > Use the earlier topic to answer'],
  130:['Developer tools',['Jira for tasks','GitHub for code','MySQL for data','Google Drive for documentation','Slack for communication']],
  132:['Starting implementation','Receive a Jira ticket > Pull code from GitHub > Inspect the database schema > Read security guidance > Check team discussions > Start implementation'],
  136:['Manual context assembly','Collect the ticket and code > Copy schema and security documentation > Copy team discussions > Assemble the context in Claude > Ask the first question'],
  140:['Copy-paste limitations',['Scaling limits','Time per question','Developer as data mover','Manual context tracking']],
  144:['Function calling timeline','ChatGPT launch > Function calling released > Tool ecosystem expands'],
  148:['Reading a file through a tool','User requests file contents > LLM scans the function registry > Match the file-loading function > Call it with the filename > Return contents > Answer the user'],
  154:['A manager queries multiple tools',['Expense lookup','Weather lookup','Calendar lookup','Drive lookup','Slack lookup','Summarize the results']],
  158:['Integration complexity',{Before:'Chatbot > Service-specific integration > External service',After:'Chatbot > Standard MCP interface > Service integration'}],
  161:['Per-integration differences',['API patterns','Authentication methods','Data formats','Error handling and retries']],
  163:['Scattered credentials',['Workspace','Slack API key','GitHub token','Drive OAuth credentials','Database credentials']],
  169:['Clients and service servers',{Drive:'MCP client > MCP protocol > Google Drive server',GitHub:'MCP client > MCP protocol > GitHub server',Slack:'MCP client > MCP protocol > Slack server'}],
  173:['Traditional weather integration','Client get_weather function > HTTP request > Server weather endpoint'],
  177:['Weather integration with MCP','Client connects and calls > MCP protocol > Server handles service logic'],
  179:['MCP server responsibilities',['Authentication','Business logic','Data format translation','Rate limiting','Error handling']],
  183:['Integration counts',['Before MCP: three chatbots × five services = fifteen integrations','After MCP: three clients + five servers = eight integrations']],
  187:['Handling an upstream API change','Drive API changes > MCP server updates its integration > AI client continues its usual request > Server returns the result'],
  193:['Adoption trajectory in the guide',['Early adopters','Mainstream adoption','Industry standard','Universal integration']],
  202:['Host and server architecture',{Model:'User > Host application > LLM > Host application > User',Service:'User > Host application > Service server > Host application > User'}],
  206:['The client layer','Host logic consults the LLM > Host selects its MCP client > Client sends a protocol message > Server responds > Client returns data to host logic'],
  210:['Communication flow with client','User asks about recent commits > Host generates a high-level request > Client converts the request to JSON-RPC > Server executes the operation > Client translates the response > Host answers the user'],
  214:['One client per server',{GitHub:'Host logic > Client 1 > GitHub server',Slack:'Host logic > Client 2 > Slack server',Drive:'Host logic > Client 3 > Google Drive server'}],
  216:['Smartphone analogy',['Host: smartphone','Client: dedicated SIM','Server: network provider','One client connects to one server']],
  219:['Independent channels',['GitHub channel','Slack channel','Drive channel','Channels operate in isolation']],
  221:['Parallel task execution',{Sequential:'Start GitHub task > Finish GitHub task > Start Slack task > Finish Slack task',Parallel:'Start GitHub and Slack tasks together > Both run independently > Both finish within the same interval'}],
  225:['The client as a protocol bridge','Host supplies prompt and context > LLM identifies DataFetch > Host asks MCP client to call the tool > Client sends tools/call > Server returns JSON-RPC result > Client converts the result > Host gives context to LLM > Final response'],
  234:['Prompt templates','Vague bug report > Apply the prompt template > Specify reproduction steps > Record expected and actual behavior > Include environment details'],
  238:['Server primitives',['Tools perform actions','Resources supply context','Prompts provide reusable templates']],
  241:['JSON-RPC data layer',{Discovery:'Client sends tools/list > Server returns available tools',Invocation:'Client sends tools/call with parameters > Server runs the tool > Server returns a result or an error'}],
  252:['JSON-RPC characteristics',['Lightweight messages','Bidirectional communication','Transport independence','Batch requests','Notifications']],
  259:['Subprocess transport','Host launches server subprocess > Write a JSON-RPC request to stdin > Server processes the request > Read the response from stdout'],
  265:['HTTP request and response','Client posts JSON-RPC payload > Remote server processes request > Server returns HTTP response with JSON-RPC result'],
  269:['Server-sent events','Open SSE connection > Start the long-running task > Receive progress at 10%, 50%, and 90% > Receive completion event > Close connection'],
  273:['Complete architecture',{Remote:'User > Host logic > GitHub client > JSON-RPC over HTTP/SSE > GitHub server > Tools, resources, and prompts',Local:'User > Host logic > Filesystem client > JSON-RPC over stdio > Filesystem server > Tools, resources, and prompts'}],
  277:['Architecture layers','User interaction > Host and clients > JSON-RPC data layer > Transport layer > Server primitives'],
  287:['An MCP session','Start Claude Desktop > Connect to the GitHub server > Establish session > Exchange requests and responses > Close the desktop application > Disconnect'],
  294:['Initialization messages','Client sends initialize > Server replies with version and capabilities > Client sends initialized notification > Connection ready'],
  302:['Initialization rules',['Client waits for the initialize response before normal requests','Server waits for the initialized notification before normal requests','The guide identifies ping as an exception']],
  306:['Three-step handshake','Client initialize request > Server initialize response > Client initialized notification'],
  309:['Capabilities exchange',['Client: roots, sampling, elicitation','Server: prompts, resources, tools, logging']],
  311:['Negotiating a session',{Version:'Propose a protocol version > Server checks compatibility > Server replies with a supported version > Client accepts or disconnects',Features:'Client advertises capabilities > Server advertises capabilities > Use the negotiated feature set'}],
  314:['Filesystem roots','Cursor client provides a project root > Filesystem server receives the permitted location > Perform file operations within the project'],
  316:['Sampling through the client','Server needs document summaries > Server requests sampling > Client uses its AI model > Return summaries to server'],
  320:['Eliciting missing information','Client requests repositories > Server detects missing information > Server requests input > Client supplies input > Server returns repositories'],
  324:['Server capabilities',['Tools: functions to execute','Resources: static data to fetch','Prompts: reusable templates','Logging: status updates']],
  328:['Tool list changes','Client lists five tools > Administrator adds a tool > Server sends a list-changed notification > Refresh the tool list'],
  332:['Resource subscription','Subscribe to README changes > Server confirms subscription > README is modified > Receive change notification > Fetch updated content'],
  334:['Operation phase','Discover server capabilities > User submits a query > Model selects a tool > Client sends the call > Server returns the result > Model presents the response'],
  337:['Operation cycle','Discover capabilities > Call a tool > Receive results'],
  341:['Parallel capability discovery','Start discovery > Request tools, prompts, and resources in parallel > Collect supported lists > Handle unsupported methods'],
  347:['Reading a desktop file','User asks about hello.py > Client selects read_file > Server reads the requested path > Client receives file contents > Answer the user'],
  351:['Server-initiated shutdown','Server decides to shut down > Close output stream to client > Exit process'],
  357:['Dropped HTTP connection','Server closes HTTP connection > Client detects dropped connection > Attempt reconnection'],
  359:['Shutdown and session utilities',{Stdio:'Close subprocess input > Wait for process exit > Release resources',HTTP:'Close connection > Release session resources',Utilities:['Ping for liveness','Handle errors','Cancel timed-out requests','Report progress']}],
  362:['Connection liveness','Party A sends ping with ID 42 > Party B returns an empty result with ID 42 > Connection confirmed alive'],
  368:['Timeout purposes',['Protect against unresponsive servers','Free system resources','Provide user feedback']],
  370:['Request timeout','Set a 30-second timeout > Send request 7 > Processing exceeds the deadline > Send cancellation for request 7 > Server stops work'],
  374:['Cancellation','Request 7 times out > Send cancellation with request ID 7 > Server stops processing'],
  382:['Progress notifications','Call tool with progress token > Receive 30% progress > Receive 60% progress > Receive 90% progress > Receive final result'],
  386:['Complete session lifecycle','Initialize client and server > Negotiate capabilities > Discover operations > Exchange requests and results > Shut down and release resources'],
  396:['MCP learning journey','Understand integration problems > Learn architecture and primitives > Follow the session lifecycle > Build a server > Integrate a client > Test and debug'],
  399:['Learning strategy','Experience an existing client and server > Build a custom server > Build a custom client and server together'],
  405:['Connecting an MCP server',{Configuration:'Prepare configuration > Define server command or endpoint > Host loads settings > Client connects > Establish session',Connector:'Open host settings > Select a connector > Install or connect > Authorize access > Establish session'}],
  408:['Why connectors exist',['Manual configuration and authentication','Prebuilt service integration','Guided authorization','Consistent connection setup']],
  411:['Connector scalability','Write the connector > Host the server > Manage security > Repeat for growing numbers of services > Central team becomes a bottleneck'],
  414:['Connector workload',['Implement OAuth flows','Manage security patches','Implement rate limiting','Maintain a stable experience','Repeat across a growing server ecosystem']],
  418:['Distribution models',{Central:'Submit connector > Wait for review > Wait for creation > Connect',Open:['Anyone can create a client','Anyone can create a server','Independent deployment']}],
  422:['Filesystem scope',{Allowed:['Desktop','Downloads','Project folder'],Excluded:['System files','Unconfigured folders','Root directory']}],
  426:['Listing desktop PDFs','User asks about PDFs > Desktop requests permission > User allows filesystem access > Server lists desktop directory > Client filters the returned entries > Display matching PDFs'],
  432:['Generating an animation','User requests a vector transformation > Approve Manim server > Generate animation code > Server renders the animation > Save the video > Return file path and display video'],
  442:['Server directory categories',['Filesystem','Databases','APIs','Development tools','AI and ML','Productivity']],
  448:['Connection options',{Configuration:['Any MCP server','Immediate availability','Technical setup','Manual configuration'],Connectors:['One-click setup','Managed integration','Convenience','Limited selection']}],
  456:['End-to-end tool request','User enters prompt > Desktop forwards prompt to model > Model requests a tool > User grants permission > Server calls external service > Return result to model > Display response'],
  458:['Implementation overview',['Client-server architecture','Connection methods','Local and remote examples','Benefits and limitations','Discovery and ecosystem','Best practices']],
  469:['Ecosystem evolution','MCP release > Python SDK adoption > FastMCP development > Continued framework evolution'],
  473:['SDK and FastMCP comparison',['Setup and boilerplate','Learning curve','Tool definitions','Transport handling']],
  478:['Framework abstractions',{MCP:'MCP SDK > FastMCP simplifies server development',Learning:'TensorFlow 1.x > Keras simplifies model building > TensorFlow 2.x integrates Keras',Web:'WSGI > Flask provides a higher-level interface'}],
  484:['Project setup','Install uv > Create project folder > Open in VS Code > Initialize project > Install FastMCP > Verify installation > Ready to code'],
  492:['Testing with MCP Inspector','Connect via stdio > Exchange capabilities > Request tools/list > Select add_numbers > Call with 5 and 6 > Receive 11'],
  497:['Expenses table',['id: integer primary key','date: transaction date','amount: transaction amount','category: main category','subcategory: optional','note: optional']],
  507:['Saving an expense','User describes an expense > Claude Desktop extracts the details > Call add_expense > Server inserts the row in SQLite > Return the result > Confirm to the user'],
  515:['FastMCP primitives',['Tools: database operations, functions, API calls','Resources: static data, configuration, reference data','Prompts: templates and guided interactions']],
  518:['Exposing an application through MCP','Web or mobile app uses the FastAPI backend > Expose backend operations through an MCP server > Connect Claude Desktop or ChatGPT'],
  522:['FastAPI and FastMCP',{Import:'FastAPI app > FastMCP.from_fastapi > FastMCP server',Export:'FastMCP server > Export to FastAPI > FastAPI app'}],
  532:['Tool design',['Describe purpose and return values','Document parameters and defaults','Validate inputs','Use consistent descriptive names','Return meaningful errors']],
  546:['Local and remote servers',{Local:'Client on the local machine > stdio > Local MCP server',Remote:'Network client > HTTP or HTTPS > Remote MCP server'}],
  549:['Transport choices',['stdio for a local process','Streamable HTTP for remote servers','Server-sent events for streaming']],
  551:['Remote server implementation','Build a simple remote server > Integrate expense tracker > Deploy to FastMCP Cloud > Address concurrency, connection, and authentication issues'],
  564:['Testing a remote server','Open Inspector > Select HTTP transport > Enter server endpoint > Connect > List tools > Invoke a tool > Inspect the result'],
  572:['Cloud deployment','Visit FastMCP Cloud > Sign in or create an account > Connect GitHub > Select repository > Configure settings > Set main.py as entry point > Choose authentication settings > Deploy > Wait for the build > Receive server URL'],
  576:['Deploying a change','Push a commit to GitHub > Webhook signals a new commit > Cloud service builds the project > Deploy the new version > Notify the developer'],
  586:['Blocking database writes','User 1 submits expense > Server waits for database > Other users wait > First write finishes > Process the next request'],
  590:['Concurrent requests','Users submit requests > Server starts concurrent processing > Database operations complete > Return each result to its user'],
  596:['Local proxy','Claude Desktop connects via stdio > Local proxy translates transport > HTTP request reaches remote server'],
  602:['Expense request through a proxy','User asks to add an expense > Desktop sends stdio request > Proxy forwards over HTTP > Remote server processes expense > Proxy forwards result > Desktop confirms'],
  606:['Shared database problem','Different users share storage > One user queries expenses > Unscoped query returns other users’ entries'],
  610:['Isolated user data','Authenticate user > Pass user identity to MCP server > Scope the database request to that user > Return only their expenses'],
  641:['Client application request','User enters prompt in Streamlit > LLM selects tool > MCP client invokes server > Server executes function > Result returns to LLM > Display final answer'],
  647:['Connection configuration',{HTTP:['Transport: streamable HTTP','Server endpoint URL'],Stdio:['Transport: stdio','Executable command','Command arguments','Environment variables']}],
  657:['Connecting to a local process','Start subprocess with command and arguments > Initialize MCP server > Receive ready signal > Write request to stdin > Server processes request > Read response from stdout'],
  665:['Multiple servers',{Expense:'MCP client > Remote expense server > Expense tools > LLM tool set',Manim:'MCP client > Local Manim server > Animation tool > LLM tool set',Math:'MCP client > Local math server > Arithmetic tools > LLM tool set'}],
  669:['Tool selection',{Direct:'User prompt > Model analyzes request > No tool needed > Answer directly',Tool:'User prompt > Model selects a tool > Prepare arguments > Invoke server > Collect tool result > Model generates answer'}],
  675:['Conversation history','Record user prompt > Record assistant tool calls > Append each tool result > Send full history to LLM > Append final response'],
  679:['Streamlit integration','Chat interface receives input > Session state retains conversation > LLM selects from registered tools > MCP client calls a server > Store result in history > Display reply']
};

// Arrange a selected route in alternating rows so even a long sequence can be
// followed without tracing crossing lines. Reference entries have no arrows.
function mcpPathDiagram(title, variants) {
  const alternatives = Object.entries(variants).map(([name, path]) => {
    const entries = Array.isArray(path) ? path : path.split(' > ');
    const reference = Array.isArray(path) && typeof entries[0] === 'string';
    const columns = Math.min(entries.length, 3);
    const size = [columns * 260, Math.ceil(entries.length / columns) * 124];
    const nodes = entries.map((entry, index) => {
      const row = Math.floor(index / columns);
      const position = index % columns;
      const column = row % 2 && !reference ? columns - position - 1 : position;
      return {
        box:[column * 260 + 18, row * 124 + 19, 224, 86],
        accent:['blue','violet','mint'][index % 3],
        label:Array.isArray(entry) ? entry : [entry, '']
      };
    });
    const edges = [];
    if (!reference) {
      for (let to = 1; to < nodes.length; to++) {
        const [x,y,w,h] = nodes[to - 1].box;
        const [nx,ny] = nodes[to].box;
        const right = nx > x;
        const points = ny !== y ? `${x+w/2},${y+h} ${nx+w/2},${ny}` :
          `${right ? x+w : x},${y+h/2} ${right ? nx : nx+w},${ny+h/2}`;
        edges.push({from:to-1,to,points,accent:nodes[to].accent});
      }
    }
    return {
      title, size, name,
      reference,
      components:nodes.map(node => [...node.box, ...node.label]),
      routes:[[name,nodes.map((_, i) => i)]],
      canvas:{nodes,edges}
    };
  });
  return {title, alternatives};
}

for (const [id,[title, paths]] of Object.entries(mcpStudyPaths)) {
  const file = 'figure-' + id.padStart(3,'0') + '.webp';
  const variants = typeof paths === 'string' || Array.isArray(paths) ? {Overview:paths} : paths;
  mcpDiagrams[file] = mcpPathDiagram(title, variants);
}

// Retain the authored component explanations and all original branch choices.
for (const [file, diagram] of Object.entries(mcpDiagrams)) {
  if (diagram.canvas || diagram.alternatives) continue;
  const variants = Object.fromEntries(diagram.routes.map(([name, steps]) =>
    [name, steps.map(index => diagram.components[index].slice(4))]));
  mcpDiagrams[file] = mcpPathDiagram(diagram.title, variants);
}
