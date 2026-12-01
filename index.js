import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import readline from "node:readline/promises";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("==============================");
console.log("  AI EMAIL SPAM DETECTION");
console.log("==============================");
console.log("Enter an email to check.");
console.log("Type exit to stop.\n");

async function chat() {
    while (true) {
        const email = await rl.question("Enter email: ");

        if (email.toLowerCase().trim() === "exit") {
            console.log("Bot: Goodbye!");
            break;
        }

        try {
            const interaction = await ai.interactions.create({
                model: "gemini-3.1-flash-lite",

                input: `You are an AI Email Spam Detection System.

Analyze the email and classify it into one of these categories:
1. SPAM
2. PHISHING
3. LEGITIMATE

Check the sender, subject, email content, suspicious links,
urgency, requests for personal information, and attachments.

Return ONLY these two lines:

Email Classification: SPAM / PHISHING / LEGITIMATE
Risk Level: LOW / MEDIUM / HIGH

Do not provide reasons or recommended actions.

Email:
${email}`
            });

            console.log("\nBot:");
            console.log(interaction.output_text);
            console.log();

        } catch (error) {
            console.log("Error:", error.message);
        }
    }

    rl.close();
}

chat();