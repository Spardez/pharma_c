/**
 * Converts a Google Maps Embed API URL into a standard Google Maps Search/View URL.
 * If the URL is not a Google Maps Embed URL, returns the original URL.
 * 
 * Example Input:
 * https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3606.859853514791!2d55.45461214742311!3d25.308912269704983!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5f3d3126f233%3A0x6d8f47b3c6ee043d!2sLANA%20PHARMACY%20L%20LC!5e0!3m2!1sen!2sin!4v1779182980237!5m2!1sen!2sin
 * 
 * Example Output:
 * https://www.google.com/maps/search/?api=1&query=LANA%20PHARMACY%20L%20LC
 */
export const getDirectionsUrl = (mapUrl: string): string => {
  if (!mapUrl) return "";
  
  if (mapUrl.includes("/maps/embed") || mapUrl.includes("embed?pb=")) {
    try {
      // Extract CID hex from the !1s parameter (format: 0x...%3A0x... or 0x...:0x...)
      const matchHex = mapUrl.match(/1s0x[0-9a-fA-F]+(?:%3A|:)0x([0-9a-fA-F]+)/);
      if (matchHex && matchHex[1]) {
        try {
          const cid = BigInt("0x" + matchHex[1]).toString();
          return `https://maps.google.com/?cid=${cid}`;
        } catch (e) {
          // If BigInt is not supported or fails, proceed to fallback
        }
      }

      // Fallback: Try to extract name from !2s parameter
      const match2s = mapUrl.match(/!2s([^!]+)/);
      if (match2s && match2s[1]) {
        const query = decodeURIComponent(match2s[1]);
        return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
      }
    } catch (error) {
      console.error("Error parsing maps embed URL:", error);
    }
  }

  return mapUrl;
};
