import React, { useState } from 'react';
import { useAuth } from '@/src/context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Book, FileText, Zap, ChevronRight, Users, Sparkles } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useNavigate } from 'react-router-dom';
import PhysicsNotesPDFViewer from '../notes/PhysicsNotesPDFViewer';

const StatCard = ({ label, value }: { label: string; value: string }) => (
  <div className="glass-card w-full sm:w-32">
    <p className="text-[10px] text-slate-500 uppercase mb-1">{label}</p>
    <p className="text-xl font-bold">{value}</p>
  </div>
);

const DepartmentCard = ({ icon: Icon, title, description, count, color, actionLabel, onClick }: any) => (
  <div 
    onClick={onClick}
    className="premium-card flex flex-col group h-full cursor-pointer hover:border-slate-700/80 transition-all"
  >
    <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all", color)}>
      <Icon className="w-6 h-6" />
    </div>
    <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
    <p className="text-xs text-slate-500 flex-1 leading-relaxed">{description}</p>
    <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4">
      <span className="text-[10px] text-slate-400 uppercase tracking-wider">{count}</span>
      <span className={cn("text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform", color.replace('/10', ''))}>
        {actionLabel} <ChevronRight className="w-3 h-3" />
      </span>
    </div>
  </div>
);

const ClassPill = ({ level, label, color, onClick }: { level: string; label: string; color: string; onClick?: () => void }) => (
  <div 
    onClick={onClick}
    className="bg-slate-900/50 border border-slate-800 hover:border-brand-accent/50 rounded-2xl p-4 flex flex-col justify-between group transition-all cursor-pointer relative overflow-hidden"
  >
    {/* Visual indicator for Class 11 since it contains PDF notes */}
    {level === "11" && (
      <div className="absolute top-1 right-1 flex items-center gap-0.5 text-[8px] font-black text-cyan-300 bg-cyan-950/80 px-1.5 py-0.5 rounded-full border border-cyan-800/40 animate-pulse">
        <Sparkles className="w-2 h-2 text-cyan-400" /> Active Note
      </div>
    )}
    <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center font-bold mb-3 transition-all", color)}>
      {level}
    </div>
    <span className="text-xs font-medium text-slate-400 group-hover:text-white transition-colors uppercase tracking-tight">{label}</span>
  </div>
);

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isPhysicsPdfOpen, setIsPhysicsPdfOpen] = useState(false);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const defaultPhysicsNote = { 
    id: 'phy-units', 
    title: "Class 11 Physics Chapter 1: Units and Measurements", 
    subject: "Physics", 
    format: "PDF" as const, 
    classLevel: "Class 11", 
    size: "3.4 MB" 
  };

  const displayComingSoon = (grade: string) => {
    setInfoMessage(`Class ${grade} curriculum modules are currently being synchronized by the editorial panel. Browse Class 11 notes to check standard physics content!`);
    setTimeout(() => setInfoMessage(null), 5000);
  };
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Welcome Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-64">
        <div className="lg:col-span-8 bg-gradient-to-br from-slate-900 to-brand-bg border border-slate-800 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-center">
          <div className="relative z-10">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-3xl md:text-4xl font-bold text-white mb-4"
            >
              Master Excellence, <br />
              <span className="text-brand-accent">{user ? user.displayName || "Scholar" : "Student"}!</span>
            </motion.h2>
            <p className="text-slate-400 mb-8 max-w-md leading-relaxed">
              You've completed <span className="text-brand-accent font-bold">82%</span> of your weekly goals. Your mock rank is scaling up!
            </p>
            <div className="flex flex-wrap gap-4">
              <StatCard label="Mock Rank" value="#124" />
              <StatCard label="Forum Activity" value="248" />
              <StatCard label="Live Hours" value="42h" />
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-full bg-brand-accent/5 rotate-12 blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-4">
          <h3 className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 px-2">Academic Tracks</h3>
          <div className="grid grid-cols-2 gap-4 flex-1">
            <ClassPill onClick={() => displayComingSoon("8")} level="08" label="Middle" color="bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white" />
            <ClassPill onClick={() => displayComingSoon("10")} level="10" label="Secondary" color="bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white" />
            <ClassPill onClick={() => displayComingSoon("12")} level="12" label="Graduating" color="bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white" />
            <ClassPill onClick={() => setIsPhysicsPdfOpen(true)} level="11" label="Intermediate" color="bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white" />
          </div>
          <div onClick={() => navigate('/notes?class=Prep')} className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-2xl p-6 flex items-center justify-between shadow-lg shadow-cyan-900/20 cursor-pointer group">
            <div>
              <p className="text-[10px] text-white/70 uppercase font-bold tracking-widest mb-1">Elite Intensive</p>
              <h4 className="text-lg font-bold text-white">JEE / NEET 2026</h4>
            </div>
            <div className="bg-white/20 p-2 rounded-full group-hover:bg-white/30 transition-all">
              <ChevronRight className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DepartmentCard 
          onClick={() => navigate('/notes')}
          icon={FileText} 
          title="PDF Library" 
          description="Chapter-wise curated handwritten and scanned PDF notes for quick revision and deep understanding."
          count="1,240+ Files"
          color="bg-emerald-500/10 text-emerald-400"
          actionLabel="Browse Library"
        />
        <DepartmentCard 
          onClick={() => navigate('/notes')}
          icon={Book} 
          title="E-Books" 
          description="Complete digital versions of major reference books and core curriculum textbooks tailored for competitive exams."
          count="450+ Books"
          color="bg-amber-500/10 text-amber-400"
          actionLabel="View Books"
        />
        <DepartmentCard 
          onClick={() => navigate('/notes?class=Prep')}
          icon={Sparkles} 
          title="JEE / NEET Prep" 
          description="Curated high-yield scanned revision notes and formula maps meticulously structured for JEE and NEET aspirants."
          count="850+ Files"
          color="bg-cyan-500/10 text-cyan-400"
          actionLabel="View Department"
        />
        <DepartmentCard 
          onClick={() => navigate('/mock-tests')}
          icon={Zap} 
          title="Mock Tests" 
          description="Timed testing environment simulating JEE Advanced and NEET patterns with detailed performance analysis."
          count="Weekly Sessions"
          color="bg-rose-500/10 text-rose-400"
          actionLabel="Start Testing"
        />
      </section>

      {/* Progress Strip */}
      <section className="bg-brand-sidebar border border-slate-800 rounded-3xl p-6 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 w-full">
          <div className="flex justify-between text-[10px] uppercase font-bold text-slate-500 mb-3 tracking-widest">
            <span>Syllabus Mastery</span>
            <span className="text-brand-accent">74% Target Reached</span>
          </div>
          <div className="w-full h-2 bg-slate-800/50 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "74%" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-brand-accent shadow-[0_0_15px_rgba(6,182,212,0.5)]"
            ></motion.div>
          </div>
        </div>
        <div className="flex items-center gap-6 border-l border-slate-800 md:pl-8 py-2">
          <div className="flex -space-x-3">
             <div className="w-10 h-10 rounded-full border-2 border-brand-sidebar bg-slate-800 ring-2 ring-transparent hover:ring-brand-accent/30 transition-all cursor-pointer"></div>
             <div className="w-10 h-10 rounded-full border-2 border-brand-sidebar bg-slate-700 ring-2 ring-transparent hover:ring-brand-accent/30 transition-all cursor-pointer"></div>
             <div className="w-10 h-10 rounded-full border-2 border-brand-sidebar bg-brand-accent flex items-center justify-center text-xs font-bold text-white shadow-lg">+82</div>
          </div>
          <div className="max-w-[140px]">
            <p className="text-[10px] text-slate-500 leading-tight">
              Top students are active in <span className="text-slate-200 font-bold hover:text-brand-accent cursor-pointer">Doubt Forum</span>
            </p>
          </div>
          <button className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
            <Users className="w-5 h-5 text-brand-accent" />
          </button>
        </div>
      </section>

      {infoMessage && (
        <div className="fixed bottom-6 right-6 z-[90] bg-slate-900 border border-amber-500/40 text-amber-200 px-5 py-3.5 rounded-2xl flex items-center gap-3 shadow-[0_4px_20px_rgba(245,158,11,0.15)] max-w-sm">
          <BookOpen className="w-5 h-5 text-amber-400 shrink-0" />
          <span className="text-xs font-semibold leading-relaxed">{infoMessage}</span>
        </div>
      )}

      {/* Physics Interactive PDF Viewer */}
      <PhysicsNotesPDFViewer 
        isOpen={isPhysicsPdfOpen} 
        onClose={() => setIsPhysicsPdfOpen(false)} 
        note={defaultPhysicsNote}
      />
    </div>
  );
}
