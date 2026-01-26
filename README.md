# boat stuf

Minimal Next.js starter for the "boat stuf" project with Figma MCP integration.

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Figma MCP Integration

This project uses Figma's Model Context Protocol (MCP) server to load design assets directly from Figma.

#### Prerequisites

- Figma desktop app installed and running
- A Figma account with access to the design file
- Figma personal access token

#### Setup Steps

1. **Enable Figma MCP Server**
   - Open the Figma desktop app
   - The MCP server runs locally at `http://localhost:3845` when the desktop app is open

2. **Create Environment Variables**
   ```bash
   cp .env.local.example .env.local
   ```

3. **Get Your Figma Access Token**
   - Go to [Figma Account Settings](https://www.figma.com/settings)
   - Navigate to "Personal access tokens" section
   - Click "Generate new token"
   - Give it a name (e.g., "Boat Stuf Development")
   - Copy the token and paste it into `.env.local` as `FIGMA_ACCESS_TOKEN`

4. **Get Your Figma File ID**
   - Open your Figma design file
   - Copy the file ID from the URL: `https://www.figma.com/file/{FILE_ID}/...`
   - Paste it into `.env.local` as `FIGMA_FILE_ID`

5. **Verify Configuration**
   - Ensure Figma desktop app is running
   - Check that the MCP server is accessible at `http://localhost:3845`

### 3. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Figma MCP Integration

This project uses Figma MCP to access design assets in real-time. Assets referenced in the NavBar component are served directly from your Figma file via the local MCP server.

**Important:** The Figma desktop app must be running for assets to load properly.

📖 **See [FIGMA_MCP_GUIDE.md](./FIGMA_MCP_GUIDE.md) for detailed documentation**, including:
- How Figma MCP works
- Troubleshooting common issues
- Production deployment strategies
- Best practices

## Project Structure

- `pages/` - Next.js pages
- `components/` - React components (NavBar, etc.)
- `styles/` - CSS modules and global styles
- `.env.local.example` - Environment variables template

## Learn More

- [Figma MCP Documentation](https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server)
- [Next.js Documentation](https://nextjs.org/docs)
- [Model Context Protocol](https://www.figma.com/resource-library/what-is-mcp/)
