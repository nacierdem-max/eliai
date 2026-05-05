'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { ACTIVITY_LOGS, PERSONS, PROJECTS } from '@/data/mockData';
import { Archive, Search, Filter, Download } from 'lucide-react';
import Link from 'next/link';

const ACTION_COLORS: Record<string, string> = {
  'Görev Güncellendi': '#3b7dd8',
  'Dosya Eklendi': '#06b6d4',
  'Risk Açıldı': '#f97316',
  'Görev Tamamlandı': '#22c55e',
  'Mesaj Gönderildi': '#8b5cf6',
  'Görev Eklendi': '#a78bfa',
  'Risk Güncellendi': '#eab308',
  'Görev Gecikti': '#ef4444',
};

// Extended logs for demo
const EXTENDED_LOGS = [
  ...ACTIVITY_LOGS,
  { id: 'log-011', date: '03.05.2026 16:20', action: 'Görev Güncellendi', userId: 'p-019', projectId: 'prj-004', detail: 'Mobil App Hata Ayıklama — Gecikmiş statüsüne düştü', result: 'Gecikmiş' },
  { id: 'log-012', date: '03.05.2026 14:45', action: 'Dosya Eklendi', userId: 'p-002', projectId: 'prj-008', detail: 'pcb_layout_rev4.dwg yüklendi — PCB Rev4 Layout görevine', result: 'Başarılı' },
  { id: 'log-013', date: '03.05.2026 11:00', action: 'Risk Güncellendi', userId: 'p-029', projectId: 'prj-003', detail: 'SCADA Güvenlik Açığı — Riskli durumuna alındı', result: 'Güncellendi' },
  { id: 'log-014', date: '02.05.2026 17:15', action: 'Görev Eklendi', userId: 'p-055', projectId: 'prj-007', detail: 'IoT Protokol Entegrasyonu — Plan görevine eklendi', result: 'Başarılı' },
  { id: 'log-015', date: '02.05.2026 15:30', action: 'Görev Tamamlandı', userId: 'p-059', projectId: 'prj-005', detail: 'Donanım Entegrasyon Testi — Tamamlandı olarak işaretlendi', result: 'Tamamlandı' },
  { id: 'log-016', date: '01.05.2026 13:00', action: 'Risk Açıldı', userId: 'p-003', projectId: 'prj-001', detail: 'PCB Stok Sıkıntısı riski oluşturuldu', result: 'Açık' },
  { id: 'log-017', date: '01.05.2026 10:30', action: 'Mesaj Gönderildi', userId: 'p-031', projectId: 'prj-006', detail: 'Melih → Derya: "3D model revizyonu onay bekliyor"', result: 'İletildi' },
  { id: 'log-018', date: '30.04.2026 16:00', action: 'Görev Güncellendi', userId: 'p-018', projectId: 'prj-003', detail: 'SCADA Arayüz Tasarımı — Plan Dışı olarak işaretlendi', result: 'Plan Dışı' },
  { id: 'log-019', date: '30.04.2026 14:20', action: 'Dosya Eklendi', userId: 'p-040', projectId: 'prj-005', detail: 'test_raporu_donanim.pdf yüklendi', result: 'Başarılı' },
  { id: 'log-020', date: '29.04.2026 11:45', action: 'Görev Gecikti', userId: 'p-019', projectId: 'prj-004', detail: 'Mobil App Hata Ayıklama — Deadline aşıldı', result: 'Gecikmiş' },
];

export default function LogsPage() {
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('Tümü');

  const actions = ['Tümü', ...Array.from(new Set(EXTENDED_LOGS.map(l => l.action)))];

  const filtered = EXTENDED_LOGS.filter(log => {
    const user = PERSONS.find(p => p.id === log.userId);
    const project = PROJECTS.find(p => p.id === log.projectId);
    const matchSearch = log.detail.toLowerCase().includes(search.toLowerCase()) ||
      user?.name.toLowerCase().includes(search.toLowerCase()) ||
      project?.name.toLowerCase().includes(search.toLowerCase());
    const matchAction = actionFilter === 'Tümü' || log.action === actionFilter;
    return matchSearch && matchAction;
  });

  // Stats
  const stats = [
    { label: 'Toplam Log', value: 980, color: '#3b7dd8' },
    { label: 'Bu Hafta', value: EXTENDED_LOGS.length, color: '#22c55e' },
    { label: 'Risk Kaydı', value: EXTENDED_LOGS.filter(l => l.action.includes('Risk')).length, color: '#f97316' },
    { label: 'Gecikme', value: EXTENDED_LOGS.filter(l => l.result === 'Gecikmiş').length, color: '#ef4444' },
  ];

  return (
    <AppLayout currentPath="/logs">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Log & Değişiklikler</h1>
            <p className="text-muted-foreground text-sm mt-1">980+ kayıt · Tüm departmanlar · 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-ghost text-sm flex items-center gap-2">
              <Filter size={14} /> Filtrele
            </button>
            <button className="btn-primary text-sm flex items-center gap-2">
              <Download size={14} /> Export
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stats.map(s => (
            <div key={s.label} className="card-base p-4 text-center border border-border">
              <p className="text-3xl font-bold tabular-nums" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Action filter */}
        <div className="flex items-center gap-2 flex-wrap">
          {actions.map(a => (
            <button
              key={a}
              onClick={() => setActionFilter(a)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                actionFilter === a
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
              style={actionFilter === a && ACTION_COLORS[a] ? {
                backgroundColor: `${ACTION_COLORS[a]}20`,
                color: ACTION_COLORS[a],
                borderColor: ACTION_COLORS[a],
              } : {}}
            >
              {a}
            </button>
          ))}
          <div className="relative ml-auto">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Log ara..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 pr-4 py-1.5 bg-muted/40 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-all w-48"
            />
          </div>
        </div>

        {/* Log Table */}
        <div className="card-base overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/20">
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Tarih</th>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">İşlem</th>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3 hidden sm:table-cell">Kim</th>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3 hidden md:table-cell">Proje</th>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Detay</th>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3 hidden lg:table-cell">Sonuç</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map(log => {
                  const user = PERSONS.find(p => p.id === log.userId);
                  const project = PROJECTS.find(p => p.id === log.projectId);
                  const actionColor = ACTION_COLORS[log.action] || '#94a3b8';
                  const resultColor = log.result === 'Başarılı' || log.result === 'Tamamlandı' ? '#22c55e'
                    : log.result === 'Gecikmiş' ? '#ef4444'
                    : log.result === 'Açık'? '#f97316' :'#3b7dd8';

                  return (
                    <tr key={log.id} className="hover:bg-muted/30 transition-colors cursor-pointer group">
                      <td className="px-4 py-3">
                        <span className="text-xs text-muted-foreground font-mono whitespace-nowrap">{log.date}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="text-xs font-semibold px-2 py-0.5 rounded-full whitespace-nowrap"
                          style={{ backgroundColor: `${actionColor}20`, color: actionColor }}
                        >
                          {log.action}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                            style={{ backgroundColor: `${actionColor}20`, color: actionColor }}
                          >
                            {user?.avatar.slice(0, 2)}
                          </div>
                          <span className="text-xs text-foreground">{user?.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <Link
                          href="/projects"
                          onClick={e => e.stopPropagation()}
                          className="text-xs text-primary hover:underline"
                        >
                          {project?.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-xs text-muted-foreground truncate max-w-[200px]">{log.detail}</p>
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <span
                          className="text-xs font-semibold px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: `${resultColor}20`, color: resultColor }}
                        >
                          {log.result}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Archive size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">Log bulunamadı</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
