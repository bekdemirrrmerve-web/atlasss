import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Calculator,
  BookOpen,
  FlaskConical,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  Brain,
  CalendarCheck,
  Printer,
  ChevronLeft,
  ChevronRight,
  Home,
  Menu,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

const menuItems = [
  { path: '/', label: 'Ana Sayfa', icon: Home },
  { path: '/dersler', label: 'Tüm Dersler', icon: BookOpen },
  { path: '/formuller', label: 'Formüller', icon: Calculator },
  { path: '/soru-bankasi', label: 'Soru Bankası', icon: HelpCircle },
  { path: '/soru-cozucu', label: 'Soru Çözücü', icon: FlaskConical },
  { path: '/sinav-ipuclari', label: 'Sınav İpuçları', icon: Lightbulb },
  { path: '/ezberleme-teknikleri', label: 'Ezberleme Teknikleri', icon: Brain },
  { path: '/calisma-plani', label: 'Çalışma Planı', icon: CalendarCheck },
  { path: '/pdf-olusturucu', label: 'PDF Oluşturucu', icon: Printer },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden md:flex flex-col bg-slate-900 text-white transition-all duration-300 border-r border-slate-800',
          collapsed ? 'w-16' : 'w-64'
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-amber-400" />
              <span className="font-bold text-lg tracking-tight">Sınav Akademi</span>
            </div>
          )}
          {collapsed && <GraduationCap className="h-6 w-6 text-amber-400 mx-auto" />}
          <Button
            variant="ghost"
            size="icon"
            className="text-slate-400 hover:text-white hover:bg-slate-800"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        <ScrollArea className="flex-1 py-2">
          <nav className="space-y-1 px-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={cn(
                    'flex items-center gap-3 w-full px-3 py-2.5 rounded-lg transition-all duration-200 text-sm font-medium',
                    isActive
                      ? 'bg-amber-500/20 text-amber-400 border-l-2 border-amber-400'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white',
                    collapsed && 'justify-center'
                  )}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </ScrollArea>

        {!collapsed && (
          <div className="p-4 border-t border-slate-700">
            <div className="bg-slate-800 rounded-lg p-3">
              <p className="text-xs text-slate-400 mb-1">DGS • ALES • KPSS • YKS</p>
              <p className="text-xs text-amber-400 font-medium">Kapsamlı Sınav Hazırlığı</p>
            </div>
          </div>
        )}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 md:hidden',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-amber-400" />
            <span className="font-bold text-lg">Sınav Akademi</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-slate-400 hover:text-white"
            onClick={() => setMobileOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <ScrollArea className="h-[calc(100vh-64px)] py-2">
          <nav className="space-y-1 px-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setMobileOpen(false);
                  }}
                  className={cn(
                    'flex items-center gap-3 w-full px-3 py-3 rounded-lg transition-all text-sm font-medium',
                    isActive
                      ? 'bg-amber-500/20 text-amber-400'
                      : 'text-slate-300 hover:bg-slate-800'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </ScrollArea>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200">
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-amber-500" />
            <span className="font-bold">Sınav Akademi</span>
          </div>
          <div className="w-9" />
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
