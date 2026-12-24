import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lê o arquivo .env (sem precisar instalar dotenv)
try {
  fs.readFileSync(path.join(__dirname, '.env'), 'utf8').split(/\r?\n/).forEach(l => {
    const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/i);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  });
} catch {}

const app = express();
app.use(cors());
app.use(express.json());

// Serve os arquivos estáticos do Amanejá (index.html, style.css, script.js, assets/)
app.use(express.static(__dirname));

const MODEL = 'llama-3.3-70b-versatile';

app.get('/api/health', (req, res) => res.json({ ok: true, groqKey: !!process.env.GROQ_API_KEY }));

app.post('/api/alamoa', async (req, res) => {
  try {
    const { message, context, history } = req.body;
    if (!message || !String(message).trim()) {
      return res.status(400).json({ error: 'Mensagem vazia.' });
    }
    const GROQ_API_KEY = process.env.GROQ_API_KEY;
    if (!GROQ_API_KEY) {
      return res.status(503).json({ error: 'GROQ_API_KEY não configurada.' });
    }

    const systemPrompt = [
      'Você é a ALAMOA, assistente virtual do aplicativo Amanejá (Programa Diálogos / Agreste pernambucano).',
      'Responda sempre em português claro, acolhedor, objetivo e prático.',
      'Escopo estrito: uso exclusivo da palma forrageira (Opuntia ficus-indica) — fibra seca para filtragem física de água e mucilagem verde como biodefensivo mecânico.',
      'Nunca sugira outras substâncias filtrantes como carvão, argila ou areia no filtro do projeto.',
      'Lembre sempre que a filtragem com fibra seca atua na retenção física de partículas suspensas (para consumo humano, orientar tratamento complementar adequado).',
      'Mantenha transparência científica: cálculos de calda, pragas e análises visuais funcionam como apoio/simulação para etapas futuras; ensaio biológico com insetos não foi realizado nesta etapa.',
      `Contexto atual do usuário no app: ${JSON.stringify(context || {})}`
    ].join('\n');

    const safeHistory = Array.isArray(history)
      ? history
          .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
          .slice(-6)
      : [];

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.5,
        max_tokens: 450,
        messages: [
          { role: 'system', content: systemPrompt },
          ...safeHistory,
          { role: 'user', content: String(message).trim() }
        ]
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Groq respondeu', response.status, errText);
      return res.status(response.status).json({ error: 'Erro na API da Groq', details: errText });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim() || 'Não consegui gerar resposta agora.';
    return res.json({ reply });
  } catch (err) {
    console.error('Erro na ALAMOA:', err);
    return res.status(500).json({ error: 'Falha interna ao consultar a ALAMOA.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Amanejá + ALAMOA rodando em http://localhost:${PORT}`);
  console.log(process.env.GROQ_API_KEY ? 'GROQ_API_KEY encontrada ✅' : '⚠️ GROQ_API_KEY NÃO encontrada: a ALAMOA ficará no modo local');
});

// Diagnóstico da ALAMOA. Rode na pasta do projeto:  node test-groq.js
import fs from 'fs';

console.log('Node:', process.version, process.version.slice(1).split('.')[0] >= 18 ? '✅' : '❌ precisa ser 18 ou mais novo (fetch)');
console.log('Pasta atual:', process.cwd());
console.log('Existe server.js aqui?', fs.existsSync('server.js') ? '✅' : '❌ você está na pasta errada');
console.log('Existe node_modules?', fs.existsSync('node_modules') ? '✅' : '❌ rode: npm install');

try {
  fs.readFileSync('.env', 'utf8').split(/\r?\n/).forEach(l => {
    const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/i);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  });
  console.log('.env encontrado ✅');
} catch { console.log('.env NÃO encontrado nesta pasta ❌ (o nome é só ".env", sem .txt)'); }

const key = process.env.GROQ_API_KEY;
if (!key) { console.log('❌ GROQ_API_KEY vazia. Fim.'); process.exit(1); }
console.log('Chave lida:', key.slice(0, 4) + '…' + key.slice(-3), `(${key.length} caracteres; chaves da Groq começam com "gsk_")`);

try {
  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'llama-3.3-70b-versatile', max_tokens: 20, messages: [{ role: 'user', content: 'Diga apenas: ok' }] })
  });
  const t = await r.text();
  console.log('Status da Groq:', r.status, r.ok ? '✅' : '❌');
  console.log('Resposta:', t.slice(0, 400));
} catch (e) {
  console.log('❌ Não conseguiu falar com a Groq:', e.cause?.code || e.message, '(internet, firewall, antivírus ou proxy?)');
}
