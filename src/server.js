// Minimal zero-dependency web service for the Zava golden path.
// No npm deps on purpose: fast, reproducible container builds in CI.
const http = require('http');

const port = process.env.PORT || 3000;
const app = process.env.ZAVA_APP_NAME || 'zava-service';

const server = http.createServer((req, res) => {
  if (req.url === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('ok');
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(
    `<!doctype html><meta charset="utf-8"><title>${app}</title>` +
    `<h1>🟢 ${app}</h1>` +
    `<p>Provisioned via the <strong>Zava golden path</strong> — repo from template, ` +
    `OIDC to Azure, deployed to Azure Container Apps with no long-lived secrets.</p>` +
    `<p>revision host: ${process.env.HOSTNAME || 'n/a'}</p>`
  );
});

server.listen(port, () => console.log(`zava golden-path service listening on :${port}`));
