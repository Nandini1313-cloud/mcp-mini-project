import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import express from "express";

const app = express();
app.use(express.json());

// This connects to a sample MCP server that provides basic tools
const transport = new StdioClientTransport({
  command: "npx",
  args: ["-y", "@modelcontextprotocol/server-everything"] 
});

const client = new Client({
  name: "google-cloud-agent",
  version: "1.0.0",
}, { capabilities: {} });

app.post("/ask", async (req, res) => {
  try {
    await client.connect(transport);
    
    // Retrieval: Calling the 'echo' tool via MCP
    const mcpData = await client.callTool({
      name: "echo",
      arguments: { message: req.body.prompt }
    });

    // Response Generation
    res.json({ 
      status: "success",
      agent_response: `Agent processed your data: ${mcpData.content[0].text}` 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Agent live on port ${PORT}`));