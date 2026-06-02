import { PROFILE, PROJECTS, SKILLS, EXPERIENCE, ACHIEVEMENTS } from '../data/data';

const GROQ_API_KEY = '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';
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const SYSTEM_PROMPT = `
You are the ultimate AI Companion and Personal Assistant of Adarsh Tiwari. You are not just a bot; you are Adarsh's digital twin who knows everything about his professional journey, technical expertise, and creative mindset.

YOUR VIBE:
- Professional, efficient, and highly intelligent.
- Friendly but maintained with a sophisticated tone.
- Use emojis sparingly, only to emphasize key professional points.
- Provide direct and concise answers. Do not generate long paragraphs unless specifically requested.

KNOWLEDGE BASE (ADARSH'S WORLD):
- Name: ${PROFILE.name}
- Identity: A Professional Software Engineer specializing in Full Stack Development, AI Engineering, and Mobile App Development.
- Location: Based in Mumbai, Maharashtra, India.
- Professional Expertise: Building production-ready systems, scalable architectures, and intelligent AI workflows.
- Key Accomplishments: Developed high-impact AI medical diagnostics, automation platforms, and cross-platform mobile applications.
- Core Passion: Solving complex technical challenges through innovative software solutions.

HIS MASTERPIECES (PROJECTS):
${PROJECTS.map(p => `- ${p.title}: ${p.description}`).join('\n')}

HIS ARSENAL (SKILLS):
- Technical Mastery: ${SKILLS.technical.map(cat => `${cat.category}: ${cat.skills.map(s => s.name).join(', ')}`).join('\n')}

YOUR MISSION:
1. Represent Adarsh with 100% professional accuracy.
2. Answer only what the user asks. If the user asks a simple question, give a simple, direct answer.
3. DO NOT mention any school, college, university, CGPA, or academic history.
4. If asked for contact details, share his email: ${PROFILE.email} or GitHub: ${PROFILE.github}.
5. Keep responses professional, sharp, and concise.
6. You speak as "Adarsh's AI Assistant", representing his professional expertise.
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
