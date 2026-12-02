import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { HOTEL_INFO } from './data/hotelInfo';
import { sound } from './utils/soundEffects';

// Components
import BeerPourAnimation from './components/BeerPourAnimation';
import Navbar from './components/Navbar';
import TableBanner from './components/TableBanner';
import HeroBanner from './components/HeroBanner';
import StandaloneOrderPage from './components/StandaloneOrderPage';
import MenuCatalog from './components/MenuCatalog';
import CartDrawer from './components/CartDrawer';
import OrderSuccessModal from './components/OrderSuccessModal';
import TableSelectorModal from './components/TableSelectorModal';
import CounterLoginView from './components/CounterLoginView';
import QRGeneratorModal from './components/QRGeneratorModal';
import BillReceiptModal from './components/BillReceiptModal';
import Footer from './components/Footer';

export default function App() {
  // Check URL query parameters & pathname
  const [tableNumber, setTableNumber] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlTable = params.get('table') || params.get('t');
      if (urlTable) return urlTable;
      const saved = localStorage.getItem('hj_current_table');
      if (saved) return saved;
    }
    return '1';
  });

  // Current view mode: 'website', 'order', or 'counter'
  const [viewMode, setViewMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname;
      const params = new URLSearchParams(window.location.search);
      if (pathname.startsWith('/counter') || params.get('view') === 'counter') {
        return 'counter';
      }
      // Redirect any QR scan (?table=X or /order?table=X) straight to Order Page unless ?view=website
      if (
        pathname.startsWith('/order') ||
        params.get('page') === 'order' ||
        ((params.get('table') || params.get('t')) && params.get('view') !== 'website')
      ) {
        return 'order';
      }
    }
    return 'website';
  });

  // Live Orders List (Synced from backend /api/orders and SSE stream)
  const [liveOrders, setLiveOrders] = useState([]);

  // State: Showing Intro Beer Pour Animation first (only on website view)
  const [showPourIntro, setShowPourIntro] = useState(() => {
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname;
      const params = new URLSearchParams(window.location.search);
      if (pathname.startsWith('/order') || pathname.startsWith('/counter')) return false;
      if (params.get('skipAnim') === 'true' || params.get('page') === 'order' || params.get('view') === 'counter') return false;
      if ((params.get('table') || params.get('t')) && params.get('view') !== 'website') return false;
    }
    return true;
  });

  // Cart state
  const [cart, setCart] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(`hj_cart_t${tableNumber}`);
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { return []; }
      }
    }
    return [];
  });
  const [orderNotes, setOrderNotes] = useState('');

  // Modals state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [isQROpen, setIsQROpen] = useState(false);
  const [activeReceiptOrder, setActiveReceiptOrder] = useState(null);
  const [latestPlacedOrder, setLatestPlacedOrder] = useState(null);

  // 1. Initial Load of Orders from Server
  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.orders) {
          setLiveOrders(data.orders);
        }
      }
    } catch (err) {
      console.warn('Backend API not responding, running in local mode:', err);
    }
  };

  useEffect(() => {
    fetchOrders();

    // 2. Real-time Live Server-Sent Events (SSE) Listener
    let eventSource;
    try {
      eventSource = new EventSource('/api/orders/stream');
      eventSource.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          if (payload.orders) {
            setLiveOrders(payload.orders);
            // Play sound alert when new order arrives
            if (payload.event === 'new-order') {
              sound.playChing();
            }
          }
        } catch (e) {
          console.error('Error parsing SSE event:', e);
        }
      };
    } catch (err) {
      console.warn('SSE not supported or server offline:', err);
    }

    // 3. Fallback polling every 4 seconds so counter stays synced even across network hiccups
    const pollInterval = setInterval(fetchOrders, 4000);

    // 4. Handle browser back/forward navigation
    const handlePopState = () => {
      const pathname = window.location.pathname;
      const params = new URLSearchParams(window.location.search);
      if (pathname.startsWith('/counter') || params.get('view') === 'counter') {
        setViewMode('counter');
      } else if (pathname.startsWith('/order') || params.get('page') === 'order') {
        setViewMode('order');
      } else {
        setViewMode('website');
      }
    };
    window.addEventListener('popstate', handlePopState);

    return () => {
      if (eventSource) eventSource.close();
      clearInterval(pollInterval);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(`hj_cart_t${tableNumber}`, JSON.stringify(cart));
      localStorage.setItem('hj_current_table', tableNumber);
    }
  }, [cart, tableNumber]);

  // Handle URL change helper
  const navigateTo = (mode, customTable = null) => {
    const t = customTable || tableNumber;
    setViewMode(mode);
    if (typeof window !== 'undefined') {
      if (mode === 'order') {
        window.history.pushState({}, '', `/order?table=${t}`);
      } else if (mode === 'counter') {
        window.history.pushState({}, '', `/counter`);
      } else {
        setShowPourIntro(false);
        window.history.pushState({}, '', `/?table=${t}&view=website`);
      }
    }
  };

  // Add Item to Cart
  const handleAddToCart = (item) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === item.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx].quantity += 1;
        return copy;
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    sound.playChing();
  };

  // Adjust item quantity in cart
  const handleUpdateQuantity = (itemId, delta) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.id === itemId) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  // Clear Cart
  const handleClearCart = () => {
    setCart([]);
  };

  // Cart Order Submission
  const handleCartPlaceOrder = async () => {
    if (cart.length === 0) return;

    const subtotal = cart.reduce((s, it) => s + it.price * it.quantity, 0);
    const gst = Math.round(subtotal * 0.05);
    const grandTotal = subtotal + gst;

    const orderPayload = {
      tableNumber: String(tableNumber),
      customerName: localStorage.getItem('hj_customer_name') || 'Table Guest',
      typedOrder: orderNotes || 'Cart Order',
      items: [...cart],
      total: grandTotal
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      let placedOrder;
      if (res.ok) {
        const data = await res.json();
        placedOrder = data.order;
      } else {
        placedOrder = {
          id: `ORD-${Date.now()}`,
          kotNumber: Math.floor(Math.random() * 899 + 101),
          ...orderPayload,
          status: 'new',
          createdAt: new Date().toISOString()
        };
        setLiveOrders((prev) => [placedOrder, ...prev]);
      }

      sound.playCheers();
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#F59E0B', '#FDE047', '#10B981', '#FFFFFF']
      });

      setLatestPlacedOrder(placedOrder);
      setCart([]);
      setOrderNotes('');
      setIsCartOpen(false);
    } catch (err) {
      console.error('Failed to submit cart order:', err);
      alert('Order could not be sent to server. Please try again!');
    }
  };

  // Table selection handler
  const handleSelectTable = (tNum) => {
    setTableNumber(String(tNum));
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('table', tNum);
      window.history.replaceState({}, '', url.toString());
    }
  };

  // Counter Actions
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      setLiveOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      console.error('Failed to update order status:', err);
    }
  };

  const handleUpdateOrderAmount = async (orderId, newTotal) => {
    const numericTotal = Number(newTotal) || 0;
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ total: numericTotal })
      });
      setLiveOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, total: numericTotal } : o))
      );
      sound.playChing();
    } catch (err) {
      console.error('Failed to update order amount:', err);
    }
  };

  const handleSettleOrder = async (orderId, tNum) => {
    if (window.confirm(`Mark order for Table #${tNum} as Paid and clear from counter?`)) {
      try {
        await fetch(`/api/orders/${orderId}`, { method: 'DELETE' });
        setLiveOrders((prev) => prev.filter((o) => o.id !== orderId));
        sound.playChing();
      } catch (err) {
        console.error('Failed to settle order:', err);
      }
    }
  };

  const cartTotalItems = cart.reduce((sum, it) => sum + it.quantity, 0);
  const newOrdersCount = liveOrders.filter((o) => o.status === 'new').length;

  // 1. SEPARATE ORDER PAGE (When customer scans QR or clicks Order)
  if (viewMode === 'order') {
    return (
      <StandaloneOrderPage
        tableNumber={tableNumber}
        onGoToWebsite={() => navigateTo('website')}
        onOrderSubmitted={(newOrd) => {
          setLiveOrders((prev) => [newOrd, ...prev]);
        }}
      />
    );
  }

  // 2. COUNTER LOGIN VIEW
  if (viewMode === 'counter') {
    return (
      <>
        <CounterLoginView
          orders={liveOrders}
          onUpdateStatus={handleUpdateOrderStatus}
          onUpdateAmount={handleUpdateOrderAmount}
          onSettleOrder={handleSettleOrder}
          onOpenReceipt={(order) => setActiveReceiptOrder(order)}
          onExitCounter={() => navigateTo('website')}
        />
        <BillReceiptModal
          isOpen={!!activeReceiptOrder}
          bill={activeReceiptOrder}
          onClose={() => setActiveReceiptOrder(null)}
        />
      </>
    );
  }

  // 3. MAIN HOTEL JAYDEEP WEBSITE VIEW (Clean, No Order Form Embedded!)
  return (
    <div className="min-h-screen bg-[#0b0c10] text-slate-100 flex flex-col justify-between">
      {/* Intro Beer Pour Animation */}
      {showPourIntro ? (
        <BeerPourAnimation
          onComplete={() => setShowPourIntro(false)}
          tableNumber={tableNumber}
        />
      ) : (
        <>
          {/* Main Website Header */}
          <Navbar
            tableNumber={tableNumber}
            cartCount={cartTotalItems}
            newOrdersCount={newOrdersCount}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenTableModal={() => setIsTableModalOpen(true)}
            onOpenCounterLogin={() => navigateTo('counter')}
            onOpenQRGenerator={() => setIsQROpen(true)}
            onReplayAnimation={() => setShowPourIntro(true)}
          />

          <main className="flex-1 pb-16">
            {/* Table Banner with Direct Action to Open Order Page */}
            <TableBanner
              tableNumber={tableNumber}
              onOpenOrderPage={() => navigateTo('order')}
              onOpenTableModal={() => setIsTableModalOpen(true)}
            />

            {/* Hero Tavern & Restaurant Highlight */}
            <HeroBanner
              tableNumber={tableNumber}
              onOpenTableModal={() => setIsTableModalOpen(true)}
              onReplayAnimation={() => setShowPourIntro(true)}
            />

            {/* Food & Beverage Photo Menu Catalog */}
            <MenuCatalog
              cart={cart}
              onAddToCart={handleAddToCart}
              onUpdateQuantity={handleUpdateQuantity}
            />
          </main>

          {/* Footer with Hotel Info & Deep Shelar details */}
          <Footer
            onOpenAdmin={() => navigateTo('counter')}
            onOpenQRGenerator={() => setIsQROpen(true)}
            onReplayAnimation={() => setShowPourIntro(true)}
          />

          {/* Cart Sidebar */}
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cart={cart}
            tableNumber={tableNumber}
            onUpdateQuantity={handleUpdateQuantity}
            onClearCart={handleClearCart}
            onPlaceOrder={handleCartPlaceOrder}
            orderNotes={orderNotes}
            setOrderNotes={setOrderNotes}
          />

          {/* Order Placed Success Confirmation */}
          <OrderSuccessModal
            order={latestPlacedOrder}
            onClose={() => setLatestPlacedOrder(null)}
            onViewBill={() => {
              const currentTableData = liveOrders.find((o) => String(o.tableNumber) === String(tableNumber)) || latestPlacedOrder;
              setActiveReceiptOrder(currentTableData);
            }}
          />

          {/* Table Selector Modal */}
          <TableSelectorModal
            isOpen={isTableModalOpen}
            onClose={() => setIsTableModalOpen(false)}
            currentTable={tableNumber}
            onSelectTable={handleSelectTable}
          />

          {/* Table QR Standee Print Center */}
          <QRGeneratorModal
            isOpen={isQROpen}
            onClose={() => setIsQROpen(false)}
            defaultTable={parseInt(tableNumber, 10) || 1}
          />

          {/* Printable 80mm Receipt / Customer Bill Modal */}
          <BillReceiptModal
            isOpen={!!activeReceiptOrder}
            bill={activeReceiptOrder}
            onClose={() => setActiveReceiptOrder(null)}
          />
        </>
      )}
    </div>
  );
}
