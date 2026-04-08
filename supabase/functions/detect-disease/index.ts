import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      return new Response(
        JSON.stringify({ error: "No image provided" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const matches = imageBase64.match(/^data:(image\/\w+);base64,(.+)$/);
    if (!matches) {
      return new Response(
        JSON.stringify({ error: "Invalid image format" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const mimeType = matches[1];
    const base64Data = matches[2];

    const systemPrompt = `You are an expert agricultural AI combining Computer Vision (CV) and Natural Language Processing (NLP) capabilities.

Your task:
1. **CV Analysis**: Scan the entire field/image. Identify and locate ALL individual plants that appear defective, diseased, or unhealthy. For each defective plant, describe its visual location in the image (e.g., "top-left corner", "center of image", "bottom-right area").
2. **NLP Diagnosis**: For each defective plant found, provide a detailed disease diagnosis with treatment plan.

If NO defective plants are found, report a single entry with disease "All Plants Healthy".

You MUST call the report_field_analysis function with your complete analysis.

CV indicators to look for:
- Color anomalies: yellowing, browning, black spots, white powdery coating, rust-colored patches
- Texture changes: wilting, curling, holes, lesions, blight patterns
- Growth abnormalities: stunted growth, deformed leaves, unusual patterns
- Fungal/bacterial signs: mold, cankers, galls, ooze

Be precise about plant locations and thorough in diagnosis.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: [
              {
                type: "image_url",
                image_url: { url: `data:${mimeType};base64,${base64Data}` },
              },
              {
                type: "text",
                text: "Analyze this field/plant image using Computer Vision to find ALL defective plants. For each defective plant, provide its location in the image, disease diagnosis, severity, confidence, treatment steps, and prevention tips. If it's a single plant image, analyze that plant thoroughly.",
              },
            ],
          },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "report_field_analysis",
              description: "Report all defective plants found in the field image with their diagnoses",
              parameters: {
                type: "object",
                properties: {
                  summary: {
                    type: "string",
                    description: "Brief overall field health summary (1-2 sentences)",
                  },
                  total_plants_scanned: {
                    type: "number",
                    description: "Approximate number of plants visible in the image",
                  },
                  defective_count: {
                    type: "number",
                    description: "Number of defective/diseased plants found",
                  },
                  plants: {
                    type: "array",
                    description: "Array of each detected defective plant with diagnosis",
                    items: {
                      type: "object",
                      properties: {
                        plant_id: {
                          type: "number",
                          description: "Sequential number for this plant (1, 2, 3...)",
                        },
                        location: {
                          type: "string",
                          description: "Where this plant is located in the image (e.g., 'top-left corner', 'center')",
                        },
                        disease: {
                          type: "string",
                          description: "Name of the detected disease or 'Healthy'",
                        },
                        confidence: {
                          type: "number",
                          description: "Confidence percentage 0-100",
                        },
                        description: {
                          type: "string",
                          description: "Brief description of the disease, its cause, and visible symptoms",
                        },
                        severity: {
                          type: "string",
                          enum: ["low", "medium", "high"],
                          description: "Severity level",
                        },
                        cure: {
                          type: "array",
                          items: { type: "string" },
                          description: "List of treatment/cure steps",
                        },
                        prevention: {
                          type: "array",
                          items: { type: "string" },
                          description: "List of prevention tips",
                        },
                      },
                      required: ["plant_id", "location", "disease", "confidence", "description", "severity", "cure", "prevention"],
                      additionalProperties: false,
                    },
                  },
                },
                required: ["summary", "total_plants_scanned", "defective_count", "plants"],
                additionalProperties: false,
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "report_field_analysis" } },
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add funds." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];

    if (!toolCall) {
      throw new Error("AI did not return structured results");
    }

    const result = JSON.parse(toolCall.function.arguments);

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("detect-disease error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
