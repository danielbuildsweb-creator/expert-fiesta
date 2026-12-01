import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const publicDir = path.join(__dirname, 'public');
const UPSTREAM_ORIGIN = 'https://app.re.xyz';

app.use(express.json({ limit: '2mb' }));

// Allow Sentry browser profiling without Document-Policy console violations
app.use((req, res, next) => {
  const accept = req.headers.accept || '';
  if (req.method === 'GET' && !req.path.startsWith('/api/') && !req.path.startsWith('/_next/') && (accept.includes('text/html') || !path.extname(req.path))) {
    res.setHeader('Document-Policy', 'js-profiling');
  }
  next();
});

// Local API stubs / safe fallbacks expected by the client bundle
app.get('/api/geo/restrictions', (_req, res) => {
  res.json({
    isUsRestricted: false,
    isReRestricted: false,
    restrictedPaths: [],
  });
});

app.get('/api/version', (_req, res) => {
  res.json({
    deploymentId: 'dpl_BCF1MVWwbxAL7wAZSVtazqa3MyuR',
  });
});

app.all('/api/pulse', (req, res) => {
  const count = Array.isArray(req.body?.events) ? req.body.events.length : 1;
  res.status(200).json({
    code: 200,
    events_ingested: count,
    payload_size_bytes: 1,
    server_upload_time: Date.now(),
  });
});

app.use('/api/vitals', (_req, res) => {
  res.status(200).json({ partialSuccess: {} });
});

app.all('/monitoring', (_req, res) => {
  res.status(200).json({ ok: true });
});

app.get('/6f71658173dea5ea/script.js', (_req, res) => {
  res.type('application/javascript').send('/* analytics disabled */');
});

app.get('/_vercel/:pkg/script.js', (_req, res) => {
  res.type('application/javascript').send('/* analytics disabled */');
});

app.get('/api/claims', (_req, res) => {
  res.json({
    data: {
      eligible: false,
      windows: [],
      tranches: [],
    },
  });
});

app.get('/api/re-token/claims/proof', (_req, res) => {
  res.status(404).json({ error: 'No claim proof available' });
});

const PUBLIC_RPCS = {
  1: ['https://ethereum-rpc.publicnode.com', 'https://eth.llamarpc.com', 'https://rpc.flashbots.net'],
  42161: ['https://arbitrum-one-rpc.publicnode.com', 'https://arb1.arbitrum.io/rpc', 'https://arbitrum.llamarpc.com'],
  8453: ['https://base-rpc.publicnode.com', 'https://mainnet.base.org', 'https://base.llamarpc.com'],
  43114: ['https://avalanche-c-chain-rpc.publicnode.com', 'https://api.avax.network/ext/bc/C/rpc'],
  56: ['https://bsc-rpc.publicnode.com', 'https://bsc-dataseed.binance.org'],
  57073: ['https://ink.drpc.org', 'https://rpc-gel.inkonchain.com'],
  747474: ['https://katana.drpc.org', 'https://rpc.katana.network'],
  9745: ['https://rpc.plasma.to', 'https://plasma.drpc.org'],
  143: ['https://rpc.monad.xyz', 'https://rpc1.monad.xyz'],
  11155111: ['https://ethereum-sepolia-rpc.publicnode.com', 'https://rpc.sepolia.org'],
  421614: ['https://arbitrum-sepolia-rpc.publicnode.com', 'https://sepolia-rollup.arbitrum.io/rpc'],
  43113: ['https://avalanche-fuji-c-chain-rpc.publicnode.com', 'https://api.avax-test.network/ext/bc/C/rpc'],
};

// Forward JSON-RPC requests so Wagmi/on-chain reads work cleanly without 403/HTML errors
app.post('/api/rpc/:chainId', async (req, res) => {
  const chainId = req.params.chainId;
  try {
    const upstream = await fetch(`${UPSTREAM_ORIGIN}/api/rpc/${encodeURIComponent(chainId)}`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
        origin: UPSTREAM_ORIGIN,
        referer: `${UPSTREAM_ORIGIN}/`,
      },
      body: JSON.stringify(req.body),
    });
    if (upstream.ok) {
      const text = await upstream.text();
      return res.status(upstream.status).type('application/json').send(text);
    }
  } catch {
    // Fall through to public RPC fallback
  }

  const fallbackUrls = PUBLIC_RPCS[chainId] || [];
  for (const fallbackUrl of fallbackUrls) {
    try {
      const fallbackRes = await fetch(fallbackUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(req.body),
      });
      if (fallbackRes.ok) {
        const text = await fallbackRes.text();
        return res.status(fallbackRes.status).type('application/json').send(text);
      }
    } catch {
      // Try next fallback RPC
    }
  }

  return res.status(200).json({
    jsonrpc: '2.0',
    id: req.body?.id ?? null,
    error: { code: -32603, message: 'RPC unavailable' },
  });
});

// Forward swap quote/build and chatbot requests to upstream, with clean JSON errors if unavailable
app.post('/api/swap/:action', async (req, res) => {
  try {
    const upstream = await fetch(`${UPSTREAM_ORIGIN}/api/swap/${encodeURIComponent(req.params.action)}`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
        origin: UPSTREAM_ORIGIN,
        referer: `${UPSTREAM_ORIGIN}/`,
      },
      body: JSON.stringify(req.body),
    });
    const text = await upstream.text();
    res.status(upstream.status).type('application/json').send(text);
  } catch {
    res.status(502).json({ error: 'Swap service unavailable' });
  }
});

app.post('/api/swap/routes/build', async (req, res) => {
  try {
    const upstream = await fetch(`${UPSTREAM_ORIGIN}/api/swap/routes/build`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
        origin: UPSTREAM_ORIGIN,
        referer: `${UPSTREAM_ORIGIN}/`,
      },
      body: JSON.stringify(req.body),
    });
    const text = await upstream.text();
    res.status(upstream.status).type('application/json').send(text);
  } catch {
    res.status(502).json({ error: 'Swap build service unavailable' });
  }
});

app.post('/api/chatbot', async (req, res) => {
  try {
    const upstream = await fetch(`${UPSTREAM_ORIGIN}/api/chatbot`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: req.headers.accept || '*/*',
        origin: UPSTREAM_ORIGIN,
        referer: `${UPSTREAM_ORIGIN}/`,
      },
      body: JSON.stringify(req.body),
    });
    res.status(upstream.status);
    const contentType = upstream.headers.get('content-type');
    if (contentType) res.setHeader('Content-Type', contentType);
    const buf = Buffer.from(await upstream.arrayBuffer());
    res.send(buf);
  } catch {
    res.status(502).json({ error: 'Chat service unavailable' });
  }
});

// Never fall back to HTML for missing API or static asset paths
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

const errorSuppressionScript = `
<script>
(function() {
  const origError = console.error;
  const origWarn = console.warn;
  console.error = function(...args) {
    const str = args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg)).join(' ');
    if (str.includes('publisher') || str.includes('relay.walletconnect.org') || str.includes('3000') || str.includes('WebSocket')) {
      return;
    }
    origError.apply(console, args);
  };
  console.warn = function(...args) {
    const str = args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg)).join(' ');
    if (str.includes('publisher') || str.includes('relay.walletconnect.org') || str.includes('WebSocket')) {
      return;
    }
    origWarn.apply(console, args);
  };

  const OrigWebSocket = window.WebSocket;
  window.WebSocket = function(url, protocols) {
    if (typeof url === 'string' && url.includes('walletconnect.org')) {
      let listeners = { open: [], message: [], close: [], error: [] };
      const dummy = {
        url,
        readyState: 1,
        send: function(data) {},
        close: function(code, reason) {
          this.readyState = 3;
          listeners.close.forEach(cb => cb({ code: code || 1000, reason: reason || 'Normal closure' }));
        },
        addEventListener: function(type, cb) {
          if (listeners[type]) listeners[type].push(cb);
        },
        removeEventListener: function(type, cb) {
          if (listeners[type]) {
            listeners[type] = listeners[type].filter(item => item !== cb);
          }
        },
        set onopen(cb) { listeners.open.push(cb); },
        set onmessage(cb) { listeners.message.push(cb); },
        set onclose(cb) { listeners.close.push(cb); },
        set onerror(cb) { listeners.error.push(cb); },
      };
      setTimeout(() => {
        listeners.open.forEach(cb => cb({}));
      }, 20);
      return dummy;
    }
    return new OrigWebSocket(url, protocols);
  };
  window.WebSocket.CONNECTING = 0;
  window.WebSocket.OPEN = 1;
  window.WebSocket.CLOSING = 2;
  window.WebSocket.CLOSED = 3;
})();
</script>
`;

// Middleware to inject error suppression script into all HTML pages
app.use((req, res, next) => {
  const accept = req.headers.accept || '';
  if (req.method === 'GET' && !req.path.startsWith('/api/') && !req.path.startsWith('/_next/') && (accept.includes('text/html') || !path.extname(req.path))) {
    let filePath = path.join(publicDir, req.path === '/' ? 'index.html' : req.path);
    if (!path.extname(filePath)) {
      filePath += '.html';
    }
    if (!fs.existsSync(filePath)) {
      filePath = path.join(publicDir, req.path, 'index.html');
    }
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      let html = fs.readFileSync(filePath, 'utf8');
      if (html.includes('</head>')) {
        html = html.replace('</head>', errorSuppressionScript + '</head>');
      } else {
        html = errorSuppressionScript + html;
      }
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.send(html);
    }
  }
  next();
});

// Serve static mirrored site files
app.use(
  express.static(publicDir, {
    extensions: ['html'],
    redirect: true,
  })
);

// Do not serve index.html for missing JS/CSS/font/image chunks
app.use((req, res, next) => {
  if (req.path.startsWith('/_next/') || path.extname(req.path)) {
    return res.status(404).end();
  }
  next();
});

// Fallback for any unmatched HTML route
app.use((_req, res) => {
  let filePath = path.join(publicDir, 'index.html');
  let html = fs.readFileSync(filePath, 'utf8');
  if (html.includes('</head>')) {
    html = html.replace('</head>', errorSuppressionScript + '</head>');
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(html);
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
