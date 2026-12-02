import express from 'express';
import cors from 'cors';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'orders.json');

app.use(cors());
app.use(express.json());

// In-memory orders array
let orders = [];

// Load saved orders from orders.json if exists
if (fs.existsSync(DB_FILE)) {
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    orders = JSON.parse(raw);
  } catch (err) {
    orders = [];
  }
}

// Persist helper
function saveOrders() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(orders, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to save orders to disk:', err);
  }
}

// SSE Connected Clients (Counter screens)
let sseClients = [];

function broadcastOrders(event = 'orders-updated', data = null) {
  const payload = JSON.stringify({
    event,
    orders,
    timestamp: Date.now(),
    data
  });
  sseClients.forEach((client) => {
    client.res.write(`data: ${payload}\n\n`);
  });
}

// --- API ENDPOINTS ---

// Health check for free hosting platforms (Render / Koyeb / UptimeRobot)
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'hotel-jaydeep', uptime: process.uptime() });
});

// 0. Network Info (so QR codes use LAN IP for mobile phones on Wi-Fi)
app.get('/api/network-info', (req, res) => {
  const interfaces = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        ips.push(iface.address);
      }
    }
  }
  const primaryIp = ips[0] || 'localhost';
  res.json({
    success: true,
    ip: primaryIp,
    ips,
    port: PORT,
    baseUrl: `http://${primaryIp}:${PORT}`
  });
});

// 1. Get all active orders
app.get('/api/orders', (req, res) => {
  res.json({ success: true, orders });
});

// 2. Post new order from customer table
app.post('/api/orders', (req, res) => {
  const { tableNumber, customerName, typedOrder, items = [], total = 0 } = req.body;

  if (!tableNumber) {
    return res.status(400).json({ success: false, error: 'Table number is required' });
  }

  const newOrder = {
    id: `ORD-${Date.now()}-${Math.floor(Math.random() * 900 + 100)}`,
    kotNumber: Math.floor(Math.random() * 899 + 101),
    tableNumber: String(tableNumber),
    customerName: (customerName && customerName.trim()) ? customerName.trim() : 'Guest Customer',
    typedOrder: (typedOrder && typedOrder.trim()) ? typedOrder.trim() : '',
    items: Array.isArray(items) ? items : [],
    total: Number(total) || 0,
    status: 'new', // new -> accepted -> in_kitchen -> served -> paid
    createdAt: new Date().toISOString()
  };

  orders.unshift(newOrder); // Newest on top
  saveOrders();
  broadcastOrders('new-order', newOrder);

  console.log(`[ORDER RECEIVED] Table #${newOrder.tableNumber} from "${newOrder.customerName}" - Items: ${newOrder.items.length}, Note: "${newOrder.typedOrder}"`);

  res.status(201).json({ success: true, order: newOrder });
});

// 3. Update order status or bill details (from counter dashboard)
app.patch('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const { status, total, items } = req.body;

  const order = orders.find((o) => o.id === id);
  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }

  if (status) order.status = status;
  if (total !== undefined) order.total = Number(total) || 0;
  if (Array.isArray(items)) order.items = items;
  saveOrders();
  broadcastOrders('order-status-changed', order);

  res.json({ success: true, order });
});

// 4. Delete / Settle order
app.delete('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const idx = orders.findIndex((o) => o.id === id);
  if (idx === -1) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }

  const removed = orders.splice(idx, 1)[0];
  saveOrders();
  broadcastOrders('order-settled', removed);

  res.json({ success: true, message: 'Order settled and cleared' });
});

// 5. Server-Sent Events (SSE) Stream for real-time live Counter updates
app.get('/api/orders/stream', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive'
  });

  const clientId = Date.now();
  const newClient = { id: clientId, res };
  sseClients.push(newClient);

  // Send initial data immediately
  res.write(`data: ${JSON.stringify({ event: 'init', orders, timestamp: Date.now() })}\n\n`);

  const heartbeat = setInterval(() => {
    res.write(': ping\n\n');
  }, 25000);

  req.on('close', () => {
    clearInterval(heartbeat);
    sseClients = sseClients.filter((c) => c.id !== clientId);
  });
});

// Serve frontend static build
const distDir = path.join(__dirname, 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Hotel Jaydeep Server running on http://0.0.0.0:${PORT}`);
});
