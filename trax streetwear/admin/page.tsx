'use client';

import { useState } from 'react';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Sample static data showing what your incoming orders will look like
  const mockOrders = [
    {
      id: 'TX-9081',
      date: '02/06/2026',
      item: 'TRAX "Midnight Navy" Polo',
      size: 'L',
      qty: 1,
      total: 39.99,
      status: 'Awaiting Fulfillment'
    },
    {
      id: 'TX-9080',
      date: '01/06/2026',
      item: 'TRAX "Midnight Navy" Polo',
      size: 'M',
      qty: 2,
      total: 79.98,
      status: 'Dispatched'
    }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple frontend gatekeeper password — change 'trax2026' to whatever you want
    if (password === 'trax2026') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('ACCESS DENIED // INVALID MANIFEST CREDENTIALS');
    }
  };

  // 1. GATEKEEPER LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-40 p-8 border border-zinc-900 bg-zinc-950 text-white font-mono">
        <div className="text-center mb-8">
          <div className="text-xs text-blue-500 font-bold tracking-[0.3em] uppercase mb-2">// CORE SYSTEM</div>
          <h1 className="text-xl font-black uppercase tracking-widest text-white">TRAX TERMINAL</h1>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2">Enter Access Token</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border border-zinc-900 p-4 text-white text-sm focus:outline-none focus:border-zinc-700 tracking-widest"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-red-500 text-[10px] tracking-wider text-center font-bold">{error}</p>}

          <button type="submit" className="w-full bg-white text-black font-black text-xs uppercase tracking-widest py-4 hover:bg-blue-600 hover:text-white transition duration-300">
            Authorize Session
          </button>
        </form>
      </div>
    );
  }

  // 2. TRUE ADMIN DASHBOARD SCREEN
  return (
    <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-16 bg-black text-white min-h-screen mt-12 font-mono">
      
      {/* Admin Header */}
      <div className="border-b border-zinc-950 pb-6 mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-400">// OPERATIONAL VERIFIED</span>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white mt-1">Order Manifests</h1>
        </div>
        <button 
          onClick={() => setIsAuthenticated(false)}
          className="text-xs uppercase tracking-widest border border-zinc-900 px-4 py-2 hover:bg-zinc-950 text-zinc-400 hover:text-white transition"
        >
          Terminate Session
        </button>
      </div>

      {/* Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        <div className="border border-zinc-950 p-6 bg-zinc-950">
          <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-2">Gross Revenue</div>
          <div className="text-2xl font-bold text-white">£119.97</div>
        </div>
        <div className="border border-zinc-950 p-6 bg-zinc-950">
          <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-2">Allocated Pieces</div>
          <div className="text-2xl font-bold text-white">3 Units</div>
        </div>
        <div className="border border-zinc-950 p-6 bg-zinc-950">
          <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-2">Active Drops</div>
          <div className="text-2xl font-bold text-blue-500">DROP_001</div>
        </div>
      </div>

      {/* Orders Ledger Table */}
      <div className="border border-zinc-950 bg-zinc-950 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-zinc-900 text-[10px] uppercase tracking-widest text-zinc-500 font-bold bg-zinc-950">
              <th className="p-4">ID</th>
              <th className="p-4">Timestamp</th>
              <th className="p-4">Item Details</th>
              <th className="p-4 text-center">Size</th>
              <th className="p-4 text-center">Qty</th>
              <th className="p-4 text-right">Value</th>
              <th className="p-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="text-xs divide-y divide-zinc-900/40 text-zinc-300">
            {mockOrders.map((order) => (
              <tr key={order.id} className="hover:bg-zinc-900/20 transition-colors">
                <td className="p-4 font-bold text-white">{order.id}</td>
                <td className="p-4 text-zinc-500">{order.date}</td>
                <td className="p-4 uppercase text-white font-bold">{order.item}</td>
                <td className="p-4 text-center">{order.size}</td>
                <td className="p-4 text-center">{order.qty}</td>
                <td className="p-4 text-right font-bold text-white">£{order.total.toFixed(2)}</td>
                <td className="p-4 text-right">
                  <span className={`inline-block px-2 py-1 text-[9px] uppercase font-bold tracking-wider ${
                    order.status === 'Dispatched' ? 'bg-zinc-900 text-zinc-400' : 'bg-blue-950 text-blue-400'
                  }`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}