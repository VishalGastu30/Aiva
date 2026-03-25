import { TopNavBar } from "@/components/layout/top-nav-bar";
import { BottomNavBar } from "@/components/layout/bottom-nav-bar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 relative">
      <TopNavBar />
      
      {/* Background Ambient Glows */}
      <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#ff6a2a]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#a22d02]/5 blur-[150px] rounded-full pointer-events-none" />
      
      {children}
      
      <BottomNavBar />
    </div>
  );
}
