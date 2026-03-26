import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, FolderGit2, Activity,
  Settings, ChevronRight, Cpu, Terminal,
  ShieldCheck, Zap,
} from 'lucide-react';
import { cn } from '../../utils';

// ── Navigation Data ─────────────────────────────────────
const NAV = [
  { to: '/dashboard', icon: <LayoutDashboard size={16} />, label: 'Dashboard' },
  { to: '/projects',  icon: <FolderGit2 size={16} />,      label: 'Projects' },
  { to: '/activity',  icon: <Activity size={16} />,        label: 'Activity' },
];

const BOTTOM = [
  { to: '/settings', icon: <Settings size={16} />, label: 'Settings' },
];

const ENV_STATUS = [
  { label: 'Express', version: '4.x', ok: true },
  { label: 'MongoDB', version: '7.x', ok: true },
  { label: 'JWT',     version: '9.x', ok: true },
];

// ── Reusable Nav Item ───────────────────────────────────
function NavItem({ to, icon, label, collapsed }) {
  return (
    <NavLink
      to={to}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        cn(
          collapsed
            ? 'flex items-center justify-center w-10 h-10 rounded-xl mx-auto transition-all duration-200'
            : isActive
            ? 'nav-item-active'
            : 'nav-item',
          collapsed &&
            (isActive
              ? 'bg-brand-500/10 text-brand-400'
              : 'text-gray-500 hover:text-gray-200 hover:bg-white/5')
        )
      }
    >
      {icon}
      {!collapsed && <span className="flex-1">{label}</span>}
    </NavLink>
  );
}

// ── Sidebar Component ───────────────────────────────────
export default function Sidebar({ collapsed }) {
  return (
    <aside
      className={cn(
        'hidden md:flex flex-col border-r border-white/5 bg-surface-900/40 backdrop-blur-xl shrink-0',
        'transition-all duration-300 ease-in-out',
        collapsed ? 'w-14' : 'w-56'
      )}
    >
      {/* ── Brand ───────────────── */}
      <div className="h-14 flex items-center px-4 border-b border-white/5 gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-500/30 to-brand-500/30 border border-brand-500/30 flex items-center justify-center shrink-0">
          <Terminal size={14} className="text-brand-400" />
        </div>
        {!collapsed && (
          <span className="font-display text-white text-sm tracking-widest">
            DEVSETUP
          </span>
        )}
      </div>

      {/* ── Navigation ───────────────── */}
      <nav className="flex-1 p-2 flex flex-col gap-1 overflow-y-auto">
        {!collapsed && (
          <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest px-3 py-2">
            Workspace
          </p>
        )}

        {NAV.map(item => (
          <NavItem key={item.to} {...item} collapsed={collapsed} />
        ))}

        {/* ── Stack Info ───────────────── */}
        {!collapsed && (
          <div className="mt-4 p-3 rounded-xl bg-surface-800/60 border border-white/5">
            <div className="flex items-center gap-2 mb-2.5">
              <Cpu size={11} className="text-brand-500" />
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                Stack
              </span>
            </div>

            {ENV_STATUS.map(env => (
              <div key={env.label} className="flex items-center justify-between py-0.5">
                <span className="text-xs font-mono text-gray-400">{env.label}</span>
                <div className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      'w-1.5 h-1.5 rounded-full animate-pulse-dot',
                      env.ok ? 'bg-brand-500' : 'bg-yellow-500'
                    )}
                  />
                  <span className="text-[10px] font-mono text-gray-600">
                    {env.version}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Security ───────────────── */}
        {!collapsed && (
          <div className="mt-2 flex items-center gap-2 px-3 py-2 rounded-xl bg-brand-500/5 border border-brand-500/10">
            <ShieldCheck size={12} className="text-brand-500 shrink-0" />
            <span className="text-[10px] font-mono text-brand-600">
              JWT secured
            </span>
            <Zap size={10} className="text-brand-500/50 ml-auto" />
          </div>
        )}
      </nav>

      {/* ── Bottom ───────────────── */}
      <div className="p-2 border-t border-white/5 flex flex-col gap-1">
        {BOTTOM.map(item => (
          <NavItem key={item.to} {...item} collapsed={collapsed} />
        ))}
      </div>
    </aside>
  );
}