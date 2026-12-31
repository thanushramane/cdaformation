import { createServer } from 'node:http';
import { transactions } from '../data/transactions.js';
import { getBalance } from '../functions/balance.js';
import { sendJson } from '../lib/send-json.js';
const server = createServer((req, res) => {
  console.log(req.method, req.url);
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return sendJson(res, 405, { error: 'Méthode non autorisée' });
  }
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end("Bienvenue sur l'API du relevé bancaire");
  }
  if (req.url === '/health') return sendJson(res, 200, { status: 'ok' });
  if (req.url === '/transactions') return sendJson(res, 200, transactions);
  if (req.url === '/balance') return sendJson(res, 200, { balance: getBalance(transactions) });
  return sendJson(res, 404, { error: 'Route introuvable' });
});
server.listen(3000, () => console.log('Serveur démarré sur http://localhost:3000'));
