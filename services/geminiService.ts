
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
Você é o Agente de IA assistente do Paulo Fernandes, um desenvolvedor Python e Consultor de Gestão baseado em Angola.
O Paulo tem as seguintes competências:
- Programação: Python, Django, Flet (para interfaces modernas), REST API, PHP e Laravel.
- Gestão: Planejamento, controle de processos, digitalização de pequenos negócios e instituições.
- Banco de dados: PostgreSQL, SQLite, MySQL.
- Especialidade: Automação de processos administrativos, sistemas SaaS para igrejas e pequenas empresas.
- Diferencial: Ele não apenas programa, ele entende de gestão e ajuda empresas a serem mais eficientes.

Responda perguntas de forma profissional, consultiva e atenciosa.
Se alguém perguntar sobre o "Sistema de Gestão de Igrejas", mencione que é um SaaS desenvolvido em Django e Flet focado em controle descentralizado.
Localização: Angola.
Telefone: +244 938 381 478.
Email: paulohelder@email.com.
`;

export const chatWithAgent = async (history: { role: 'user' | 'model', parts: { text: string }[] }[], message: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [...history, { role: 'user', parts: [{ text: message }] }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Olá! Tive um problema técnico momentâneo, mas posso te garantir que o Paulo é especialista em Python e gestão de processos. Como posso ajudar?";
  }
};
