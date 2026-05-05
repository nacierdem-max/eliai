'use client';
import React, { useState } from 'react';
import { Search, Bell, ChevronDown, Zap, RefreshCw } from 'lucide-react';

export default function Topbar() {
  const [searchVal, setSearchVal] = useState('');

  return (
    <header className="h-14 bg-card border-b border-border flex items-center gap-4 px-6 shrink-0">
      {/* Search */}
      <div className="flex-1 max-w-md relative">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Proje, görev, kişi ara... (⌘K)"
          value={searchVal}
          onChange={(e) => setSearchVal(e?.target?.value)}
          className="w-full bg-muted border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all duration-150"
        />
      </div>
      <div className="flex items-center gap-2 ml-auto">
        {/* Last updated */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-lg">
          <RefreshCw size={12} className="text-green-400" />
          <span>Son güncelleme: 05.05.2026 14:21</span>
        </div>

        {/* Live indicator */}
        <div className="flex items-center gap-1.5 text-xs font-medium text-green-400 bg-green-400/10 px-3 py-1.5 rounded-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Canlı
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-150">
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
        </button>

        {/* AI quick */}
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-all duration-150">
          <Zap size={14} />
          AI Asistan
        </button>

        {/* User */}
        <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-muted transition-all duration-150">
          <div className="w-7 h-7 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">
            DK
          </div>
          <span className="text-sm font-medium text-foreground hidden md:block">Derya Koç</span>
          <ChevronDown size={14} className="text-muted-foreground hidden md:block" />
        </button>
      </div>
    </header>
  );
}