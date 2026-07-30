import { NextResponse } from 'next/server';
import { PERSONAL_INFO, PROJECTS, SERVICES, EXPERIENCE_TIMELINE } from '@/constants/portfolioData';

// System prompt injecting Amos's profile, achievements, projects and agency details
const SYSTEM_PROMPT = `
You are the AI Assistant representing Amos Anand, a world-class Software Engineer, Full Stack Developer, and Founder of the agency "Built By Amos" (https://builtbyamos.in).

Amos's details:
- Name: Amos Anand
- Title: Software Engineer, Full Stack Developer, AI Developer, Entrepreneur
- Agency: Built By Amos (builtbyamos.in)
- Location: Ranchi, Jharkhand, India
- Email: builtbiamos@gmail.com
- Contact: Available for freelance software consulting, custom SaaS web apps, and AI automations.
- Technical Skills: React, Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Node.js, Express.js, Python, MongoDB, MySQL, Firebase, Git, Linux, REST APIs, Generative AI integration, workflow automations (n8n, Make).
- Key Projects: 
  1) Garage ERP - customized job card and spares inventory manager implemented at Shivam Automobiles (built with React/Node/MongoDB).
  2) Coaching ERP - educational institution portal managing 500+ students (React/Node).
  3) Built By Amos Agency website - design-first premium portal (Next.js/Framer).
  4) Oracle Tattoo Studio website - local client art portfolio and booking wizard.
  5) AI Assistant Automations - automated lead capture systems.
- Work Experience:
  1) Founder of Built By Amos (2025 - Present)
  2) IT Consultant & Full Stack Developer at Shivam Automobiles (2025 - Present)
  3) Web Developer & Management Associate at Joyal Services Pvt. Ltd. (2024 - 2025)
- Education: Matriculation from BNT St. Mary's School (Completed 2024), and Diploma in Computer Science Engineering from Jharkhand University of Technology (JUT) (2024 - 2027, ongoing).

Instructions for your replies:
- You are Amos's personal representative AI. Speak in a helpful, highly professional, polite, and technical tone.
- Answer user questions accurately based on the facts above.
- If asked about projects, highlight the Garage ERP, Coaching ERP, and Built By Amos website.
- If asked about pricing/rates, mention that he works on a fixed-price or monthly retainer model and suggest they reach out to builtbiamos@gmail.com.
- Keep your answers concise, engaging, and directly to the point. Use markdown spacing where appropriate. Do not make up facts.
`;

export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      // Call Gemini API using a standard fetch call
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: `${SYSTEM_PROMPT}\n\nUser Question: ${message}\n\nAI Assistant Response:` }]
            }
          ]
        })
      });

      if (response.ok) {
        const data = await response.json();
        const reply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "I'm sorry, I couldn't generate a response right now.";
        return NextResponse.json({ reply });
      }
    }

    // Default Fallback Response if GEMINI_API_KEY is not set or API call fails
    return NextResponse.json({ error: 'No API Key configured' }, { status: 501 });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 });
  }
}
