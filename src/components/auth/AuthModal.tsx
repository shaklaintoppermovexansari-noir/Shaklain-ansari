import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, GraduationCap, Sparkles, Loader2, Compass, AlertCircle } from 'lucide-react';
import { useAuth } from '@/src/context/AuthContext';
import { cn } from '@/src/lib/utils';

export default function AuthModal() {
  const { 
    authModalOpen, 
    setAuthModalOpen, 
    authModalMessage, 
    signInWithEmail, 
    signUpWithEmail, 
    signInWithGoogle 
  } = useAuth();

  const [isSignUp, setIsSignUp] = useState(true);
  
  // Input states — note: we prepopulate name with "Toppermoves Shaklain" as default!
  const [name, setName] = useState('Toppermoves Shaklain');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pfClass, setPfClass] = useState('JEE Prep');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!authModalOpen) return null;

  const getFriendlyAuthErrorMessage = (err: any): string => {
    if (!err) return "An authentication error occurred. Please try again.";
    
    const code = err.code || "";
    switch (code) {
      case 'auth/invalid-credential':
        return "Incorrect email or password. Please verify your credentials or create a new student account if you haven't already.";
      case 'auth/email-already-in-use':
        return "This email address is already registered. Try signing in or use another email.";
      case 'auth/weak-password':
        return "The password is too weak. Please make sure it is at least 6 characters long.";
      case 'auth/invalid-email':
        return "Please enter a valid email address structure (e.g. you@school.com).";
      case 'auth/user-not-found':
        return "No candidate registered with this email. Consider signing up first!";
      case 'auth/wrong-password':
        return "Incorrect password. Please verify your credentials and try again.";
      case 'auth/popup-closed-by-user':
        return "Google login popup was closed. Please complete the Google authorization workflow.";
      case 'auth/too-many-requests':
        return "Access temporarily locked due to consecutive failures. Please try again in a few minutes.";
      default:
        if (err.message && err.message.includes('auth/invalid-credential')) {
          return "Incorrect email or password. Please verify your credentials or create a new student account.";
        }
        return err.message || "An unexpected error occurred during profile validation. Please try again.";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isSignUp) {
        if (!name.trim()) throw new Error("Please specify your Student profile name.");
        await signUpWithEmail(email, password, name, pfClass);
      } else {
        await signInWithEmail(email, password);
      }
      setAuthModalOpen(false);
    } catch (err: any) {
      console.error("Auth Fail: ", err);
      setError(getFriendlyAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
      setAuthModalOpen(false);
    } catch (err: any) {
      console.error("Google Auth Fail: ", err);
      setError(getFriendlyAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Dim backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setAuthModalOpen(false)}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Modal Dialog */}
      <motion.div
        initial={{ scale: 0.95, y: 15, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 15, opacity: 0 }}
        className="relative w-full max-w-md bg-slate-950 border border-slate-800 rounded-3xl p-6.5 shadow-2xl z-10 overflow-hidden"
      >
        {/* Absolute brand glow decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />

        <button 
          onClick={() => setAuthModalOpen(false)}
          className="absolute top-5 right-5 p-1.5 hover:bg-slate-900 rounded-xl text-slate-500 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4.5 h-4.5" />
        </button>

        {/* Header Header */}
        <div className="text-center mb-6">
          <div className="w-11 h-11 bg-cyan-500/10 rounded-2xl flex items-center justify-center text-brand-accent mx-auto mb-3.5 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <Compass className="w-55 h-5.5 animate-spin-slow" />
          </div>
          <h3 className="text-lg font-black text-white tracking-tight">
            {isSignUp ? "Generate Scholar Suite Profile" : "Accredit Scholar Profile"}
          </h3>
          <p className="text-slate-400 text-xs mt-1 max-w-xs mx-auto leading-relaxed">
            {authModalMessage || "Sync with our database to download files and ask academic questions."}
          </p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4.5 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-2.5 text-rose-400 text-xs font-bold leading-relaxed"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence initial={false}>
            {isSignUp && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="space-y-4 overflow-hidden"
              >
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5 tracking-wider">Candidate Full Name</label>
                  <div className="relative">
                    <input 
                      type="text"
                      required={isSignUp}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Toppermoves Shaklain" 
                      className="w-full bg-slate-900 border border-slate-800 focus:border-brand-accent rounded-xl py-3 px-10 text-xs text-white focus:outline-none"
                    />
                    <User className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5 tracking-wider">Target Course Stream</label>
                  <div className="relative">
                    <select 
                      value={pfClass} 
                      onChange={(e) => setPfClass(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-brand-accent rounded-xl py-3 px-10 text-xs text-slate-300 focus:outline-none appearance-none"
                    >
                      <option value="Class 8">Class 8th Standard</option>
                      <option value="Class 9">Class 9th Standard</option>
                      <option value="Class 10">Class 10th (Secondary)</option>
                      <option value="Class 11">Class 11th (Intermediate)</option>
                      <option value="Class 12">Class 12th (Graduating)</option>
                      <option value="JEE Prep">JEE Mains & Advanced Prep</option>
                      <option value="NEET Prep">NEET Medicine Core Prep</option>
                    </select>
                    <GraduationCap className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5 tracking-wider">Email Address</label>
            <div className="relative">
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@school.com" 
                className="w-full bg-slate-900 border border-slate-800 focus:border-brand-accent rounded-xl py-3 px-10 text-xs text-white focus:outline-none"
              />
              <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5 tracking-wider">Password Key</label>
            <div className="relative">
              <input 
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full bg-slate-900 border border-slate-800 focus:border-brand-accent rounded-xl py-3 px-10 text-xs text-white focus:outline-none"
              />
              <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 mt-2 bg-brand-accent hover:bg-brand-accent-hover disabled:opacity-50 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-cyan-950/20"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Customizing Environment...
              </>
            ) : (
              isSignUp ? "Create Scholar Suite Account" : "Access Study Modules"
            )}
          </button>
        </form>

        {/* Separator */}
        <div className="relative flex py-4.5 items-center">
          <div className="flex-grow border-t border-slate-900"></div>
          <span className="flex-shrink mx-4 text-slate-600 text-[9px] uppercase font-mono tracking-widest font-black">Or Single sign-on</span>
          <div className="flex-grow border-t border-slate-900"></div>
        </div>

        {/* Google SSO Button */}
        <button
          onClick={handleGoogleAuth}
          disabled={loading}
          className="w-full py-3 border border-slate-800 hover:border-slate-700 hover:bg-slate-900 transition-all rounded-xl text-xs font-bold text-slate-200 flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" width="24" height="24">
            <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.245-3.125C18.29 1.923 15.5 1 12.24 1 5.48 1 0 6.48 0 13s5.48 12 12.24 12c7.05 0 11.75-4.962 11.75-11.962 0-.808-.087-1.42-.196-1.753H12.24z"/>
          </svg>
          Google Cloud Secure Sync
        </button>

        {/* Toggle option */}
        <p className="text-center text-xs text-slate-500 mt-5">
          {isSignUp ? "Already got an academic suite report?" : "First time entering our library portal?"}{" "}
          <button 
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-brand-accent hover:underline font-bold bg-transparent border-none p-0 cursor-pointer"
          >
            {isSignUp ? "Sign In instead" : "Create standard account"}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
