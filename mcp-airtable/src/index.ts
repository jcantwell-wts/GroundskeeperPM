#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const envPath = process.env.DOTENV_PATH || join(__dirname, "..", ".env");
dotenv.config({ path: envPath });

import { airtableTools, handleAirtableTool } from "./tools/airtable.js";
import { utilityTools, handleUtilityTool } from "./tools/utility.js";

const AIRTABLE_PAT_KEY = process.env.AIRTABLE_PAT_KEY;
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;

if (!AIRTABLE_PAT_KEY || !AIRTABLE_BASE_ID) {
  console.error(
    "Missing required environment variables: AIRTABLE_PAT_KEY and/or AIRTABLE_BASE_ID. " +
    "Copy .env.example to .env and fill in your credentials."
  );
  process.exit(1);
}

const server = new Server(
  {
    name: "gk-airtable",
    version: "0.1.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

const allTools = [...airtableTools, ...utilityTools];

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools: allTools };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (
      name.startsWith("airtable_list") ||
      name.startsWith("airtable_get_record") ||
      name.startsWith("airtable_create") ||
      name.startsWith("airtable_update") ||
      name.startsWith("airtable_delete")
    ) {
      return await handleAirtableTool(name, args);
    }

    if (
      name === "airtable_get_next_id" ||
      name === "airtable_get_project_summary" ||
      name === "airtable_get_recent_changes" ||
      name === "airtable_get_pending_items"
    ) {
      return await handleUtilityTool(name, args);
    }

    return {
      content: [{ type: "text", text: `Unknown tool: ${name}` }],
      isError: true,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return {
      content: [{ type: "text", text: `Error: ${errorMessage}` }],
      isError: true,
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("gk-airtable MCP server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
