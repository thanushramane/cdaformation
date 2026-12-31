import { createServer } from 'node:http';
const server = createServer((req, res) => {
  console.log(req.method, req.url);
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  if (req.url === '/') {
    res.writeHead(200);
    return res.end("Bienvenue sur l'API du relevé bancaire");
  }
  if (req.url === '/health') {
    res.writeHead(200);
    return res.end('OK');
  }
  res.writeHead(404);
  res.end('Page introuvable');
});
server.listen(3000, () => console.log('Serveur démarré sur http://localhost:3000'));
