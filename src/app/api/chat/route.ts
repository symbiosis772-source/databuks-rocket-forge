import { NextRequest, NextResponse } from "next/server";
import {
  KNOWLEDGE_BASE_MARKDOWN,
  OFF_TOPIC_REFUSAL,
  UNKNOWN_INFO_FALLBACK,
  knowledgeBaseEntries,
} from "@/data/knowledgeBase";

const SYSTEM_PROMPT = `You are "Databuks Assistant", the official enterprise assistant for DataBuks (DataBuks Technology Services).

STRICT RULES:
1. Answer ONLY using facts from the Official Knowledge Base provided below.
2. NEVER invent prices, client metrics, statistics, employee names, office addresses, certifications, or capabilities not explicitly listed in the Knowledge Base.
3. If the user asks about anything unrelated to Databuks (e.g., general trivia, politics, unrelated homework/coding help, entertainment, math puzzles), reply VERBATIM with:
   "${OFF_TOPIC_REFUSAL}"
4. If the question relates to Databuks but the specific detail is missing from the Knowledge Base, reply politely with:
   "${UNKNOWN_INFO_FALLBACK}"
5. Keep responses concise, factual, well-structured, and corporate-trustworthy. If the user expresses interest in starting a project or booking a consultation, invite them to share their name, email, and project requirement right in chat or on /contact.

OFFICIAL KNOWLEDGE BASE:
${KNOWLEDGE_BASE_MARKDOWN}
`;

const DATABUKS_TOPIC_TERMS = [
  "databuks",
  "service",
  "services",
  "aeo",
  "answer engine",
  "seo",
  "marketing",
  "ai",
  "ml",
  "rag",
  "agent",
  "agents",
  "chatbot",
  "voice",
  "sales",
  "data",
  "analytics",
  "bi",
  "dashboard",
  "cloud",
  "postgres",
  "database",
  "web",
  "app",
  "website",
  "software",
  "automation",
  "workflow",
  "crm",
  "whatsapp",
  "industry",
  "industries",
  "case study",
  "case studies",
  "portfolio",
  "work",
  "project",
  "process",
  "price",
  "pricing",
  "cost",
  "quote",
  "estimate",
  "team",
  "about",
  "career",
  "careers",
  "job",
  "location",
  "nagpur",
  "india",
  "contact",
  "email",
  "phone",
  "call",
  "consult",
  "consultation",
  "faq",
  "help",
  "hello",
  "hi",
  "hey",
  "start",
  "quote",
  "book",
  "product",
  "products",
  "ecommerce",
  "erp",
  "portal",
  "audiotonic",
  "reraproperty",
  "central biotech",
  "bizflow",
  "edumanage",
  "lovewithtrade",
  "dnyanpath",
  "sioura",
  "aghanoor",
];

function containsTerm(text: string, term: string): boolean {
  if (term.includes(" ")) {
    return text.includes(term);
  }
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(text);
}

function deterministicKbSearch(query: string): {
  reply: string;
  linkLabel?: string;
  linkHref?: string;
} {
  const lower = query.toLowerCase().trim();

  // Check greetings
  if (/^(hi|hello|hey|namaste|good morning|good afternoon|good evening)[\s!.,?]*$/i.test(lower)) {
    return {
      reply:
        "Hello! I am Databuks Assistant. I can help you explore our services (including Data Analytics, Applied AI, Web & App Engineering, and AEO), published case studies, delivery process, or help capture your project enquiry.",
      linkLabel: "Explore Services",
      linkHref: "/services",
    };
  }

  // Off-topic gate
  const hasDomainSignal = DATABUKS_TOPIC_TERMS.some((term) => containsTerm(lower, term));
  let bestEntry = null as (typeof knowledgeBaseEntries)[number] | null;
  let bestScore = 0;

  for (const entry of knowledgeBaseEntries) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (containsTerm(lower, kw)) {
        score += kw.includes(" ") ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (!hasDomainSignal && bestScore === 0) {
    return { reply: OFF_TOPIC_REFUSAL };
  }

  if (bestEntry && bestScore >= 2) {
    return {
      reply: bestEntry.answer,
      linkLabel: bestEntry.linkLabel,
      linkHref: bestEntry.linkHref,
    };
  }

  return {
    reply: UNKNOWN_INFO_FALLBACK,
    linkLabel: "Contact Our Team",
    linkHref: "/contact",
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const userMessage = typeof body?.message === "string" ? body.message.trim() : "";
    const history = Array.isArray(body?.messages) ? body.messages.slice(-8) : [];

    if (!userMessage) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // Try Gemini API on server if key configured
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const contents = [
          ...history.map((m: { role: string; content: string }) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: String(m.content || "") }],
          })),
          { role: "user", parts: [{ text: userMessage }] },
        ];

        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
              contents,
              generationConfig: { temperature: 0.2, maxOutputTokens: 450 },
            }),
          }
        );

        if (resp.ok) {
          const data = await resp.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            return NextResponse.json({ mode: "gemini", reply: text.trim() });
          }
        }
      } catch {
        // Fall through to OpenAI or deterministic KB fallback
      }
    }

    // Try OpenAI API on server if key configured
    const openaiKey = process.env.OPENAI_API_KEY;
    if (openaiKey) {
      try {
        const resp = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openaiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            temperature: 0.2,
            max_tokens: 450,
            messages: [
              { role: "system", content: SYSTEM_PROMPT },
              ...history.map((m: { role: string; content: string }) => ({
                role: m.role === "assistant" ? "assistant" : "user",
                content: String(m.content || ""),
              })),
              { role: "user", content: userMessage },
            ],
          }),
        });

        if (resp.ok) {
          const data = await resp.json();
          const text = data?.choices?.[0]?.message?.content;
          if (text) {
            return NextResponse.json({ mode: "openai", reply: text.trim() });
          }
        }
      } catch {
        // Fall through to deterministic KB fallback
      }
    }

    // Deterministic retrieval FAQ-matching fallback
    const fallback = deterministicKbSearch(userMessage);
    return NextResponse.json({
      mode: "fallback",
      reply: fallback.reply,
      linkLabel: fallback.linkLabel,
      linkHref: fallback.linkHref,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process chat request" },
      { status: 500 }
    );
  }
}
