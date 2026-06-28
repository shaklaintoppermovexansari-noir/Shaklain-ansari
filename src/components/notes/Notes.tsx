import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Download, Eye, Tag, Search, Filter, Lock, Unlock, ShoppingBag, CheckCircle, Sparkles, Loader2, CreditCard, ChevronRight, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '@/src/context/AuthContext';
import { useSearchParams } from 'react-router-dom';
import PhysicsNotesPDFViewer from './PhysicsNotesPDFViewer';

interface Note {
  id: string;
  title: string;
  subject: string;
  format: 'PDF' | 'Digital';
  classLevel: string;
  size: string;
  isPremium?: boolean;
  price?: string;
}

const NoteCard = ({ 
  note, 
  isOwned, 
  onAction 
}: { 
  key?: string;
  note: Note; 
  isOwned: boolean; 
  onAction: (note: Note, actionType: 'view' | 'download' | 'buy') => void 
}) => {
  const { user } = useAuth();

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="premium-card flex flex-col group relative overflow-hidden"
    >
      {/* Decorative premium badge */}
      {note.isPremium && (
        <div className="absolute top-0 right-0">
          <div className="bg-gradient-to-l from-amber-500 to-yellow-400 text-slate-950 text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-bl-xl flex items-center gap-1 shadow-md">
            <Sparkles className="w-2.5 h-2.5" /> Premium
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-4">
        <div className={cn(
          "px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider uppercase",
          note.format === 'PDF' ? "bg-rose-500/10 text-rose-400" : "bg-emerald-500/10 text-emerald-400"
        )}>
          {note.format}
        </div>
        <span className="text-slate-600 mr-14">
          <Tag className="w-3.5 h-3.5" />
        </span>
      </div>

      <h4 className="text-white font-bold mb-1 line-clamp-2 leading-tight group-hover:text-cyan-400 transition-colors pr-4">{note.title}</h4>
      
      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono mb-4 mt-1">
        {note.subject} • {note.classLevel}
      </p>

      <div className="mt-auto pt-4 border-t border-slate-900 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[9px] text-slate-600 font-mono tracking-wider">Size: {note.size}</span>
          {note.isPremium && !isOwned && (
            <span className="text-amber-400 text-xs font-black font-mono mt-0.5">{note.price}</span>
          )}
          {note.isPremium && isOwned && (
            <span className="text-emerald-400 text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mt-0.5">
              <CheckCircle className="w-2.5 h-2.5" /> Unlocked
            </span>
          )}
        </div>

        <div className="flex gap-1.5">
          <button 
            onClick={() => onAction(note, 'view')}
            className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition-all cursor-pointer"
            title="Preview Materials"
          >
            <Eye className="w-4 h-4" />
          </button>

          {note.isPremium && !isOwned ? (
            <button 
              onClick={() => onAction(note, 'buy')}
              className="p-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 hover:text-amber-300 rounded-xl transition-all flex items-center gap-1 cursor-pointer font-bold text-xs"
              title="Unlock Materials"
            >
              <ShoppingCartIcon className="w-4 h-4" />
            </button>
          ) : (
            <button 
              onClick={() => onAction(note, 'download')}
              className="p-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-brand-accent hover:text-white rounded-xl transition-all cursor-pointer"
              title="Download Document"
            >
              <Download className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const ShoppingCartIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
  </svg>
);

export default function Notes() {
  const { user, purchasedNoteIds, triggerAuthAction, buyNote } = useAuth();
  const [searchParams] = useSearchParams();
  const classFilter = searchParams.get('class') || "";
  
  const [activeTab, setActiveTab] = useState(() => {
    const s = searchParams.get('subject');
    return s && ["Physics", "Chemistry", "Mathematics", "Biology", "Science", "English"].includes(s) ? s : "All";
  });
  const [searchQuery, setSearchQuery] = useState(classFilter);
  const [selectedNoteForCheckout, setSelectedNoteForCheckout] = useState<Note | null>(null);
  const [checkingOut, setCheckingOut] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [selectedPdfNote, setSelectedPdfNote] = useState<Note | null>(null);

  const categories = ["Physics", "Chemistry", "Mathematics", "Biology", "Science", "English"];
  
  const notes: Note[] = [
    { id: 'phy-units', title: "Class 11 Physics Chapter 1: Units and Measurements", subject: "Physics", format: "PDF", classLevel: "Class 11", size: "3.4 MB", isPremium: false },
    { id: 'phy-kin', title: "Kinematics & Projectile Motion Master Sheets", subject: "Physics", format: "PDF", classLevel: "Class 11", size: "4.2 MB", isPremium: false },
    { id: 'chem-org', title: "Organic Chemistry Smart Revision Cards", subject: "Chemistry", format: "Digital", classLevel: "JEE Prep", size: "12 KB", isPremium: true, price: "₹149" },
    { id: 'bio-phy', title: "Human Physiology Comprehensive Notes", subject: "Biology", format: "PDF", classLevel: "NEET Prep", size: "8.1 MB", isPremium: false },
    { id: 'bio-cell', title: "Cell: The Unit of Life (Handwritten & Scanned Revision Sheets)", subject: "Biology", format: "PDF", classLevel: "NEET Prep", size: "14.2 MB", isPremium: false },
    { id: 'math-calc', title: "Integral Calculus Master Solution Pack", subject: "Mathematics", format: "PDF", classLevel: "Class 12", size: "5.5 MB", isPremium: true, price: "₹199" },
    { id: 'chem-quan', title: "Quantum Numbers & Shell Formulas", subject: "Chemistry", format: "Digital", classLevel: "Class 11", size: "8 KB", isPremium: false },
    { id: 'phy-mod', title: "Modern Physics High-Scoring Formulae", subject: "Physics", format: "PDF", classLevel: "JEE Advance", size: "3.7 MB", isPremium: true, price: "₹249" },
    { id: 'eng-prac', title: "Class 12 English Grammar Revision Kit", subject: "English", format: "PDF", classLevel: "Class 12", size: "2.1 MB", isPremium: false },
    { id: 'math-vec', title: "Vectors & 3D Geometry Absolute Drill Sheets", subject: "Mathematics", format: "PDF", classLevel: "JEE Prep", size: "6.3 MB", isPremium: true, price: "₹179" },
    { id: 'sci-eight-crop', title: "Class 8 Science Chapter 1: Crop Production and Management", subject: "Science", format: "PDF", classLevel: "Class 8", size: "2.8 MB", isPremium: false },
    { id: 'math-eight-rational', title: "Class 8 Mathematics Chapter 1: Rational Numbers (Foundational Drill)", subject: "Mathematics", format: "PDF", classLevel: "Class 8", size: "3.1 MB", isPremium: false },
    { id: 'sci-eight-cell', title: "Class 8 Science Chapter 8: Cell - Structure and Functions (Foundational Keynotes)", subject: "Science", format: "PDF", classLevel: "Class 8", size: "4.5 MB", isPremium: false }
  ];

  const generateClass11PhysicsPDF = (title: string) => {
    const pdfBytes = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R >> >> /MediaBox [0 0 595 842] /Contents 5 0 R >>
endobj
4 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
5 0 obj
<< /Length 850 >>
stream
BT
/F1 18 Tf
50 780 Td
(TOPPERMOVES SHAKLAIN EDUCATIONAL ECOSYSTEM) Tj
/F1 14 Tf
0 -40 Td
(${title.toUpperCase()}) Tj
/F1 10 Tf
0 -30 Td
(-------------------------------------------------------------------------------------------------------) Tj
0 -20 Td
(Class 11 Physics - Chapter 1: Units and Measurements & Hand-prepared Notes) Tj
0 -30 Td
(1. PHYSICAL WORLD & SYSTEM OF UNITS:) Tj
0 -20 Td
(   - Physical Quantity: Any metric or feature that can be measured directly or indirectly.) Tj
0 -15 Td
(   - Fundamental Units: Mass (kg), Length (m), Time (s), electric Current (A),) Tj
0 -15 Td
(     Thermodynamic Temp (K), Luminous Intensity (cd), and Amount of Substance (mol).) Tj
0 -20 Td
(   - Supplementary Units: Plane Angle (Radian, rad), Solid Angle (Steradian, sr).) Tj
0 -30 Td
(2. DIMENSIONS OF PHYSICAL QUANTITIES:) Tj
0 -20 Td
(   - Dimensional formula represents the power to which fundamental quantities are raised.) Tj
0 -15 Td
(   - Speed/Velocity: [M^0 L^1 T^-1]) Tj
0 -15 Td
(   - Acceleration: [M^0 L^1 T^-2]) Tj
0 -15 Td
(   - Force: [M^1 L^1 T^-2]) Tj
0 -15 Td
(   - Work / Kinetic Energy / Potential Energy: [M^1 L^2 T^-2]) Tj
0 -15 Td
(   - Universal Gravitational Constant (G): [M^-1 L^3 T^-2]) Tj
0 -30 Td
(3. SIGNIFICANT FIGURES & ERROR PROPAGATION) Tj
0 -20 Td
(   - All reliable digits plus the first uncertain digit are called significant.) Tj
0 -15 Td
(   - Permissible Errors: in sum or difference, max absolute error is sum of absolute errors.) Tj
0 -15 Td
(     In product or quotient, fractional error is sum of fractional errors.) Tj
0 -40 Td
(STUDENT ACCOUNT VERIFICATION SECURE FILE STORAGE ACCESS CONFIRMED.) Tj
ET
endstream
endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000056 00000 n 
0000000111 00000 n 
0000000250 00000 n 
0000000319 00000 n 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
1230
%%EOF`;
    return new Blob([pdfBytes], { type: 'application/pdf' });
  };

  const handleAction = (note: Note, actionType: 'view' | 'download' | 'buy') => {
    const isOwned = !note.isPremium || purchasedNoteIds.includes(note.id);

    if (actionType === 'buy') {
      triggerAuthAction(() => {
        setSelectedNoteForCheckout(note);
      }, `Create or log in to your student profile to buy premium material: "${note.title}".`);
      return;
    }

    if (actionType === 'view' || actionType === 'download') {
      if (!isOwned) {
        triggerAuthAction(() => {
          setSelectedNoteForCheckout(note);
        }, `Create or log in to your student profile to buy premium material: "${note.title}".`);
        return;
      }
      
      // Open in our upgraded digital textbook reader!
      setSelectedPdfNote(note);
    }
  };

  const handlePurchaseCompletion = async () => {
    if (!selectedNoteForCheckout) return;
    setCheckingOut(true);
    try {
      const success = await buyNote(selectedNoteForCheckout.id, selectedNoteForCheckout.title);
      if (success) {
        setNotification(`Successfully unlocked & synchronized "${selectedNoteForCheckout.title}" into database!`);
      } else {
        alert("Failed to record note purchase. Please ensure your Firebase Firestore rules are deployed.");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setCheckingOut(false);
      setSelectedNoteForCheckout(null);
    }
  };

  // Filter logic
  const filteredNotes = notes.filter(note => {
    const matchesTab = activeTab === "All" || note.subject === activeTab;
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          note.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          note.classLevel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto">
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[80] bg-slate-900 border border-cyan-500/40 text-cyan-200 px-6 py-3.5 rounded-2xl flex items-center gap-3 shadow-[0_0_20px_rgba(6,182,212,0.15)] max-w-sm sm:max-w-md"
          >
            <Sparkles className="w-5 h-5 text-cyan-300 animate-pulse shrink-0" />
            <span className="text-xs font-bold leading-tight">{notification}</span>
            <button 
              onClick={() => setNotification(null)}
              className="ml-auto text-slate-500 hover:text-white shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Digital <span className="text-brand-accent">Library Vault</span></h2>
          <p className="text-slate-400 text-sm">Premium curated academic books, study guides & scanned handwritten revisions.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapters or subjects..." 
              className="bg-slate-900 border border-slate-800 placeholder:text-slate-600 focus:border-brand-accent outline-none text-white text-sm rounded-2xl py-3 px-10 w-64 transition-all"
            />
            <Search className="w-4 h-4 absolute left-4 top-3.5 text-slate-500" />
          </div>
          <button className="p-3 bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors rounded-2xl text-slate-400 hover:text-white">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
        {["All", ...categories].map((cat) => (
          <button 
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={cn(
              "px-6 py-2 rounded-full border text-xs font-bold transition-all whitespace-nowrap cursor-pointer",
              activeTab === cat 
                ? "border-brand-accent bg-brand-accent/10 text-brand-accent" 
                : "border-slate-800 bg-brand-sidebar hover:border-slate-700 text-slate-400 hover:text-slate-200"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredNotes.length === 0 ? (
        <div className="text-center py-20 bg-slate-900/10 border border-dashed border-slate-800 rounded-3xl opacity-50">
          <p className="text-slate-400 text-sm font-medium">No files match your curriculum filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredNotes.map((note) => {
            const isOwned = purchasedNoteIds.includes(note.id);
            return (
              <NoteCard 
                key={note.id} 
                note={note} 
                isOwned={isOwned} 
                onAction={handleAction} 
              />
            );
          })}
        </div>
      )}

      {/* Premium Mock Checkout Modal */}
      <AnimatePresence>
        {selectedNoteForCheckout && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNoteForCheckout(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              className="relative w-full max-w-sm bg-slate-950 border border-slate-800 rounded-3xl p-6 shadow-2xl z-20 text-center"
            >
              <button 
                onClick={() => setSelectedNoteForCheckout(null)}
                className="absolute top-4 right-4 p-1.5 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-400 mx-auto mb-4">
                <Lock className="w-5 h-5 animate-pulse" />
              </div>

              <h3 className="text-lg font-bold text-white tracking-tight">Unlock Premium Chapter</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto leading-relaxed">
                You are purchasing direct access to the chapter: <br />
                <span className="text-white font-semibold block mt-1">"{selectedNoteForCheckout.title}"</span>
              </p>

              {/* Invoice calculation mockup */}
              <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 my-5 space-y-2 mt-4 text-left">
                <div className="flex justify-between text-xs text-slate-500 font-medium">
                  <span>Educational Material</span>
                  <span>{selectedNoteForCheckout.price}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-500 font-medium">
                  <span>Cloud Storage Sync Delivery</span>
                  <span className="text-emerald-500 font-mono">FREE</span>
                </div>
                <div className="h-[1px] bg-slate-800 my-2"></div>
                <div className="flex justify-between text-xs font-bold text-white">
                  <span>Total Amount Due</span>
                  <span className="text-amber-400 font-mono">{selectedNoteForCheckout.price}</span>
                </div>
              </div>

              <button
                onClick={handlePurchaseCompletion}
                disabled={checkingOut}
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 py-3 rounded-2xl text-xs font-black uppercase tracking-wider transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-950/20"
              >
                {checkingOut ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Authorizing Payment...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" /> Simulate Secure Payment
                  </>
                )}
              </button>
              
              <p className="text-[10px] text-slate-600 mt-3 hover:text-slate-500 cursor-help leading-tight">
                This is a mock sandbox charge. No actual credit card is billed. Firebase Firestore records purchase state on confirmation.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Immersive Lecture PDF Reader & Chapter Viewer */}
      <PhysicsNotesPDFViewer 
        isOpen={selectedPdfNote !== null} 
        onClose={() => setSelectedPdfNote(null)} 
        note={selectedPdfNote}
      />
    </div>
  );
}
