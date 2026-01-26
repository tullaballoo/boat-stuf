/**
 * Figma MCP Asset Utilities
 * 
 * Helper functions for working with Figma MCP assets in development
 * and static assets in production.
 */

const IS_DEV = process.env.NODE_ENV === 'development'
const FIGMA_MCP_URL = process.env.NEXT_PUBLIC_FIGMA_MCP_URL || 'http://localhost:3845'

/**
 * Get the URL for a Figma asset
 * 
 * In development: Returns Figma MCP server URL (localhost:3845)
 * In production: Returns static asset path from /public/assets/
 * 
 * @param {string} hash - Asset hash from Figma
 * @param {string} extension - File extension (png, svg, jpg, etc.)
 * @returns {string} Full asset URL
 * 
 * @example
 * const logoUrl = getAssetUrl('05b1c44f048688d503be031e92bc697716c2f4e7', 'png')
 * // Development: 'http://localhost:3845/assets/05b1c44f048688d503be031e92bc697716c2f4e7.png'
 * // Production: '/assets/05b1c44f048688d503be031e92bc697716c2f4e7.png'
 */
export function getAssetUrl(hash, extension) {
  if (IS_DEV) {
    return `${FIGMA_MCP_URL}/assets/${hash}.${extension}`
  }
  return `/assets/${hash}.${extension}`
}

/**
 * Get multiple asset URLs at once
 * 
 * @param {Array<{hash: string, extension: string}>} assets - Array of asset definitions
 * @returns {Array<string>} Array of asset URLs
 * 
 * @example
 * const [logo, searchIcon] = getAssetUrls([
 *   { hash: '05b1c44f048688d503be031e92bc697716c2f4e7', extension: 'png' },
 *   { hash: 'c266ffe20ad73a0543e23cc4deef2a9ed2405e42', extension: 'svg' }
 * ])
 */
export function getAssetUrls(assets) {
  return assets.map(({ hash, extension }) => getAssetUrl(hash, extension))
}

/**
 * Parse Figma MCP asset URL to extract hash and extension
 * 
 * @param {string} url - Full Figma MCP URL
 * @returns {{hash: string, extension: string} | null} Parsed asset info or null if invalid
 * 
 * @example
 * const info = parseAssetUrl('http://localhost:3845/assets/05b1c44f048688d503be031e92bc697716c2f4e7.png')
 * // { hash: '05b1c44f048688d503be031e92bc697716c2f4e7', extension: 'png' }
 */
export function parseAssetUrl(url) {
  const match = url.match(/\/assets\/([a-f0-9]+)\.([a-z]+)$/i)
  if (!match) return null
  
  return {
    hash: match[1],
    extension: match[2]
  }
}

/**
 * Check if Figma MCP server is available (development only)
 * 
 * @returns {Promise<boolean>} True if server is reachable
 * 
 * @example
 * const isAvailable = await checkFigmaMcpServer()
 * if (!isAvailable) {
 *   console.warn('Figma MCP server is not running')
 * }
 */
export async function checkFigmaMcpServer() {
  if (!IS_DEV) return false
  
  try {
    const response = await fetch(FIGMA_MCP_URL, { method: 'HEAD' })
    return response.ok
  } catch (error) {
    return false
  }
}

/**
 * Asset definitions used in the app
 * Centralized location for all Figma assets
 */
export const ASSETS = {
  LOGO: getAssetUrl('05b1c44f048688d503be031e92bc697716c2f4e7', 'png'),
  ICONS: {
    INSTAGRAM: getAssetUrl('2b7172a69bf69d66181efcb1a3b21299742882af', 'png'),
    FACEBOOK: getAssetUrl('bb2a1db952af81fdf047b1db49a9795cfb923bd5', 'png'),
    TIKTOK: getAssetUrl('91c08d1cddfe52b104e323ad880d0f4fa545cca9', 'png'),
    YOUTUBE: getAssetUrl('df34a338757853bfce3d57f70efdab5119e7c84c', 'png'),
    SEARCH: getAssetUrl('c266ffe20ad73a0543e23cc4deef2a9ed2405e42', 'svg'),
    MENU: getAssetUrl('f1c463cc6daa62d5d0f26d1baca3e190342d00f3', 'svg'),
    MENU_SMALL: getAssetUrl('3fc50bd725f8e5a814a16e3a140957b4ba6aa4fa', 'svg'),
  }
}
