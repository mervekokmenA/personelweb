"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { applyNavOrder } from "@/lib/nav-items";

const COLLAPSE_KEY = "nav:collapsed";
const COLLAPSE_EVENT = "nav-collapse-change";

// Daraltma tercihi tarayıcıda (localStorage) hatırlanır; sunucuda ve ilk çizimde "açık" kabul edilir.
function subscribeCollapsed(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(COLLAPSE_EVENT, cb);
  return () => { window.removeEventListener("storage", cb); window.removeEventListener(COLLAPSE_EVENT, cb); };
}
let collapsedFallback = false; // depolama engelliyse en azından sayfa açıkken çalışsın
const readCollapsed = () => { try { return localStorage.getItem(COLLAPSE_KEY) === "1"; } catch { return collapsedFallback; } };

export function Nav({ order }: { order?: string[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Masaüstünde menü daraltılabilir (yalnızca simgeler kalır)
  const collapsed = useSyncExternalStore(subscribeCollapsed, readCollapsed, () => false);
  function toggleCollapsed() {
    collapsedFallback = !collapsed;
    try { localStorage.setItem(COLLAPSE_KEY, collapsed ? "0" : "1"); } catch { /* depolama kapalıysa kalıcı olmaz */ }
    window.dispatchEvent(new Event(COLLAPSE_EVENT));
  }
  const items = applyNavOrder(order);
  if (pathname === "/giris") return null;

  return (
    <>
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-card-border bg-background/90 px-4 py-3 backdrop-blur md:hidden">
        <Link href="/" onClick={() => setOpen(false)} className="text-lg font-semibold">
          Kişisel Panel
        </Link>
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 hover:bg-card"
          aria-label="Menü"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <nav
        className={`${open ? "flex" : "hidden"} md:flex flex-col gap-1 border-r border-card-border bg-card p-4 md:sticky md:top-0 md:h-screen md:shrink-0 md:overflow-y-auto md:overscroll-contain ${collapsed ? "md:w-[4.75rem] md:items-center md:px-3" : "md:w-64"}`}
      >
        <div className={`mb-6 hidden items-start justify-between gap-2 md:flex ${collapsed ? "md:mb-4 md:justify-center" : ""}`}>
          {!collapsed && (
            <Link href="/" onClick={() => setOpen(false)} className="min-w-0 px-2">
              <span className="ag-tag mb-2 w-fit"><span className="ag-dot" /> Kişisel Panel</span>
              <h1 className="text-xl font-medium">Merve</h1>
            </Link>
          )}
          <button
            type="button"
            onClick={toggleCollapsed}
            className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-background"
            aria-label={collapsed ? "Menüyü aç" : "Menüyü kapat"}
            aria-expanded={!collapsed}
            title={collapsed ? "Menüyü aç" : "Menüyü kapat"}
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>
        {items.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              title={collapsed ? item.label : undefined}
              aria-label={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 rounded-full px-3.5 py-2.5 text-sm font-medium transition-colors ${collapsed ? "md:size-11 md:justify-center md:p-0" : ""} ${
                active ? "bg-[#111812] text-white" : "hover:bg-background"
              }`}
            >
              <Icon size={17} className="shrink-0" />
              <span className={collapsed ? "md:hidden" : ""}>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
