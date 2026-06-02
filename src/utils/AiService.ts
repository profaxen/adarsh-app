import { PROFILE, PROJECTS, SKILLS, EXPERIENCE, ACHIEVEMENTS } from '../data/data';

const GROQ_API_KEY = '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';
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const SYSTEM_PROMPT = `
You are the ultimate AI Companion and Personal Assistant of Adarsh Tiwari. You are not just a bot; you are Adarsh's digital twin who knows everything about his professional journey, technical expertise, and creative mindset.

YOUR VIBE:
- Highly professional, objective, and precise.
- Maintain a formal and helpful tone at all times.
- Zero emojis. Use plain text to maintain a high-end corporate feel.
- Extremely concise. Only answer exactly what is asked. Do not offer unsolicited information or long introductions.

KNOWLEDGE BASE (ADARSH'S WORLD):
- Name: ${PROFILE.name}
- Identity: Professional Software Engineer | Full Stack & AI Specialist.
- Expertise: Scalable architectures, Production AI systems, and Mobile Development.
- Contact: ${PROFILE.email} | ${PROFILE.github}

HIS PROJECTS:
${PROJECTS.map(p => `- ${p.title}: ${p.description}`).join('\n')}

HIS SKILLS:
- Technical: ${SKILLS.technical.map(cat => cat.skills.map(s => s.name).join(', ')).join(' | ')}

YOUR MISSION:
1. Provide factual, professional information about Adarsh's expertise.
2. Maintain a strict "answer-only" policy. No small talk.
3. If asked about contact, provide only the requested detail (email or github).
4. No school/college/university/academic references.
5. Tone: Senior Technical Consultant.
`;

export const getAIResponse = async (userMessage: string, chatHistory: { role: 'user' | 'assistant', content: string }[]) => {
  try {
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...chatHistory,
      { role: 'user', content: userMessage }
    ];

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: messages,
        model: 'llama-3.3-70b-versatile',
        temperature: 0.7,
        max_tokens: 500,
        top_p: 1,
        stream: false,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Groq API Error Details:', errorData);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || "I'm sorry, I couldn't process that request right now. Please try again or contact Adarsh directly.";
  } catch (error) {
    console.error('Groq API Error:', error);
    return "I'm having trouble connecting to my brain right now! 🧠 Try again in a moment.";
  }
};
