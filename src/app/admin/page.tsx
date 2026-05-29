"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  TrendingUp,
  Search,
  Bell,
  CheckCircle,
  Package,
} from "lucide-react";

export default function AdminDashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="dark bg-[#080808] text-[#e1e1e1] min-h-screen font-sans flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-72 bg-[#0c0c0e]/80 backdrop-blur-md border-b md:border-b-0 md:border-r border-[#ffffff]/10 px-8 py-10 flex flex-col justify-between z-30">
        <div className="space-y-10">
          <div className="flex items-center gap-3">
            <Image
              src="/logo/Logo.jpeg"
              alt="CarpetByYRC Logo"
              width={36}
              height={36}
              style={{ height: "auto" }}
              className="object-contain rounded-sm"
            />
            <div>
              <h1 className="font-serif text-2xl tracking-tighter text-white uppercase">
                CarpetByYRC
              </h1>
              <p className="font-sans text-[10px] tracking-[0.3em] text-[#a0a0a0] uppercase mt-1">
                Atelier Management
              </p>
            </div>
          </div>
          <nav className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-none space-y-0 md:space-y-2">
            <Link
              href="#"
              className="flex items-center gap-4 px-4 py-3 bg-[#ffffff]/5 text-white border-b-2 md:border-b-0 md:border-l-2 border-white font-sans text-xs tracking-wider uppercase font-semibold shrink-0"
            >
              <span className="font-sans text-label-caps uppercase tracking-widest">Dashboard</span>
            </Link>
            {["Orders", "Products", "Inventory", "Customers", "Shipping"].map((tab) => (
              <Link
                key={tab}
                href="#"
                className="flex items-center gap-4 px-4 py-3 text-[#a0a0a0] hover:text-white hover:bg-[#ffffff]/3 transition-all font-sans text-xs tracking-wider uppercase font-semibold shrink-0"
              >
                <span className="font-sans text-label-caps uppercase tracking-widest">{tab}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="pt-8 border-t border-[#ffffff]/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#1c1c1c] border border-[#ffffff]/10 flex items-center justify-center">
              <span className="text-white text-xs font-bold">EV</span>
            </div>
            <div>
              <p className="text-[12px] font-semibold text-white">Erik Vinter</p>
              <p className="text-[10px] text-[#a0a0a0] uppercase tracking-wider">Chief Curator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Top Header Bar */}
        <header className="h-20 bg-[#0c0c0e]/40 backdrop-blur-md flex items-center justify-between px-6 md:px-10 sticky top-0 z-20 border-b border-[#ffffff]/10">
          <div className="flex items-center flex-1 max-w-xl relative">
            <Search className="w-4 h-4 text-[#a0a0a0] absolute left-4 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#181818]/50 border-none rounded-lg py-2.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-white/20 placeholder:text-[#a0a0a0]/40"
              placeholder="Search orders, products, or logistics..."
            />
          </div>
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-[#a0a0a0] hover:text-white transition-colors">
              <Bell className="w-5 h-5" strokeWidth={1.5} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#ba1a1a] rounded-full"></span>
            </button>
            <div className="h-8 w-[1px] bg-[#ffffff]/10"></div>
            <div className="flex gap-3">
              <button className="font-sans text-[10px] font-bold uppercase tracking-widest border border-[#ffffff]/20 py-2 px-4 hover:bg-[#ffffff]/5 transition-all text-white">
                Export
              </button>
              <button className="font-sans text-[10px] font-bold uppercase tracking-widest bg-white text-black py-2 px-4 hover:opacity-90 transition-all">
                Report
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content Grid */}
        <div className="p-6 md:p-10 space-y-10 max-w-7xl w-full mx-auto">
          {/* Hero Metrics cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#181818]/60 backdrop-blur-md p-6 rounded-lg border border-[#ffffff]/5 shadow-lg relative overflow-hidden group">
              <p className="font-sans text-[10px] text-[#a0a0a0] uppercase tracking-widest mb-2">Net Revenue</p>
              <h3 className="font-serif text-3xl font-semibold text-white">€248,192.00</h3>
              <div className="mt-4 flex items-center gap-1 text-xs text-green-500 font-semibold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+12.4% vs last month</span>
              </div>
            </div>

            <div className="bg-[#181818]/60 backdrop-blur-md p-6 rounded-lg border border-[#ffffff]/5 shadow-lg relative overflow-hidden group">
              <p className="font-sans text-[10px] text-[#a0a0a0] uppercase tracking-widest mb-2">Global Orders</p>
              <h3 className="font-serif text-3xl font-semibold text-white">1,842</h3>
              <div className="mt-4 flex items-center gap-1 text-xs text-green-500 font-semibold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+8.1% vs last month</span>
              </div>
            </div>

            <div className="bg-[#181818]/60 backdrop-blur-md p-6 rounded-lg border border-[#ffffff]/5 shadow-lg relative overflow-hidden group">
              <p className="font-sans text-[10px] text-[#a0a0a0] uppercase tracking-widest mb-2">Avg. Order Value</p>
              <h3 className="font-serif text-3xl font-semibold text-white">€1,240.50</h3>
              <div className="mt-4 flex items-center gap-1 text-xs text-[#a0a0a0] font-semibold">
                <span>Stable performance</span>
              </div>
            </div>

            <div className="bg-[#181818]/60 backdrop-blur-md p-6 rounded-lg border border-[#ffffff]/5 shadow-lg relative overflow-hidden group">
              <p className="font-sans text-[10px] text-[#a0a0a0] uppercase tracking-widest mb-2">Active Shipments</p>
              <h3 className="font-serif text-3xl font-semibold text-white">84</h3>
              <div className="mt-4 flex items-center gap-1 text-xs text-yellow-500 font-semibold">
                <span>12 Pending pickup</span>
              </div>
            </div>
          </div>

          {/* Revenue Chart Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Chart Bento Box */}
            <div className="lg:col-span-2 bg-[#181818]/60 backdrop-blur-md p-8 rounded-lg border border-[#ffffff]/5 shadow-lg flex flex-col">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
                <div>
                  <h2 className="font-serif text-xl md:text-2xl text-white font-medium">Global Revenue Growth</h2>
                  <p className="text-xs text-[#a0a0a0]">Annual trajectory across European, NA, and APAC markets.</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="w-3 h-[2px] bg-white"></span>
                    <span className="text-[#a0a0a0]">Current Year</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="w-3 h-[2px] bg-white/20"></span>
                    <span className="text-[#a0a0a0]">Previous</span>
                  </div>
                </div>
              </div>
              <div className="flex-1 min-h-[260px] relative">
                {/* SVG Revenue Growth Simulation */}
                <svg className="w-full h-56 overflow-visible" preserveAspectRatio="none" viewBox="0 0 1000 200">
                  <path
                    d="M0,180 Q100,160 200,170 T400,120 T600,90 T800,50 T1000,20"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.8)"
                    strokeWidth="2"
                  />
                  <path
                    d="M0,190 Q100,175 200,180 T400,140 T600,130 T800,90 T1000,70"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.15)"
                    strokeWidth="1.5"
                  />
                  <defs>
                    <linearGradient id="chartGrad" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="rgba(255, 255, 255, 0.08)" />
                      <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,180 Q100,160 200,170 T400,120 T600,90 T800,50 T1000,20 V200 H0 Z"
                    fill="url(#chartGrad)"
                  />
                </svg>
                <div className="flex justify-between mt-4 text-[9px] text-[#a0a0a0] uppercase tracking-widest border-t border-[#ffffff]/10 pt-4">
                  <span>Jan</span>
                  <span>Mar</span>
                  <span>May</span>
                  <span>Jul</span>
                  <span>Sep</span>
                  <span>Nov</span>
                </div>
              </div>
            </div>

            {/* Market Distribution Progress */}
            <div className="bg-[#181818]/60 backdrop-blur-md p-8 rounded-lg border border-[#ffffff]/5 shadow-lg flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-xl text-white font-medium mb-6">Market Share</h2>
                <div className="space-y-6">
                  {[
                    { name: "Scandinavia", percentage: 42 },
                    { name: "North America", percentage: 28 },
                    { name: "United Kingdom", percentage: 15 },
                    { name: "Rest of World", percentage: 15 },
                  ].map((m) => (
                    <div key={m.name} className="space-y-2">
                      <div className="flex justify-between text-xs uppercase tracking-widest font-sans text-[#a0a0a0]">
                        <span>{m.name}</span>
                        <span className="text-white font-bold">{m.percentage}%</span>
                      </div>
                      <div className="h-1 w-full bg-[#2a2a2a] rounded-full overflow-hidden">
                        <div className="h-full bg-white rounded-full" style={{ width: `${m.percentage}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 p-4 bg-[#0a0a0a]/50 border border-[#ffffff]/10 rounded-sm">
                <p className="text-xs text-[#a0a0a0] italic leading-relaxed">
                  &quot;Market expansion in Tokyo and Seoul is projected to increase APAC revenue by 18% in Q4.&quot;
                </p>
              </div>
            </div>
          </div>

          {/* Orders and Logistics Lists */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Recent Orders Panel */}
            <div className="bg-[#181818]/60 backdrop-blur-md rounded-lg border border-[#ffffff]/5 shadow-lg overflow-hidden flex flex-col">
              <div className="p-8 border-b border-[#ffffff]/10 flex justify-between items-center">
                <h2 className="font-serif text-xl text-white font-medium">Recent Global Orders</h2>
                <button className="text-xs text-white hover:underline uppercase tracking-widest font-bold font-sans">
                  View All
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#0a0a0a] text-[10px] uppercase tracking-widest text-[#a0a0a0] border-b border-[#ffffff]/10">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Order ID</th>
                      <th className="px-6 py-4 font-semibold">Region</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold">Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ffffff]/5">
                    {[
                      { id: "#NL-84920", place: "Stockholm, SE", status: "Fulfilled", statusBg: "bg-green-500/10 text-green-500", val: "€3,420" },
                      { id: "#NL-84921", place: "New York, US", status: "Processing", statusBg: "bg-yellow-500/10 text-yellow-500", val: "€1,890" },
                      { id: "#NL-84922", place: "Tokyo, JP", status: "On Hold", statusBg: "bg-red-500/10 text-red-500", val: "€4,100" },
                      { id: "#NL-84923", place: "Berlin, DE", status: "Fulfilled", statusBg: "bg-green-500/10 text-green-500", val: "€2,250" },
                    ].map((order) => (
                      <tr key={order.id} className="hover:bg-white/3 transition-colors">
                        <td className="px-6 py-4 text-xs font-semibold text-white">{order.id}</td>
                        <td className="px-6 py-4 text-xs text-[#a0a0a0]">{order.place}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 text-[9px] uppercase font-bold tracking-wider rounded ${order.statusBg}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-xs font-semibold text-white">{order.val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Logistics & Inventory Panel */}
            <div className="space-y-8 flex flex-col justify-between">
              {/* Logistics Integrations */}
              <div className="bg-[#181818]/60 backdrop-blur-md p-8 rounded-lg border border-[#ffffff]/5 shadow-lg">
                <h2 className="font-serif text-lg text-white font-medium mb-6">Logistics Integration</h2>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "DHL EXPRESS", active: true },
                    { name: "FEDEX GLOBAL", active: true },
                    { name: "UPS PREMIER", active: true },
                    { name: "DELHIVERY", active: false },
                  ].map((log) => (
                    <div
                      key={log.name}
                      className="p-4 border border-[#ffffff]/10 rounded flex items-center justify-between hover:bg-white/3 transition-all cursor-pointer group"
                    >
                      <span className="text-[10px] font-bold tracking-widest text-[#a0a0a0] group-hover:text-white transition-colors">
                        {log.name}
                      </span>
                      {log.active ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Inventory Alert Block */}
              <div className="bg-[#181818]/60 backdrop-blur-md p-8 rounded-lg border border-[#ffffff]/5 shadow-lg flex-1 mt-6 lg:mt-0 flex flex-col justify-between">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-serif text-lg text-white font-medium">Atelier Inventory</h2>
                  <span className="text-[9px] text-[#a0a0a0] uppercase tracking-widest font-semibold">Stock Alerts</span>
                </div>
                <div className="space-y-4">
                  {[
                    { name: "Vinter Collection (Silk/Wool)", stock: "412 Units", percentage: 85, alert: false },
                    { name: "Nordic Jute (Natural)", stock: "Low Stock (14)", percentage: 12, alert: true },
                    { name: "Silk Weave (Limited Edition)", stock: "188 Units", percentage: 62, alert: false },
                  ].map((inv) => (
                    <div key={inv.name} className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[#2a2a2a] rounded-sm overflow-hidden flex-shrink-0 flex items-center justify-center border border-[#ffffff]/5">
                        <Package className="w-5 h-5 text-[#a0a0a0]" strokeWidth={1} />
                      </div>
                      <div className="flex-grow">
                        <p className="text-xs font-semibold text-white">{inv.name}</p>
                        <div className="flex items-center justify-between mt-1 gap-4">
                          <div className="h-0.5 flex-grow bg-[#2a2a2a] rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${inv.alert ? "bg-red-500" : "bg-white"}`}
                              style={{ width: `${inv.percentage}%` }}
                            />
                          </div>
                          <span className={`text-[10px] shrink-0 font-semibold uppercase ${inv.alert ? "text-red-500 font-bold" : "text-[#a0a0a0]"}`}>
                            {inv.stock}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Footer */}
        <footer className="mt-auto border-t border-[#ffffff]/10 px-8 py-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-[#a0a0a0] uppercase tracking-[0.2em] bg-[#0a0a0a]/50">
          <div>© 2024 CarpetByYRC. Crafted for Permanence.</div>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Sustainability</Link>
            <Link href="#" className="hover:text-white transition-colors">Concierge API</Link>
            <Link href="/collections" className="hover:text-white transition-colors">Return Store</Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
