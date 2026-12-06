import { loadFontFromData } from './loadFont.js'

const READABLE_TYPES = new Set(['basic', 'cors', 'default'])

/**
 * Load the font from a website using the given URL.
 *
 * This function is asycronous, and fetchs the data via the given fetch function.
 * This is required due to the fetching of data across the internet via HTTP protocols.
 *
 * @param {String} fontUrl - URL of font file to load
 * @param {Function} fetch - function to use for fetching the font from Google
 * @returns {Font} new font object which contains the contents of the font
 *
 * @example
 * // see the examples for additional information
 * const fontUrl = "https://72.62.112.88/v3/docs/fonts/Montserrat/Montserrat-Regular.ttf"
 * const font = await loadWebFont(fontUrl, fetchFunc)
 */
export const loadWebFont = async (fontUrl, fetch) => {
  // fetch the font (raw data)
  const response = await fetch(fontUrl)

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} (${response.statusText}) when fetching font: ${fontUrl}`)
  }

  if (response.type && !READABLE_TYPES.has(response.type)) {
    throw new Error(`Unreadable response type "${response.type}" for font: ${fontUrl}`)
  }

  const fontData = await response.arrayBuffer()

  // convert the data received to FONT information
  const font = loadFontFromData(fontData)

  return font
}
