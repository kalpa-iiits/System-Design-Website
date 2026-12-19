// Hotspots follow the original diagram artwork. Coordinates use a 440px-wide reference.
function mcpDiagram(title, size, components, routes) {
  const scale = size[0] / 440;
  return {
    title, size, routes,
    components: components.map(([x, y, width, height, name, note]) =>
      [x * scale, y * scale, width * scale, height * scale, name, note])
  };
}

const mcpDiagrams = {
  'figure-038.webp': mcpDiagram('How an AI model uses MCP', [1024, 559], [
    [10, 78, 79, 84, 'AI model', 'The model supplies context and requests a tool. It uses the returned data in its response.'],
    [169, 84, 117, 73, 'Model Context Protocol', 'MCP gives the application a common interface for tool requests and results.'],
    [327, 16, 101, 54, 'GitHub', 'The integration can work with code repositories and workflows.'],
    [327, 94, 101, 51, 'Gmail', 'The integration can work with email and communications.'],
    [327, 164, 101, 55, 'Web Search', 'The integration can retrieve current information.']
  ], [
    ['GitHub request', [0, 1, 2, 1, 0]],
    ['Gmail request', [0, 1, 3, 1, 0]],
    ['Web search', [0, 1, 4, 1, 0]]
  ]),
  'figure-041.webp': mcpDiagram('MCP host, client, and servers', [1024, 559], [
    [181, 7, 80, 36, 'Claude Desktop', 'The host application accepts the user request and presents the result.'],
    [197, 80, 47, 22, 'MCP Client', 'The client exchanges discovery and tool messages with a connected server.'],
    [52, 132, 54, 25, 'GitHub Server', 'The server connects MCP tool requests to GitHub.'],
    [116, 132, 67, 25, 'Google Drive Server', 'The server connects MCP tool requests to Google Drive.'],
    [195, 132, 53, 25, 'Gmail Server', 'The server connects MCP tool requests to Gmail.'],
    [257, 132, 61, 25, 'Database Server', 'The server mediates MCP access to the database.'],
    [327, 132, 68, 25, 'Weather API Server', 'The server obtains the requested information from the weather service.'],
    [55, 196, 48, 34, 'GitHub', 'The external repository service provides the requested data.'],
    [120, 196, 62, 34, 'Google Drive', 'The external file service provides the requested data.'],
    [198, 196, 48, 34, 'Gmail', 'The external mail service provides the requested data.'],
    [251, 196, 71, 34, 'Database', 'The database supplies the result of the requested operation.'],
    [329, 196, 61, 34, 'Weather Service', 'The weather service supplies the requested forecast or conditions.']
  ], [
    ['GitHub', [0, 1, 2, 7, 2, 1, 0]],
    ['Google Drive', [0, 1, 3, 8, 3, 1, 0]],
    ['Gmail', [0, 1, 4, 9, 4, 1, 0]],
    ['Database', [0, 1, 5, 10, 5, 1, 0]],
    ['Weather', [0, 1, 6, 11, 6, 1, 0]]
  ]),
  'figure-056.webp': mcpDiagram('AI newsletter automation', [1024, 559], [
    [11, 91, 32, 80, 'Google Drive and Gmail', 'The research phase uses source material from documents and email.'],
    [52, 114, 38, 44, 'Research assistant', 'The assistant gathers information from MCP tools and the provided material.'],
    [118, 78, 43, 138, 'Research sources', 'The tools retrieve material from sources such as search, arXiv, and GitHub.'],
    [174, 117, 33, 68, 'Raw Research', 'The research phase hands its Markdown output to the editor.'],
    [218, 114, 38, 44, 'Editing assistant', 'The editor refines the research and groups material into newsletter sections.'],
    [269, 79, 55, 145, 'Refined Content', 'The editing phase hands the structured Markdown to the designer.'],
    [338, 114, 38, 44, 'Design assistant', 'The designer formats the structured content and consolidates it into HTML.'],
    [384, 106, 49, 67, 'Consolidated HTML', 'The finalized newsletter is ready for the publishing platform.']
  ], [['Newsletter workflow', [0, 1, 2, 1, 3, 4, 5, 6, 7]]]),
  'figure-201.webp': mcpDiagram('MCP architecture overview', [1024, 559], [
    [7, 102, 50, 54, 'User', 'The user sends a request to the host and sees the final response.'],
    [110, 27, 133, 22, 'Host', 'The host manages the interaction, model access, and permissions.'],
    [133, 57, 87, 41, 'LLM', 'The model interprets the prompt, requests a tool when needed, and uses its result.'],
    [155, 131, 45, 43, 'MCP Client', 'The client translates the model’s tool request into an MCP message and returns the result to the host.'],
    [325, 130, 83, 55, 'MCP Server', 'The server executes a tool or fetches a resource, then returns the result.']
  ], [['Tool request and response', [0, 1, 2, 3, 4, 3, 2, 1, 0]]]),
  'figure-226.webp': mcpDiagram('MCP tools, resources, and prompts', [784, 288], [
    [182, 3, 78, 32, 'MCP Server', 'The server advertises which capabilities it supports.'],
    [33, 57, 70, 33, 'Tools', 'Actions the AI can ask the server to perform.'],
    [208, 57, 88, 33, 'Resources', 'Structured data sources the AI can read.'],
    [329, 57, 80, 33, 'Prompts', 'Predefined templates to shape AI behavior.']
  ], [['Tools', [0, 1]], ['Resources', [0, 2]], ['Prompts', [0, 3]]]),
  'figure-256.webp': mcpDiagram('Local and remote MCP transports', [1024, 559], [
    [8, 55, 64, 26, 'Local client application', 'The local application starts the server as a subprocess.'],
    [149, 55, 63, 26, 'MCP Server Process', 'The server runs as a subprocess with standard input and output.'],
    [8, 107, 59, 25, 'Local client', 'The client writes a JSON-RPC request to stdin and reads the response from stdout.'],
    [151, 107, 61, 25, 'Local MCP Server', 'The server reads the request from stdin and writes the response to stdout.'],
    [227, 55, 64, 26, 'Remote client application', 'The client application establishes the SSE connection shown here.'],
    [370, 55, 63, 26, 'Remote MCP Server', 'The server opens the event stream used by this transport example.'],
    [227, 106, 64, 26, 'Remote client', 'The client posts the JSON-RPC request and receives events on the open stream.'],
    [370, 106, 63, 26, 'Remote MCP Server over SSE', 'The server processes the HTTP request and pushes the result over SSE.']
  ], [['Local stdio', [0, 1, 2, 3, 2]], ['Remote HTTP + SSE', [4, 5, 6, 7, 6]]]),
  'figure-291.webp': mcpDiagram('MCP session lifecycle', [1024, 559], [
    [9, 57, 82, 41, 'Initialize', 'The client sends its protocol version and capabilities. It confirms readiness after the server replies.'],
    [354, 57, 77, 40, 'Protocol and capability negotiation', 'The server replies with the protocol version and its capabilities.'],
    [9, 112, 82, 44, 'Normal operation', 'The client lists available tools and sends tool requests after initialization completes.'],
    [354, 116, 76, 40, 'Tool execution and processing', 'The server processes tool requests and sends back the results.'],
    [9, 172, 82, 33, 'Shutdown', 'The client closes the transport and ends the session.'],
    [354, 177, 76, 31, 'Resource release', 'The server releases resources associated with the closed connection.']
  ], [['Session lifecycle', [0, 1, 0, 2, 3, 2, 4, 5]]]),
  'figure-402.webp': mcpDiagram('Local and remote MCP connections', [1024, 559], [
    [174, 77, 93, 86, 'Claude Desktop', 'The MCP client sends messages to a configured local or remote server.'],
    [27, 64, 89, 55, 'File System Server', 'The local server works with files within its configured folders.'],
    [27, 129, 89, 56, 'Manim Server', 'The local server provides operations for mathematical animation.'],
    [324, 64, 88, 55, 'Google Drive Server', 'The remote server connects the application to cloud storage.'],
    [324, 129, 88, 56, 'Twitter/X Server', 'The remote server connects the application to social media.']
  ], [
    ['Local files', [0, 1, 0]], ['Local animation', [0, 2, 0]],
    ['Remote storage', [0, 3, 0]], ['Remote social media', [0, 4, 0]]
  ]),
  'figure-496.webp': mcpDiagram('Expense tracker MCP server', [1024, 559], [
    [44, 40, 89, 76, 'MCP Client', 'The client sends a natural-language request through the application and receives structured results.'],
    [194, 67, 59, 39, 'Add Expense Tool', 'This tool records an expense.'],
    [261, 67, 60, 39, 'List Expenses Tool', 'This tool retrieves matching expense records.'],
    [328, 67, 60, 39, 'Summarize Expenses Tool', 'This tool calculates totals from stored expenses.'],
    [263, 150, 53, 50, 'SQLite Database', 'SQLite stores the entries and returns records for list and summary requests.']
  ], [
    ['Add expense', [0, 1, 4, 1, 0]],
    ['List expenses', [0, 2, 4, 2, 0]],
    ['Summarize expenses', [0, 3, 4, 3, 0]]
  ]),
  'figure-624.webp': mcpDiagram('Production MCP deployment', [784, 277], [
    [18, 59, 92, 36, 'Authentication Layer', 'OAuth identifies the user before the request reaches the MCP service.'],
    [140, 63, 71, 26, 'Load Balancer', 'The load balancer routes the request to an available server instance.'],
    [240, 19, 97, 27, 'MCP Server Instance 1', 'The selected instance handles the MCP operation for the authenticated user.'],
    [240, 63, 97, 26, 'MCP Server Instance 2', 'The selected instance handles the MCP operation for the authenticated user.'],
    [240, 107, 97, 27, 'MCP Server Instance 3', 'The selected instance handles the MCP operation for the authenticated user.'],
    [365, 53, 54, 45, 'Database with User Isolation', 'The database operation is scoped to the authenticated user.']
  ], [
    ['Server instance 1', [0, 1, 2, 5, 2, 1]],
    ['Server instance 2', [0, 1, 3, 5, 3, 1]],
    ['Server instance 3', [0, 1, 4, 5, 4, 1]]
  ]),
  'figure-632.webp': mcpDiagram('Where the MCP client connects', [1024, 559], [
    [29, 22, 121, 33, 'Custom Chatbots', 'A web or mobile chatbot can use the client to access MCP servers.'],
    [24, 58, 119, 34, 'AI Applications', 'An AI application can call tools over the same client interface.'],
    [177, 88, 87, 58, 'MCP Client', 'The client connects applications to local and remote MCP servers.'],
    [7, 136, 162, 78, 'Local Servers', 'Servers can run on a personal computer, local rack, or edge device.'],
    [271, 136, 163, 78, 'Remote Servers', 'Servers can run behind a cloud API, in a data center, or as managed services.']
  ], [['Chatbot to remote server', [0, 2, 4, 2, 0]], ['Application to local server', [1, 2, 3, 2, 1]]]),
  'figure-637.webp': mcpDiagram('Multi-server MCP client architecture', [750, 530], [
    [134, 18, 89, 35, 'Streamlit UI', 'The user submits a prompt here and sees the completed response.'],
    [130, 77, 100, 36, 'LLM with Tools', 'The model selects a tool when the request needs one, then uses its result.'],
    [116, 138, 127, 35, 'MultiServerMCPClient', 'The MCP client dispatches the call over the transport configured for that server.'],
    [21, 241, 109, 53, 'Expense Tracker', 'The remote MCP server exposes expense tools over HTTP.'],
    [174, 241, 108, 53, 'Math Server', 'The local math server receives MCP requests over stdio.'],
    [304, 241, 108, 53, 'Manim Server', 'The local animation server receives MCP requests over stdio.']
  ], [
    ['Remote expense tracker', [0, 1, 2, 3, 2, 1, 0]],
    ['Local math server', [0, 1, 2, 4, 2, 1, 0]],
    ['Local animation server', [0, 1, 2, 5, 2, 1, 0]]
  ])
};

// These layouts use live labels and nodes while the original image stays available.
function mcpSiteDiagram(file, size, nodes, edges, decoration = {}) {
  const diagram = mcpDiagrams[file];
  const labels = nodes.map((node, i) => node.label ?? diagram.components[i].slice(4));
  mcpDiagrams[file] = {
    ...diagram,
    title: decoration.title ?? diagram.title,
    routes: decoration.routes ?? diagram.routes,
    size,
    components: nodes.map((node, i) => [...node.box, ...labels[i]]),
    canvas: {nodes, edges, ...decoration}
  };
}

mcpSiteDiagram('figure-038.webp', [800, 320], [
  {box:[34,128,150,64], accent:'blue'},
  {box:[262,128,222,64], accent:'violet', detail:'Universal adapter'},
  {box:[602,28,162,64], accent:'mint', detail:'Code repositories'},
  {box:[602,128,162,64], accent:'blue', detail:'Email'},
  {box:[602,228,162,64], accent:'violet', detail:'Current information'}
], [
  {from:0,to:1,points:'184,160 262,160',accent:'blue',both:true},
  {from:1,to:2,points:'484,160 546,160 546,60 602,60',accent:'mint',both:true},
  {from:1,to:3,points:'484,160 602,160',accent:'blue',both:true},
  {from:1,to:4,points:'484,160 546,160 546,260 602,260',accent:'violet',both:true}
]);

mcpSiteDiagram('figure-201.webp', [800, 310], [
  {box:[26,126,126,58], accent:'blue'},
  {box:[272,49,242,55], accent:'violet', detail:'Application and permissions'},
  {box:[273,130,240,55], accent:'blue', detail:'Interprets the request'},
  {box:[273,212,240,55], accent:'violet', detail:'Sends protocol messages'},
  {box:[620,209,154,61], accent:'mint', detail:'Runs the tool'}
], [
  {from:0,to:1,points:'152,155 212,155 212,77 272,77',accent:'blue',both:true},
  {from:1,to:2,points:'393,104 393,130',accent:'violet',both:true},
  {from:2,to:3,points:'393,185 393,212',accent:'violet',both:true},
  {from:3,to:4,points:'513,240 620,240',accent:'mint',both:true}
], {group:{box:[244,25,298,264],label:''}});

mcpSiteDiagram('figure-226.webp', [800, 236], [
  {box:[312,20,176,60], accent:'blue'},
  {box:[48,150,180,62], accent:'mint', detail:'Perform an action'},
  {box:[310,150,180,62], accent:'blue', detail:'Read structured data'},
  {box:[572,150,180,62], accent:'violet', detail:'Use a prompt template'}
], [
  {from:0,to:1,points:'400,80 400,114 138,114 138,150',accent:'mint'},
  {from:0,to:2,points:'400,80 400,150',accent:'blue'},
  {from:0,to:3,points:'400,80 400,114 662,114 662,150',accent:'violet'}
]);

mcpSiteDiagram('figure-280.webp', [840, 390], [
  {box:[65,72,154,56],accent:'blue',label:['Client 1','The host uses a dedicated MCP client to communicate with the local server.']},
  {box:[343,72,154,56],accent:'violet',label:['Client 2','The host uses a separate client for this remote server.']},
  {box:[621,72,154,56],accent:'violet',label:['Client 3','The host uses another dedicated client for the second remote server.']},
  {box:[30,231,224,104],accent:'mint',label:['Server 1 (Local)','The local server exposes tools, resources, and prompts over stdio.'],detail:'Tools · Resource · Prompts'},
  {box:[308,231,224,104],accent:'blue',label:['Server 2 (Remote)','The first remote server exposes tools, resources, and prompts over HTTP + SSE in the source diagram.'],detail:'Tools · Resource · Prompts'},
  {box:[586,231,224,104],accent:'violet',label:['Server 3 (Remote)','The second remote server exposes its own tools, resources, and prompts over HTTP + SSE in the source diagram.'],detail:'Tools · Resource · Prompts'}
], [
  {from:0,to:3,points:'142,128 142,231',accent:'mint',both:true,label:'STDIO',labelAt:[152,180]},
  {from:1,to:4,points:'420,128 420,231',accent:'blue',both:true,label:'HTTP + SSE',labelAt:[430,180]},
  {from:2,to:5,points:'698,128 698,231',accent:'violet',both:true,label:'HTTP + SSE',labelAt:[708,180]}
], {
  title:'MCP architecture',
  group:{box:[24,18,792,130],label:'Host (AI Chatbot)'},
  footer:'All using JSON-RPC 2.0 data format',
  routes:[
    ['Local server', [0,3,0]],
    ['Remote server 2', [1,4,1]],
    ['Remote server 3', [2,5,2]]
  ]
});
