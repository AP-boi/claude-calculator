import { Anthropic } from "@anthropic-ai/sdk";
import OpenAI from "openai";
import { ItinerarySchema, ItineraryType } from "./itinerary-schema";

interface GenerateParams {
  destination: string;
  days: number;
  budget: "budget" | "mid-range" | "luxury";
  travelers: "solo" | "couple" | "family" | "friends";
}

function cleanJsonText(raw: string): string {
  let cleaned = raw.trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```[a-z]*\n?/i, "").replace(/\n?```$/i, "");
  }
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1) {
    cleaned = cleaned.substring(firstBrace, lastBrace + 1);
  }
  return cleaned;
}

export async function generateItinerary(input: GenerateParams): Promise<ItineraryType> {
  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  if (!anthropicKey && !openaiKey && !geminiKey) {
    throw new Error("NO_API_KEY_CONFIGURED");
  }

  const promptText = `
Destination: ${input.destination}
Duration: ${input.days} days
Budget Tier: ${input.budget}
Traveler Type: ${input.travelers}

Generate a realistic travel itinerary in India matching this EXACT JSON schema structure:
{
  "destination": "${input.destination}",
  "bestTimeToVisit": "season or months",
  "totalBudgetINR": 25000,
  "days": [
    {
      "dayNumber": 1,
      "theme": "Theme of the day",
      "activities": [
        {
          "time": "morning",
          "title": "Activity name",
          "location": "Location name",
          "notes": "Actionable travel tip"
        },
        {
          "time": "afternoon",
          "title": "Activity name",
          "location": "Location name",
          "notes": "Actionable travel tip"
        },
        {
          "time": "evening",
          "title": "Activity name",
          "location": "Location name",
          "notes": "Actionable travel tip"
        }
      ],
      "foodRecommendation": ["Food item 1", "Food item 2"],
      "estimatedDayCostINR": 8000
    }
  ],
  "transportTips": ["Tip 1", "Tip 2"],
  "stayRecommendations": [
    {
      "name": "Hotel Name",
      "type": "Heritage / Boutique / Budget",
      "priceRangeINR": "₹ 4,000 - ₹ 7,000 / night"
    }
  ]
}

CRITICAL RULES:
1. Return ONLY the JSON object. No markdown, no conversational text.
2. Provide exactly ${input.days} day entries under "days".
3. All cost numbers must be realistic Indian Rupees (INR) appropriate for a ${input.budget} budget.
4. Total budget must equal the sum of day costs.
5. If the destination is completely unrecognizable or outside India, return {"error": "NOT_INDIA"}.
`;

  let responseText = "";

  if (anthropicKey) {
    const anthropic = new Anthropic({ apiKey: anthropicKey });
    const res = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 4000,
      temperature: 0.7,
      system: "You are an expert Indian tourism travel guide. Output ONLY raw JSON.",
      messages: [{ role: "user", content: promptText }],
    });
    const block = res.content[0];
    if (block.type === "text") {
      responseText = block.text;
    }
  } else if (openaiKey) {
    const openai = new OpenAI({ apiKey: openaiKey });
    const res = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are an expert Indian tourism travel guide. Output ONLY raw JSON." },
        { role: "user", content: promptText },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    });
    responseText = res.choices[0]?.message?.content || "";
  } else if (geminiKey) {
    const openai = new OpenAI({
      apiKey: geminiKey,
      baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
    });
    const res = await openai.chat.completions.create({
      model: "gemini-1.5-flash",
      messages: [
        { role: "system", content: "You are an expert Indian tourism travel guide. Output ONLY raw JSON." },
        { role: "user", content: promptText },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    });
    responseText = res.choices[0]?.message?.content || "";
  }

  const cleaned = cleanJsonText(responseText);
  const parsed = JSON.parse(cleaned);

  if (parsed.error === "NOT_INDIA") {
    throw new Error("NOT_INDIA");
  }

  const validated = ItinerarySchema.safeParse(parsed);
  if (!validated.success) {
    throw new Error(`SCHEMA_VALIDATION_FAILED: ${validated.error.message}`);
  }

  return { ...validated.data, source: "live" };
}
