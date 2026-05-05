'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { LayoutDashboard, Users, FolderKanban, ClipboardList, AlertTriangle, FileText, BarChart3, Settings, ChevronLeft, ChevronRight, Archive,  } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  href: string;
  badge?: number;
  badgeColor?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'nav-dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { id: 'nav-team', label: 'Ekip & Personel', icon: Users, href: '/team', badge: 3, badgeColor: 'bg-primary/20 text-primary' },
  { id: 'nav-projects', label: 'Projeler', icon: FolderKanban, href: '/projects', badge: 22 },
  { id: 'nav-tasks', label: 'Görev / Kanban', icon: ClipboardList, href: '/task-kanban-panel', badge: 39, badgeColor: 'bg-red-500/20 text-red-400' },
  { id: 'nav-risks', label: 'Riskler', icon: AlertTriangle, href: '/risks', badge: 18, badgeColor: 'bg-orange-500/20 text-orange-400' },
  { id: 'nav-files', label: 'Dosya & Mesaj', icon: FileText, href: '/files' },
  { id: 'nav-analytics', label: 'Analytics / AI', icon: BarChart3, href: '/analytics' },
  { id: 'nav-logs', label: 'Log & Raporlar', icon: Archive, href: '/logs' },
];

interface SidebarProps {
  currentPath?: string;
}

export default function Sidebar({ currentPath = '/dashboard' }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className="flex flex-col bg-card border-r border-border transition-all duration-300 ease-in-out shrink-0 z-20"
      style={{ width: collapsed ? '64px' : '240px' }}
    >
      {/* Logo */}
      <div className={`flex items-center border-b border-border h-14 px-3 ${collapsed ? 'justify-center' : 'justify-between'}`}>
        <div className="flex items-center gap-2 min-w-0">
          <AppLogo size={32} />
          {!collapsed && (
            <div className="min-w-0">
              <span className="font-bold text-sm text-foreground tracking-tight block">EliarArGe</span>
              <span className="text-xs text-muted-foreground block leading-none">Ar-Ge Yönetimi</span>
            </div>
          )}
        </div>
        {!collapsed && (
          <button
            onClick={() => setCollapsed(true)}
            className="p-1 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-150 shrink-0"
            title="Daralt"
          >
            <ChevronLeft size={16} />
          </button>
        )}
      </div>

      {/* Expand button when collapsed */}
      {collapsed && (
        <button
          onClick={() => setCollapsed(false)}
          className="flex justify-center py-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-150"
          title="Genişlet"
        >
          <ChevronRight size={16} />
        </button>
      )}

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {!collapsed && (
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest px-2 pb-2 pt-1">
            Modüller
          </p>
        )}
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.href === currentPath || (item.id === 'nav-dashboard' && currentPath === '/dashboard');

          return (
            <Link
              key={item.id}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 px-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group relative
                ${active
                  ? 'bg-primary/10 text-primary' :'text-muted-foreground hover:bg-muted hover:text-foreground'
                }
                ${collapsed ? 'justify-center' : ''}
              `}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && (
                <>
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge !== undefined && (
                    <span className={`badge text-xs font-semibold px-1.5 py-0.5 rounded ${item.badgeColor || 'bg-muted text-muted-foreground'}`}>
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              {collapsed && item.badge !== undefined && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="border-t border-border p-2 space-y-0.5">
        <Link
          href="/dashboard"
          className={`flex items-center gap-3 px-2 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all duration-150 ${collapsed ? 'justify-center' : ''}`}
          title={collapsed ? 'Ayarlar' : undefined}
        >
          <Settings size={18} className="shrink-0" />
          {!collapsed && <span>Ayarlar</span>}
        </Link>

        {/* User info */}
        <div className={`flex items-center gap-2 px-2 py-2 rounded-lg bg-muted/50 mt-1 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-7 h-7 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center shrink-0">
            DK
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-xs font-semibold text-foreground truncate">Derya Koç</p>
              <p className="text-xs text-muted-foreground truncate">Ar-Ge Direktörü</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}