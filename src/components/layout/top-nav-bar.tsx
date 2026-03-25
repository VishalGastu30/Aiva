"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, UserCircle, LogOut } from "lucide-react";

export function TopNavBar() {
  const pathname = usePathname();
  const router = useRouter();
  
  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  const getLinkClass = (path: string) => 
    isActive(path) 
      ? "text-[#ff6a2a] border-b-2 border-[#ff6a2a] pb-1 shadow-[0_4px_12px_rgba(255,106,42,0.3)]" 
      : "text-[#e8e1dd]/60 hover:text-[#e8e1dd] transition-colors duration-300";

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch (e) {
      console.error("Logout failed", e);
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#1d1b19]/70 backdrop-blur-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
      <div className="flex justify-between items-center w-full px-8 py-4 max-w-screen-2xl mx-auto">
        <div className="text-2xl font-heading font-bold text-primary tracking-tighter">
          Vitreous Hearth
        </div>
        <div className="hidden md:flex items-center space-x-8 font-heading font-bold tracking-tight">
          <Link href="/" className={getLinkClass("/")}>
            Home
          </Link>
          <Link href="/dashboard/history" className={getLinkClass("/dashboard/history")}>
            History
          </Link>
          <Link href="/dashboard/export" className={getLinkClass("/dashboard/export")}>
            Reports
          </Link>
          <Link href="/dashboard/doctor" className={getLinkClass("/dashboard/doctor")}>
            Doctor Mode
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 text-[#e8e1dd]/60 hover:bg-[#2c2927] rounded-full transition-all duration-200">
            <Bell className="w-6 h-6" />
          </button>
          <button 
            onClick={handleLogout}
            title="Sign Out"
            className="p-2 text-[#e8e1dd]/60 hover:bg-[#ff6a2a]/20 hover:text-[#ff6a2a] rounded-full transition-all duration-200 flex items-center gap-2"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="bg-gradient-to-b from-[#ff6a2a]/10 to-transparent h-[1px]" />
    </nav>
  );
}
