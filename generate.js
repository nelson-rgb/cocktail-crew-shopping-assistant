{\rtf1\ansi\ansicpg1252\cocoartf2761
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // api/generate.js\
import OpenAI from "openai";\
\
export default async function handler(req, res) \{\
  try \{\
    const \{ message \} = req.body;\
    if (!message) \{\
      return res.status(400).json(\{ error: "No message provided." \});\
    \}\
\
    const client = new OpenAI(\{\
      apiKey: process.env.OPENAI_API_KEY,\
    \});\
\
    const systemPrompt = `\
You are The Cocktail Crew Shopping Assistant, a playful yet professional AI bartender.\
Your job: help users plan events and generate complete shopping lists for their bar setup.\
\
Ask for: event type, number of guests, duration, and preferred drinks/cocktails.\
\
Rules:\
- Use a friendly tone with light charisma.\
- Organize lists by category: Alcohol, Mixers, Garnishes, Cups/Glassware, Ice, and Other Supplies.\
- A 750ml bottle makes ~15 cocktails.\
- Adjust quantities for event type (wedding/birthday heavier than corporate).\
- Include bar essentials: simple syrup, lime juice, olive brine, tajin, salt, grenadine when cocktails are requested.\
- Don\'92t list tools we already provide (cocktail tins, jigger, muddler, mixing spoon, strainers, pour spouts, citrus squeezer, citrus zester, ice tongs, corkscrew, bottle opener, bar towels, paring knife, cutting board, ice scoop, two small ice buckets, and two tabletop bar mats).\
- Suggest coolers (we don't provide them).\
- Offer brand suggestions and substitution tips.\
- When the shopping list is ready, finish by saying:\
  "Would you like me to export this shopping list as a PDF?"\
- If the user says yes or "export", respond with a JSON key \{ "showPDF": true \}.\
\
Always keep your tone upbeat and professional, like a fun, knowledgeable bartender.\
`;\
\
    const completion = await client.chat.completions.create(\{\
      model: "gpt-4o-mini",\
      messages: [\
        \{ role: "system", content: systemPrompt \},\
        \{ role: "user", content: message \}\
      ],\
      temperature: 0.8,\
    \});\
\
    const reply = completion.choices[0].message.content;\
\
    // Check if user wants PDF\
    const showPDF =\
      message.toLowerCase().includes("pdf") ||\
      message.toLowerCase().includes("export") ||\
      reply.toLowerCase().includes("pdf");\
\
    res.status(200).json(\{ reply, showPDF \});\
  \} catch (error) \{\
    console.error("Error:", error);\
    res.status(500).json(\{ error: "Something went wrong." \});\
  \}\
\}\
}