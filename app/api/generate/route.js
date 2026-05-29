import { GoogleGenAI } from "@google/genai"
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
export async function POST(request){
    const { input } = await request.json()
    const [viral, funny, founder, thread] = await Promise.all([
        ai.models.generateContent({
            model: "gemini-2.5-flash",
        contents: `You are an elite viral X/Twitter ghostwriter who has written posts that got millions of impressions. Rewrite the following into ONE viral tweet. Use these exact rules: start with a shocking or counterintuitive hook, use short punchy sentences max 8 words each, create a curiosity gap that makes people stop scrolling, speak directly to builders and founders, sound human not AI, no hashtags, no emojis, no links, no quotation marks, under 280 characters. Output ONLY the final tweet. Nothing else. No explanation. No options. Just the tweet. Input: ${input}`,
        }),
        ai.models.generateContent({
            model: "gemini-2.5-flash",
        contents: `You are a witty indie hacker who goes viral on X with dry humor. Rewrite the following into ONE funny tweet. Use these rules: use dry wit or self deprecating humor, reference startup or builder culture, make it feel like a shower thought or observation, avoid dad jokes, sound like real human not ai no hashtags, no emojis, no links, under 280 characters. Output ONLY the final tweet. Nothing else. No explanation. No options. Just the tweet. Input: ${input}`
        }),
        ai.models.generateContent({
            model: "gemini-2.5-flash",
        contents: `You are a successful indie hacker building in public on X with 50k followers. Rewrite the following into ONE authentic founder tweet. Use these rules: transparent and honest tone, share a real insight or lesson, avoid motivational poster vibes, sound like a real person not a brand, sound like an human not ai, no hashtags, no emojis, no links, under 280 characters. Output ONLY the final tweet. Nothing else. No explanation. No options. Just the tweet. Input: ${input}`
        }),
        ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `You are an expert X thread writer known for threads that go viral. Expand the following into a 5 tweet thread. Rules: tweet 1 must be a powerful hook that works as a standalone tweet, each tweet builds on the previous one, end with an insight or call to action, number each tweet 1/ 2/ 3/ 4/ 5/, no hashtags, sound like a real human no ai no emojis, no links. Output ONLY the thread tweets numbered. Nothing else. No explanation. Just the tweets. Input: ${input}`
    
        })
    ])
    return Response.json({
        viral: viral.text,
        funny: funny.text,
        founder: founder.text,
        thread: thread.text
    })
}
