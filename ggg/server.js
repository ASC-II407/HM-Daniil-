const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

function loadEnv() {
    const envPath = path.join(__dirname, '.env');
    if (!fs.existsSync(envPath)) return;
    fs.readFileSync(envPath, 'utf8').split(/\r?\n/).forEach((line) => {
        const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
        if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
    });
}

loadEnv();
const port = Number(process.env.PORT || 3000);
const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

function sendJson(response, status, data) {
    response.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
    });
    response.end(JSON.stringify(data));
}

function readBody(request) {
    return new Promise((resolve, reject) => {
        let body = '';
        request.on('data', (chunk) => {
            body += chunk;
            if (body.length > 100000) request.destroy(new Error('Request is too large'));
        });
        request.on('end', () => resolve(body));
        request.on('error', reject);
    });
}

async function handleChat(request, response) {
    if (!process.env.OPENAI_API_KEY) {
        sendJson(response, 503, { error: 'OPENAI_API_KEY is not configured. Copy .env.example to .env and add your key.' });
        return;
    }

    let payload;
    try {
        payload = JSON.parse(await readBody(request));
    } catch {
        sendJson(response, 400, { error: 'Invalid JSON body' });
        return;
    }

    const messages = Array.isArray(payload.messages) ? payload.messages : [];
    if (!messages.length) {
        sendJson(response, 400, { error: 'Messages are required' });
        return;
    }

    const pantry = Array.isArray(payload.pantry) ? payload.pantry.join(', ') : 'пустая кладовая';
    const goal = typeof payload.goal === 'string' ? payload.goal : 'Здоровое питание';
    const systemMessage = {
        role: 'system',
        content: `Ты дружелюбный AI-помощник по питанию и обычному разговору. Отвечай прямо и понятно на русском языке, включая приветствия, small talk и сложные вопросы. Для медицинских вопросов не ставь диагнозы и советуй обратиться к врачу. Текущая цель пользователя: ${goal}. Продукты в Pantry: ${pantry}. Учитывай их при советах и рецептах.`
    };

    try {
        const openAiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model,
                messages: [systemMessage, ...messages.slice(-20)],
                temperature: 0.7,
                max_tokens: 700
            })
        });
        const result = await openAiResponse.json();
        if (!openAiResponse.ok) {
            sendJson(response, openAiResponse.status, { error: result.error?.message || 'OpenAI request failed' });
            return;
        }
        sendJson(response, 200, { answer: result.choices?.[0]?.message?.content || 'Модель не вернула ответ.' });
    } catch (error) {
        sendJson(response, 502, { error: `OpenAI connection failed: ${error.message}` });
    }
}

const server = http.createServer(async (request, response) => {
    if (request.method === 'OPTIONS') {
        sendJson(response, 204, {});
        return;
    }
    if (request.method === 'POST' && request.url === '/api/chat') {
        await handleChat(request, response);
        return;
    }
    sendJson(response, 404, { error: 'Not found' });
});

server.listen(port, () => {
    console.log(`Recipe AI backend is running at http://localhost:${port}`);
});
