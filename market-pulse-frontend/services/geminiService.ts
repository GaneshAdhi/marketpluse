import { GoogleGenAI, FunctionDeclaration, Type } from "@google/genai";
import type { Asset, Contact } from "../types";

const apiKey = process.env.API_KEY;
if (!apiKey) {
    console.error("API_KEY environment variable is not set");
}
const ai = new GoogleGenAI({ apiKey: apiKey || '' });

const functionDeclarations: FunctionDeclaration[] = [
    {
        name: 'navigateTo',
        description: 'Navigates to a different view in the application.',
        parameters: {
            type: Type.OBJECT,
            properties: {
                view: {
                    type: Type.STRING,
                    description: 'The view to navigate to. Options are: dashboard, trading, crm, tasks, ai, settings.',
                },
            },
            required: ['view'],
        },
    },
    {
        name: 'selectAsset',
        description: 'Selects a specific asset to view its details, automatically navigating to the trading view if not already there.',
        parameters: {
            type: Type.OBJECT,
            properties: {
                assetSymbol: {
                    type: Type.STRING,
                    description: 'The symbol of the asset to select. For example: BTC, ETH, TSLA.',
                },
            },
            required: ['assetSymbol'],
        },
    },
    {
        name: 'draftEmail',
        description: 'Drafts an email to a specified recipient with a given goal or topic.',
        parameters: {
            type: Type.OBJECT,
            properties: {
                recipientName: {
                    type: Type.STRING,
                    description: 'The name of the person the email is for. It could be a contact name or any name mentioned by the user.',
                },
                goal: {
                    type: Type.STRING,
                    description: 'The main objective or topic of the email. For example: "Follow up on our last meeting", "Q4 projections".',
                },
            },
            required: ['recipientName', 'goal'],
        },
    },
];

/**
 * Generates trading analysis for a given asset using the Gemini API.
 * @param asset The asset to analyze.
 * @returns A promise that resolves to a string containing the analysis.
 */
export const getTradingAnalysis = async (asset: Asset): Promise<string> => {
  if (!apiKey) return "API key is not configured. Please set the API_KEY environment variable.";
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Provide a brief, insightful trading analysis for ${asset.name} (${asset.symbol}).
      The current price is $${asset.currentPrice.toFixed(2)}.
      The 24-hour price change is ${asset.priceChangePercent.toFixed(2)}%.
      The current RSI is ${asset.currentRsi.toFixed(2)}.

      Analyze the current situation based on these metrics.
      - If RSI is > 70, it's considered overbought.
      - If RSI is < 30, it's considered oversold.
      - Otherwise, it's neutral.

      Provide a short-term outlook (bullish, bearish, or neutral) and one key takeaway.
      Format the response in plain text, not markdown. Start directly with the analysis.
    `;
    
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error getting trading analysis:", error);
    return "Could not retrieve AI analysis at this time. Please check your API key and network connection.";
  }
};

/**
 * Drafts a CRM follow-up email using the Gemini API.
 * @param contact The contact to draft the email for.
 * @param goal The goal of the email.
 * @returns A promise that resolves to a string containing the drafted email.
 */
export const draftCrmEmail = async (contact: Contact, goal: string): Promise<string> => {
  if (!apiKey) return "API key is not configured. Please set the API_KEY environment variable.";
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Draft a professional and concise follow-up email to a contact.

      **My Information:**
      - Name: Demo User
      - Company: MarketPulse

      **Contact Information:**
      - Name: ${contact.name}
      - Company: ${contact.company}
      - Status: ${contact.status}

      **Context:**
      - My goal for this email is: "${goal}".
      - Last interaction: A "${contact.interactions[0]?.type}" on ${contact.interactions[0]?.date} about "${contact.interactions[0]?.summary}".
      - Open tasks for this contact: ${contact.tasks.filter(t => !t.completed).map(t => t.text).join(', ') || 'None'}.

      **Instructions:**
      - The email should be friendly but professional.
      - It should clearly state the purpose (my goal).
      - Keep it brief, around 3-4 sentences.
      - Do not include a subject line, just the body of the email.
      - Sign off as "Demo User".
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error drafting CRM email:", error);
    return `Could not draft email. Error: ${error instanceof Error ? error.message : 'Unknown error'}. Please check your API key.`;
  }
};

export const getAiAssistantResponse = async (prompt: string, history: {role: string; parts: {text: string}[]}[] ) => {
    if (!apiKey) return { text: "API key is not configured." };
    try {
        const contents = [...history, { role: 'user', parts: [{ text: prompt }] }];
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: contents,
            config: {
                tools: [{ functionDeclarations }],
            },
        });

        if (response.functionCalls && response.functionCalls.length > 0) {
            return { functionCalls: response.functionCalls };
        }
        
        return { text: response.text };

    } catch (error) {
        console.error("Error getting AI assistant response:", error);
        return { text: "Sorry, I encountered an error. Please try again." };
    }
};

export const getDraftedEmail = async (recipientName: string, goal: string): Promise<string> => {
  if (!apiKey) return "API key is not configured.";
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Draft a professional and concise email.

      **Recipient Name:** ${recipientName}
      **Goal/Topic:** "${goal}"

      **Instructions:**
      - The email should be friendly but professional.
      - It should clearly address the goal.
      - Keep it brief, around 3-5 sentences.
      - Do not include a subject line, just the body of the email.
      - Sign off as "Demo User".
    `;
    const response = await ai.models.generateContent({ model, contents: prompt });
    return response.text;
  } catch (error) {
    console.error("Error drafting email:", error);
    return `Could not draft email. Error: ${error instanceof Error ? error.message : 'Unknown error'}.`;
  }
};