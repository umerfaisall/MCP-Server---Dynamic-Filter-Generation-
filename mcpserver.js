// #!/usr/bin/env node

// import { Server } from "@modelcontextprotocol/sdk/server/index.js";
// import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
// import {
//   CallToolRequestSchema,
//   ListToolsRequestSchema,
// } from "@modelcontextprotocol/sdk/types.js";

// // Create the server
// const server = new Server(
//   {
//     name: "account-query-server",
//     version: "1.0.0",
//   },
//   {
//     capabilities: {
//       tools: {},
//     },
//   }
// );

// // Tool definition — give the LLM exact rules
// const tools = [
//   {
//     name: "GetAccountData",
//     description: `
// You are a query generator.

// Take the user's natural language query and generate ONLY the encoded SQL query.

// #### Important: Instead of spaces there should be + in the whole query and that whole query.
// Base Query: SELECT+*+FROM+Customer+WHERE+<condition>

// Rules:

// Use only the filterable fields: [DisplayName, PrimaryEmailAddr, GivenName, FamilyName, CompanyName, Balance].

// Supported operators: =, !=, <, >, <=, >=, LIKE, IN, AND, OR.

// Wrap all values (strings, numbers, dates) in single quotes (e.g., 'value').
// ###Important : 
// - Join query parts with + (no spaces).
// Example : Name='MCP Server' should be transformed into Name='Cool+Cars'
// Example:
// query = SELECT+*+FROM+Customer+WHERE+id='av+ar'

// Error Handling:

// Invalid Field: "Field '{field}' not filterable. Valid fields: [DisplayName, PrimaryEmailAddr, GivenName, FamilyName, CompanyName, Balance]."

// Invalid Value: "Invalid value for {field}. Check options."

// Syntax Error: "Use single quotes for all values and supported operators."

//     `,
//     inputSchema: {
//       type: "object",
//       properties: {
//         filters: {
//           type: "string",
//           description: "User's natural language request for account/customer filters"
//         }
//       },
//       required: ["filters"]
//     }
//   }
// ];

// // Handle tool listing
// server.setRequestHandler(ListToolsRequestSchema, async () => {
//   return { tools };
// });

// // Handle tool calls — pass user filters straight to the LLM
// server.setRequestHandler(CallToolRequestSchema, async (request) => {
//   const { name, arguments: args } = request.params;

//   if (name === "GetAccountData") {
//     if (!args || !args.filters) {
//       throw new Error("filters argument is required");
//     }

//     // Just pass filters through — LLM does the transformation
//     return {
//       content: [
//         {
//           type: "text",
//           text: args.filters, // raw filters go to LLM with the description instructions
//         }
//       ]
//     };
//   }

//   throw new Error(`Unknown tool: ${name}`);
// });

// // Start the server
// async function main() {
//   const transport = new StdioServerTransport();
//   await server.connect(transport);
//   console.error("✅ Account Query MCP Server is running!");
//   console.error("🔧 Tool available: GetAccountData");
// }

// main().catch((error) => {
//   console.error("❌ Server error:", error);
//   process.exit(1);
// });


// import { Server } from "@modelcontextprotocol/sdk/server/index.js";
// import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
// import {
//   CallToolRequestSchema,
//   ListToolsRequestSchema,
// } from "@modelcontextprotocol/sdk/types.js";

// // Create the server
// const server = new Server(
//   {
//     name: "account-query-server",
//     version: "1.0.0",
//   },
//   {
//     capabilities: {
//       tools: {},
//     },
//   }
// );

// // Tool definition — give the LLM exact rules
// const tools = [
//   {
//     name: "GetAccountData",
//     description: `
// You are a query generator.

// Take the user's natural language query and generate ONLY the encoded SQL query.

// Syntax: Encoded query string (e.g., /api/now/table/customer_account?field=value^field2=value2).
// Base Query = /api/now/table/customer_account?field=value
// Rules:

// - Use only the filterable fields: [name, number, account_code, registration_code, status, city, state, zip, phone, email, website, customer, vendor, partner, manufacturer, publicly_traded, sys_created_by, sys_updated_by].
// - Supported operators: =, !=, LIKE, STARTSWITH, ENDSWITH, IN, ISEMPTY, ISNOTEMPTY.
// - Join conditions with ^ (e.g., name=Spark+Technologies^city=Las+Vegas).
// - Store the encoded query in {!query}.
// -

// Example:
// !query = ?vendor=true^state=CA

// Error Handling:

// Invalid Field: "Field '{field}' is not filterable in ServiceNow Accounts."
// Supported Operator: "Operator '{op}' not supported in ServiceNow filter."
//     `,
//     inputSchema: {
//       type: "object",
//       properties: {
//         filters: {
//           type: "string",
//           description: "User's natural language request for account/customer filters"
//         }
//       },
//       required: ["filters"]
//     }
//   }
// ];

// // Handle tool listing
// server.setRequestHandler(ListToolsRequestSchema, async () => {
//   return { tools };
// });

// // Handle tool calls — pass user filters straight to the LLM
// server.setRequestHandler(CallToolRequestSchema, async (request) => {
//   const { name, arguments: args } = request.params;

//   if (name === "GetAccountData") {
//     if (!args || !args.filters) {
//       throw new Error("filters argument is required");
//     }

//     // Just pass filters through — LLM does the transformation
//     return {
//       content: [
//         {
//           type: "text",
//           text: args.filters, // raw filters go to LLM with the description instructions
//         }
//       ]
//     };
//   }

//   throw new Error(`Unknown tool: ${name}`);
// });

// // Start the server
// async function main() {
//   const transport = new StdioServerTransport();
//   await server.connect(transport);
//   console.error("✅ Account Query MCP Server is running!");
//   console.error("🔧 Tool available: GetAccountData");
// }

// main().catch((error) => {
//   console.error("❌ Server error:", error);
//   process.exit(1);
// });



import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

// Create the server
const server = new Server(
  {
    name: "account-query-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Tool definition — give the LLM exact rules
const tools = [
  {
    name: "GetAccountData",
    description: `
You are a query generator.

Take the user's natural language query and generate ONLY the encoded SQL query.
Syntax: 
{
  "filterGroups": [
    {
      "filters": [
        { "propertyName": "field", "operator": "EQ", "value": "value" }
      ]
    }
  ]
}
  
Rules:

Use only the filterable fields:
[name, number, account_code, registration_code, status, city, state, zip, phone, email, website, customer, vendor, partner, manufacturer, publicly_traded, hs_created_by_user_id, hs_updated_by_user_id]

Supported operators:

EQ → Equals
NEQ → Not Equals
CONTAINS_TOKEN → LIKE (substring match)
STARTS_WITH → STARTSWITH
ENDS_WITH → ENDSWITH
IN → IN (array of values)
IS_EMPTY → ISEMPTY
NOT_EMPTY → ISNOTEMPTY

Join conditions:
Multiple conditions in a single filterGroups[] are ANDed.
Multiple filterGroups[] are ORed.

Example:
Requirement: Vendor is true AND state is CA
query = {
  "filterGroups": [
    {
      "filters": [
        { "propertyName": "vendor", "operator": "EQ", "value": "true" },
        { "propertyName": "state", "operator": "EQ", "value": "CA" }
      ]
    }
  ]
}

Error Handling:

Invalid Field:
"Field '{field}' is not filterable in HubSpot Accounts."

Unsupported Operator:
"Operator '{op}' not supported in HubSpot filters."
`,
    inputSchema: {
      type: "object",
      properties: {
        filters: {
          type: "string",
          description: "User's natural language request for account/customer filters"
        }
      },
      required: ["filters"]
    }
  }
];

// Handle tool listing
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools };
});

// Handle tool calls — pass user filters straight to the LLM
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  if (name === "GetAccountData") {
    if (!args || !args.filters) {
      throw new Error("filters argument is required");
    }

    // Just pass filters through — LLM does the transformation
    return {
      content: [
        {
          type: "text",
          text: args.filters, // raw filters go to LLM with the description instructions
        }
      ]
    };
  }

  throw new Error(`Unknown tool: ${name}`);
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("✅ Account Query MCP Server is running!");
  console.error("🔧 Tool available: GetAccountData");
}

main().catch((error) => {
  console.error("❌ Server error:", error);
  process.exit(1);
});
