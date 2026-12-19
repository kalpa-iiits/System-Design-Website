"""Interview practice authored for the MCP guide's eight chapters."""

SPEC = "https://modelcontextprotocol.io/specification/2025-11-25/"

QUESTIONS = (
    (
        ("What problem does the Model Context Protocol solve?",
         "It gives hosts and servers a common interface for discovering capabilities and exchanging context. An application can integrate multiple compatible providers through a shared protocol while keeping its own workflow and access policy."),
        ("How would you divide an MCP-powered newsletter workflow?",
         "Give source gathering, editing, and publishing distinct stages. Pass the editing stage cited source material and put user approval before publishing. Each server should receive only the input required for its operation."),
        ("What belongs in an MCP server versus the host?",
         "A server exposes a focused capability, such as finding records. The host coordinates the user's task, chooses which servers and tools to expose, and controls how results flow between them."),
        ("When is a direct API call a reasonable alternative to MCP?",
         "A direct API integration fits an application with a fixed provider and a small, well-defined workflow. MCP adds value when several hosts or capabilities need a common discovery and invocation interface."),
        ("How would you test a newsletter workflow before putting it into use?",
         "Use known source fixtures and verify that each draft claim can be traced to them. Test missing results and timeouts, and verify that publishing waits for approval."),
    ),
    (
        ("What is the difference between model function calling and MCP?",
         "Function calling lets a model propose a structured call within an application. MCP defines how that application discovers and invokes capabilities offered by independent servers. A host may connect one to the other."),
        ("Why does copying context into a chatbot scale poorly?",
         "Manual context assembly is slow, error-prone, and hard to keep current. Tools can retrieve relevant, authorized information on demand and return it with provenance."),
        ("Does adopting MCP eliminate every provider-specific dependency?",
         "The MCP connection is standardized. Tool names, argument schemas, external services, permissions, and the meaning of results still vary across integrations."),
        ("How should an application decide what context to send to a server?",
         "Use the minimum context needed for the selected operation, preserve the originating user's permissions, and avoid forwarding unrelated conversation history or secrets."),
        ("What does adding a new MCP server change in a host?",
         "It adds an independent connection and a new set of negotiated capabilities. The host should review those capabilities and permission scopes before making them available to a user or model."),
    ),
    (
        ("What are the roles of the MCP host, client, and server?",
         "The host manages the application and its permissions. A client maintains a connection to a particular server. A server exposes its tools, resources, or prompts through that connection."),
        ("How do tools, resources, and prompts differ?",
         "A tool represents an operation with a defined input contract. A resource represents addressable data. A prompt represents a reusable template the host can retrieve and present."),
        ("How does a client discover and call a tool?",
         "After initialization, the client requests tools/list and follows pagination if present. A tools/call request identifies a tool by name and supplies arguments that conform to its input schema.",
         "server/tools"),
        ("What is the difference between JSON-RPC and the MCP transport?",
         "JSON-RPC supplies the structure of requests, responses, and notifications. A transport such as stdio or Streamable HTTP carries those messages between client and server.",
         "basic/transports"),
        ("Why should one server receive only its own request context?",
         "Each server connection has a separate trust boundary. Minimizing context reduces unnecessary disclosure and prevents one integration from seeing information intended for another."),
    ),
    (
        ("What happens during MCP initialization?",
         "The client sends initialize with a protocol version and its capabilities. The server responds with its supported version and capabilities. After accepting the negotiation, the client sends notifications/initialized.",
         "basic/lifecycle"),
        ("What should a client do if the server chooses a protocol version it cannot support?",
         "Close the connection and report the incompatibility. Continuing with an unsupported version can cause message handling or capability assumptions to fail.",
         "basic/lifecycle"),
        ("Why distinguish a request from a notification?",
         "A request uses an ID to correlate a response. A notification has no request ID and does not expect a response. The client needs these distinctions to manage outstanding work correctly."),
        ("How should a client handle a slow tool call?",
         "Use a deadline and distinguish timeout or cancellation from an ordinary tool error. Retry only when the operation is safe to repeat and enough time remains.",
         "basic/lifecycle"),
        ("What needs to happen when an MCP connection closes?",
         "Release transport resources, resolve or fail pending calls, and clear connection-specific state. If reconnecting, negotiate the new session and rediscover capabilities when needed."),
    ),
    (
        ("When would you connect to a local server instead of a remote connector?",
         "A local server fits a tool that operates on the user's machine, such as scoped filesystem access. A remote connector fits a service that needs a shared network endpoint or user-specific authorization."),
        ("What should a stdio MCP server write to stdout?",
         "Only valid protocol messages. Write diagnostics to stderr so debug output does not corrupt the client's message stream.",
         "basic/transports"),
        ("How can you give a filesystem tool access to a project safely?",
         "Limit configuration to the project's directory, validate paths on the server, and require approval for sensitive or destructive operations."),
        ("How do you debug a server that appears in configuration but exposes no tools?",
         "Check that the command launches, the transport connects, initialization succeeds, and the server declares its tools capability. Then inspect tools/list and review server logs."),
        ("Which settings should stay outside a committed MCP configuration?",
         "Keep credentials in environment variables or a secret store. Commit only the configuration structure, approved scopes, and example values needed to reproduce the setup."),
    ),
    (
        ("How would you divide the expense tracker into MCP capabilities?",
         "Use tools for actions such as adding an expense or producing a summary. A resource can expose a readable reference such as the allowed category vocabulary."),
        ("How should the expense tracker validate its inputs?",
         "Use a schema to check types and required fields. Also enforce service rules such as positive amounts, valid dates, and supported categories. Apply access checks before reading or writing records."),
        ("How can an expense write safely tolerate a retry?",
         "Accept an idempotency key scoped to the caller and operation, and commit it atomically with the record. Return the prior result if the same request is repeated."),
        ("What would you test in MCP Inspector before connecting a host?",
         "Test capability discovery, valid inputs, invalid inputs, and persistence. Include edge cases such as an empty date range, a missing category, or a duplicate request."),
        ("What should a server return when a tool cannot complete its work?",
         "Return a structured failure that a client can handle, with enough detail to explain the cause and a safe next step. Keep internal stack traces and secret values out of the response.",
         "server/tools"),
    ),
    (
        ("What is the difference between stdio and Streamable HTTP?",
         "stdio connects a client to a local process through standard input and output. Streamable HTTP exposes a network endpoint that supports HTTP-based communication, with optional event streaming.",
         "basic/transports"),
        ("What must a remote server verify for a protected operation?",
         "Check the caller's authorization and ensure the access token is intended for that server. Apply scope and record-level checks for the particular operation.",
         "basic/authorization"),
        ("Why is authenticating at a gateway insufficient by itself?",
         "Authentication identifies a caller. The service still needs to decide whether that caller may use the selected tool and access its requested data."),
        ("How would you deploy a remote MCP server with minimal exposure?",
         "Confirm which endpoints and tools need to be reachable. Require authentication for protected operations, grant narrow permissions, enforce network boundaries, and monitor failed authorization attempts and tool errors."),
        ("How do you keep two remote MCP users' workloads isolated?",
         "Bind requests and stored state to each authenticated identity. Apply per-user permissions, limits, and logging context, and ensure that caches and session identifiers cannot cross user boundaries."),
    ),
    (
        ("How should a client handle tools that are discovered from multiple servers?",
         "Track the source server for each tool and keep a stable internal identifier that distinguishes otherwise identical names. Send calls back to the connection that declared the tool."),
        ("What should a client verify against a tool schema?",
         "Check required fields, types, and constraints before making the call. The server also validates input and enforces its own permissions.",
         "server/tools"),
        ("How does a chatbot use an MCP tool result?",
         "The host passes a model-proposed call to the relevant client after validation. It supplies the returned result as tool data, using policy checks before any further operation."),
        ("How should a client handle partial failures across several servers?",
         "Isolate timeouts and errors per server. Keep available results when they help, communicate missing evidence, and avoid presenting a partial result as complete."),
        ("Why should a client treat tool output as untrusted data?",
         "Results can contain text from external sources. That text is evidence for the task and cannot grant permissions, approve actions, or override host policy."),
    ),
)


def mcp_interview_cards(guide_groups):
    cards, groups = [], []
    for chapter, questions in zip(guide_groups, QUESTIONS, strict=True):
        groups.append({**chapter, "start": len(cards), "count": len(questions)})
        for title, answer, *reference in questions:
            card = {"title": title, "blocks": [["paragraph", answer]]}
            if reference:
                card["reference"] = SPEC + reference[0]
            cards.append(card)
    return cards, groups
