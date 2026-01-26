# Figma MCP Integration Guide

## Overview

This project uses Figma's Model Context Protocol (MCP) server to load design assets directly from Figma design files. The MCP server provides a bridge between your Figma designs and the web application.

## How It Works

1. **Figma Desktop App**: When running, the Figma desktop app starts a local MCP server on `http://localhost:3845`
2. **Asset URLs**: Design assets in Figma are exposed via URLs like `http://localhost:3845/assets/{asset-hash}.{extension}`
3. **Real-time Updates**: When you update designs in Figma, the assets are automatically updated (you may need to refresh the browser)

## Asset URL Format

Assets from Figma MCP follow this pattern:
```
http://localhost:3845/assets/{hash}.{extension}
```

Example:
```
http://localhost:3845/assets/05b1c44f048688d503be031e92bc697716c2f4e7.png
```

## Getting Asset URLs

### Method 1: Figma Desktop App (Recommended)
1. Open your Figma file in the Figma desktop app
2. Right-click on an asset (image, icon, etc.)
3. Select "Copy/Paste as" → "Copy link"
4. Use this URL in your code

### Method 2: Figma Dev Mode
1. Open your Figma file
2. Switch to Dev Mode (Shift + D)
3. Select the asset
4. In the inspect panel, you'll see the asset URL

## Using Assets in Code

```jsx
// components/NavBar.js
const LOGO = 'http://localhost:3845/assets/05b1c44f048688d503be031e92bc697716c2f4e7.png'
const IMG_SEARCH = 'http://localhost:3845/assets/c266ffe20ad73a0543e23cc4deef2a9ed2405e42.svg'

export default function NavBar() {
  return (
    <header>
      <img src={LOGO} alt="Logo" />
      <img src={IMG_SEARCH} alt="Search" />
    </header>
  )
}
```

## Troubleshooting

### Assets Not Loading (404 Errors)

**Problem**: Images show broken image icons or 404 errors in the browser console.

**Solutions**:
1. **Check Figma Desktop App is Running**
   - Open Figma desktop app
   - Verify it's logged in to your account
   - The MCP server only runs when the desktop app is open

2. **Verify MCP Server is Active**
   - Open `http://localhost:3845` in your browser
   - You should see a Figma MCP server response (not an error page)

3. **Check Asset URLs are Correct**
   - Asset hashes are unique to each design element
   - If you've updated the design, the hash may have changed
   - Get fresh URLs from Figma

4. **Network Issues**
   - Check browser console for CORS errors
   - Ensure no firewall is blocking localhost:3845

### CORS (Cross-Origin) Errors

**Problem**: Browser console shows CORS policy errors.

**Solution**: The Figma MCP server should allow CORS by default, but if you encounter issues:
- Restart the Figma desktop app
- Check that you're accessing the Next.js app via `http://localhost:3000` (not `127.0.0.1` or another address)

### Assets Not Updating After Design Changes

**Problem**: You changed the design in Figma but don't see updates in the app.

**Solutions**:
1. **Hard Refresh Browser**
   - Chrome/Edge: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
   - Firefox: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)

2. **Get New Asset URLs**
   - If you modified an asset significantly, its hash may have changed
   - Copy the new asset URL from Figma

3. **Clear Next.js Cache**
   ```bash
   rm -rf .next
   npm run dev
   ```

### Port 3845 Already in Use

**Problem**: Error message about port 3845 being in use.

**Solutions**:
- Close all instances of Figma desktop app
- Restart Figma desktop app
- Check for other processes using port 3845:
  ```bash
  # On Mac/Linux
  lsof -i :3845
  
  # On Windows
  netstat -ano | findstr :3845
  ```

## Production Deployment

⚠️ **Important**: The Figma MCP server (`localhost:3845`) only works in development.

For production, you should:

1. **Export Assets**: Export final assets from Figma as static files
2. **Store in Public Folder**: Place them in `/public/assets/`
3. **Update URLs**: Change asset URLs from `http://localhost:3845/assets/...` to `/assets/...`
4. **Use Next.js Image**: Optionally use `next/image` for optimization:
   ```jsx
   import Image from 'next/image'
   
   <Image src="/assets/logo.png" alt="Logo" width={200} height={50} />
   ```

Alternatively, use a CDN or cloud storage (AWS S3, Cloudinary, etc.) for production assets.

## Environment-Based Asset Loading

For a flexible setup that works in both dev and production:

```jsx
// lib/assets.js
const IS_DEV = process.env.NODE_ENV === 'development'
const FIGMA_MCP_URL = process.env.NEXT_PUBLIC_FIGMA_MCP_URL || 'http://localhost:3845'

export function getAssetUrl(hash, extension) {
  if (IS_DEV) {
    return `${FIGMA_MCP_URL}/assets/${hash}.${extension}`
  }
  return `/assets/${hash}.${extension}`
}

// Usage in components
import { getAssetUrl } from '../lib/assets'

const LOGO = getAssetUrl('05b1c44f048688d503be031e92bc697716c2f4e7', 'png')
```

## Best Practices

1. **Use Meaningful Variable Names**: Name your asset constants clearly (e.g., `LOGO`, `IMG_SEARCH`, `ICON_FB`)
2. **Document Asset Sources**: Add comments linking to the Figma frame/component
3. **Version Control**: Don't commit `.env.local` - use `.env.local.example` instead
4. **Organize Assets**: Group related assets together in your code
5. **Performance**: Consider lazy loading images that are below the fold

## Further Reading

- [Figma MCP Server Guide](https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server)
- [Model Context Protocol](https://www.figma.com/resource-library/what-is-mcp/)
- [Next.js Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)
