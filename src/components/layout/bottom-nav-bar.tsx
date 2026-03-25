"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, History, Activity, Stethoscope } from "lucide-react";

export function BottomNavBar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/dashboard") return true; 
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  const activeClass = "flex flex-col items-center justify-center bg-[#ff6a2a]/10 text-[#ffb59a] rounded-2xl p-3 shadow-[inset_0_0_15px_rgba(255,106,42,0.1)] transition-transform active:scale-90";
  const inactiveClass = "flex flex-col items-center justify-center text-[#a98a7f] p-3 hover:text-[#ffb59a] transition-all";

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-6 pb-6 pt-3 md:hidden bg-[#1d1b19]/80 backdrop-blur-2xl border-t border-[#5a4138]/20 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] rounded-t-[2rem] z-50">
      <Link href="/dashboard" className={isActive("/") ? activeClass : inactiveClass}>
        <Home className="w-6 h-6" />
        <span className="font-sans text-[10px] font-medium uppercase tracking-widest mt-1">Home</span>
      </Link>
      <Link href="/dashboard/history" className={isActive("/dashboard/history") ? activeClass : inactiveClass}>
        <History className="w-6 h-6" />
        <span className="font-sans text-[10px] font-medium uppercase tracking-widest mt-1">History</span>
      </Link>
      <Link href="/dashboard/export" className={isActive("/dashboard/export") ? activeClass : inactiveClass}>
        <Activity className="w-6 h-6" />
        <span className="font-sans text-[10px] font-medium uppercase tracking-widest mt-1">Reports</span>
      </Link>
      <Link href="/dashboard/doctor" className={isActive("/dashboard/doctor") ? activeClass : inactiveClass}>
        <Stethoscope className="w-6 h-6" />
        <span className="font-sans text-[10px] font-medium uppercase tracking-widest mt-1">Doctor</span>
      </Link>
    </nav>
  );
}
