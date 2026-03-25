"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { BrainCircuit, ArrowRight, Loader2, Mail, Lock, User } from "lucide-react";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (password !== confirmPassword) {
      setError("Credentials do not match. Please verify your password confirmation.");
      return;
    }
    
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (!res.ok) {
        let errorMsg = "Registration failed. Server unreachable.";
        try {
          const data = await res.json();
          errorMsg = data.error || errorMsg;
        } catch (parseError) {
           console.error("Non-JSON returned:", parseError);
        }
        throw new Error(errorMsg);
      }

      router.push("/");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-[#151311]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#ff6a2a]/5 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md bg-[#221f1d]/80 backdrop-blur-2xl p-8 rounded-3xl border border-[#5a4138]/30 shadow-[0_20px_60px_rgba(0,0,0,0.5)] relative z-10"
      >
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-[#ff6a2a]/10 flex items-center justify-center border border-[#ff6a2a]/20">
            <BrainCircuit className="text-[#ff6a2a] w-8 h-8" />
          </div>
        </div>
        
        <h1 className="font-heading font-bold text-3xl text-[#e8e1dd] text-center mb-2 tracking-tight">Establish Core</h1>
        <p className="text-[#a98a7f] text-sm text-center mb-8 font-medium">Create your Vitreous identity profile.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1 group">
            <label className="text-xs font-bold text-[#a98a7f] uppercase tracking-widest ml-1">Designation</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5a4138] group-focus-within:text-[#ff6a2a] transition-colors" />
              <input 
                type="text" 
                value={name}
                onChange={e => setName(e.target.value)}
                required
                className="w-full bg-[#1d1b19] text-[#e8e1dd] pl-12 pr-4 py-4 rounded-xl border-b-2 border-transparent focus:border-[#ff6a2a] focus:outline-none transition-all placeholder:text-[#5a4138] focus:shadow-[0_4px_15px_rgba(255,106,42,0.15)]"
                placeholder="Subject Name"
              />
            </div>
          </div>

          <div className="space-y-1 group">
            <label className="text-xs font-bold text-[#a98a7f] uppercase tracking-widest ml-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5a4138] group-focus-within:text-[#ff6a2a] transition-colors" />
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full bg-[#1d1b19] text-[#e8e1dd] pl-12 pr-4 py-4 rounded-xl border-b-2 border-transparent focus:border-[#ff6a2a] focus:outline-none transition-all placeholder:text-[#5a4138] focus:shadow-[0_4px_15px_rgba(255,106,42,0.15)]"
                placeholder="identity@vitreous.io"
              />
            </div>
          </div>

          <div className="space-y-1 group">
            <label className="text-xs font-bold text-[#a98a7f] uppercase tracking-widest ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5a4138] group-focus-within:text-[#ff6a2a] transition-colors" />
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full bg-[#1d1b19] text-[#e8e1dd] pl-12 pr-4 py-4 rounded-xl border-b-2 border-transparent focus:border-[#ff6a2a] focus:outline-none transition-all placeholder:text-[#5a4138] focus:shadow-[0_4px_15px_rgba(255,106,42,0.15)]"
                placeholder="••••••••"
                minLength={8}
              />
            </div>
          </div>

          <div className="space-y-1 group">
            <label className="text-xs font-bold text-[#a98a7f] uppercase tracking-widest ml-1">Confirm Identity Protocol</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5a4138] group-focus-within:text-[#ff6a2a] transition-colors" />
              <input 
                type="password" 
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                required
                className="w-full bg-[#1d1b19] text-[#e8e1dd] pl-12 pr-4 py-4 rounded-xl border-b-2 border-transparent focus:border-[#ff6a2a] focus:outline-none transition-all placeholder:text-[#5a4138] focus:shadow-[0_4px_15px_rgba(255,106,42,0.15)]"
                placeholder="••••••••"
                minLength={8}
              />
            </div>
          </div>

          {error && (
            <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="text-[#ff6a2a] text-sm font-medium text-center bg-[#ff6a2a]/10 py-2 rounded-lg">
              {error}
            </motion.p>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#ff6a2a] text-[#380d00] font-bold py-4 rounded-xl hover:shadow-[0_0_20px_rgba(255,106,42,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
              <>
                Register Core
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-[#a98a7f]">
          System recognized?{' '}
          <Link href="/login" className="text-[#ffb59a] font-bold hover:text-[#ff6a2a] transition-colors">
            Access Hearth
          </Link>
        </p>
      </motion.div>
    </main>
  );
}
