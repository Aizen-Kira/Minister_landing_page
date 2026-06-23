'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import Link from 'next/link';
import { TVKLogo } from './TVKLogo';
import { LogOut, LayoutDashboard, History, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AdminHeader() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-neutral-950/80 text-white backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <TVKLogo width={50} height={32} />
            <div>
              <p className="font-display text-base font-black tracking-wide">TVK Admin</p>
              <p className="text-[10px] uppercase tracking-widest text-accent">Minister Office</p>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 md:flex" aria-label="Admin navigation">
            <Link href="/admin/dashboard" className="flex items-center gap-2 text-sm font-bold text-white/80 transition hover:text-white">
              <LayoutDashboard size={16} className="text-accent" />
              Dashboard
            </Link>
            <Link href="/admin/audit-logs" className="flex items-center gap-2 text-sm font-bold text-white/80 transition hover:text-white">
              <History size={16} className="text-accent" />
              Audit Logs
            </Link>
            <button
              onClick={() => setShowConfirm(true)}
              className="flex min-h-10 items-center gap-2 rounded-md border border-danger/30 bg-danger/10 px-4 text-sm font-bold text-danger transition hover:bg-danger/25 hover:text-white"
            >
              <LogOut size={16} />
              Logout
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="grid min-h-11 min-w-11 place-items-center rounded-md border border-white/20 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Navigation"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-neutral-900 md:hidden">
            <nav className="grid gap-2 p-4">
              <Link 
                href="/admin/dashboard" 
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-md px-3 py-3 font-bold hover:bg-white/5"
              >
                <LayoutDashboard size={18} className="text-accent" />
                Dashboard
              </Link>
              <Link 
                href="/admin/audit-logs" 
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-md px-3 py-3 font-bold hover:bg-white/5"
              >
                <History size={18} className="text-accent" />
                Audit Logs
              </Link>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setShowConfirm(true);
                }}
                className="flex items-center gap-3 rounded-md px-3 py-3 font-bold text-danger hover:bg-danger/10"
              >
                <LogOut size={18} />
                Logout
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Premium Custom Logout Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="w-full max-w-sm rounded-xl border border-white/10 bg-neutral-900 p-6 shadow-2xl [animation:drawer-in_0.2s_ease_both]">
            <h3 className="font-display text-xl font-black text-white">Confirm Logout</h3>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Are you sure you want to end your administrative session? You will need to log in again to manage appointments.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="min-h-11 rounded-md bg-white/5 px-4 font-bold text-white transition hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                onClick={() => signOut({ callbackUrl: '/admin/login' })}
                className="min-h-11 rounded-md bg-danger px-4 font-bold text-white transition hover:bg-danger/80"
              >
                Confirm Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
