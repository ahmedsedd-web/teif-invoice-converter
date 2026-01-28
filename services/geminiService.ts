
import { ExtractionResult } from "../types";

/**
 * We no longer import GoogleGenAI because we are using 
 * your WordPress site as a secure proxy (Shield).
 */

export const extractInvoiceData = async (
  fileData: string,
  mimeType: string
): Promise<ExtractionResult> => {
  
  // 1. Point this to your WordPress REST API endpoint
  const WP_PROXY_URL = "https://ahmedseddikbeldi.tn/wp-json/invoice-app/v1/convert";

  // 2. Prepare the payload exactly how Gemini expects it
  const payload = {
    contents: [
      {
        parts: [
          {
            inline_data: {
              data: fileData.split(",")[1], // Remove base64 prefix
              mime_type: mimeType,
            },
          },
          {
            text: "Extract data and generate the UBL 2.1 XML for this invoice. Ensure the Timbre Fiscal is correctly identified (typically 1.000 TND) and the Matricule Fiscal follows the Tunisian format.",
          },
        ],
      },
    ],
    // We pass the generation config to ensure JSON output
    generationConfig: {
      response_mime_type: "application/json",
    }
  };

  try {
    const response = await fetch(WP_PROXY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to connect to WordPress Proxy");
    }

    const result = await response.json();

    /**
     * The response structure from Gemini through the proxy will look like:
     * result.candidates[0].content.parts[0].text
     */
    const aiText = result.candidates[0].content.parts[0].text;
    
    if (!aiText) throw new Error("Empty response from AI");
    
    return JSON.parse(aiText) as ExtractionResult;

  } catch (error) {
    console.error("Extraction Error:", error);
    throw error;
  }
};
