/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  Calculator, 
  AlertCircle, 
  User, 
  BookOpen, 
  CheckCircle2, 
  XCircle,
  Hash,
  Trophy,
  Users
} from 'lucide-react';

interface Student {
  id: string;
  name: string;
  attended: string;
  total: string;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

export default function App() {
  const [students, setStudents] = useState<Student[]>([
    { id: generateId(), name: 'Student 1', attended: '', total: '' }
  ]);

  const addStudent = () => {
    setStudents([...students, { id: generateId(), name: `Student ${students.length + 1}`, attended: '', total: '' }]);
  };

  const removeStudent = (id: string) => {
    if (students.length > 1) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  const updateStudent = (id: string, field: keyof Student, value: string) => {
    setStudents(prev => prev.map(s => {
      if (s.id === id) {
        // Prevent negative numbers
        if ((field === 'attended' || field === 'total') && parseFloat(value) < 0) return s;
        return { ...s, [field]: value };
      }
      return s;
    }));
  };

  const calculateStats = (student: Student) => {
    const att = parseFloat(student.attended);
    const tot = parseFloat(student.total);
    
    if (isNaN(att) || isNaN(tot) || tot === 0) return { percentage: 0, error: null };
    if (att > tot) return { percentage: 0, error: 'Attended cannot exceed conducted' };
    
    return { 
      percentage: (att / tot) * 100, 
      error: null 
    };
  };

  const allStats = students.map(s => calculateStats(s));
  const validStats = allStats.filter(s => s.error === null && s.percentage > 0);
  const avgPercentage = validStats.length > 0 
    ? validStats.reduce((acc, curr) => acc + curr.percentage, 0) / validStats.length 
    : 0;

  const highestAtt = validStats.length > 0 
    ? Math.max(...validStats.map(s => s.percentage)) 
    : 0;

  const hasGlobalError = allStats.some(s => s.error !== null);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] font-sans selection:bg-blue-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Bento Grid Header / Top Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {/* Main Title Card */}
          <div className="md:col-span-2 bg-white border border-[#e2e8f0] rounded-[16px] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 text-[#2563eb]">
                <Calculator size={24} strokeWidth={2.5} />
                <span className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#64748b]">AttendTrack Calculator</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight mb-2">Academic Attendance</h1>
              <p className="text-[#64748b] text-sm leading-relaxed">Track lecture percentages and manage class records with industrial precision.</p>
            </div>
            <button
              onClick={addStudent}
              className="mt-6 flex items-center justify-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-5 py-3 rounded-lg font-semibold transition-all active:scale-[0.98] w-full md:w-fit"
            >
              <Plus size={18} />
              Add Student Record
            </button>
          </div>

          {/* Average Stat Card */}
          <div className="bg-white border border-[#e2e8f0] rounded-[16px] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#64748b] mb-1">Class Average</span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-[#2563eb]">{avgPercentage.toFixed(1)}</span>
              <span className="text-xl font-bold text-slate-300">%</span>
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-[#64748b] text-[11px] font-medium">
              <Users size={12} />
              {validStats.length} valid records
            </div>
          </div>

          {/* Highest Stat Card / Status Alert */}
          <div className={hasGlobalError ? "bg-[#fef2f2] border-[#fca5a5] rounded-[16px] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)] flex flex-col justify-center" : "bg-white border border-[#e2e8f0] rounded-[16px] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center text-center"}>
            {hasGlobalError ? (
              <>
                <span className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#b91c1c] mb-2">Input Alert</span>
                <div className="flex items-start gap-2 text-[#dc2626]">
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <p className="text-xs font-semibold leading-relaxed">Validation error detected in one or more student records.</p>
                </div>
              </>
            ) : (
              <>
                <span className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#64748b] mb-1">Highest Reached</span>
                <div className="flex items-center gap-2 text-green-600">
                  <Trophy size={18} />
                  <span className="text-2xl font-bold">{highestAtt.toFixed(1)}%</span>
                </div>
                <p className="text-[11px] text-[#64748b] mt-2 font-medium">Top performing student</p>
              </>
            )}
          </div>
        </div>

        {/* Main Records Section (Bento Grid) */}
        <h3 className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#64748b] mb-4 ml-1">Student Records</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {students.map((student) => {
              const { percentage, error } = calculateStats(student);
              const isValid = student.attended !== '' && student.total !== '' && !error;
              const isShortage = percentage < 75 && isValid;

              return (
                <motion.div
                  key={student.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`bg-white border ${error ? 'border-rose-200 bg-rose-50/30' : 'border-[#e2e8f0]'} rounded-[16px] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] flex flex-col`}
                >
                  <div className="flex justify-between items-start mb-5">
                    <div className="group flex-1">
                      <span className="text-[10px] font-bold uppercase tracking-[0.05em] text-[#64748b]">Identity</span>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="bg-slate-50 p-2 rounded-lg text-slate-400 group-focus-within:text-[#2563eb] transition-colors">
                          <User size={14} />
                        </div>
                        <input
                          type="text"
                          value={student.name}
                          onChange={(e) => updateStudent(student.id, 'name', e.target.value)}
                          className="font-bold text-sm bg-transparent border-none focus:outline-none focus:ring-0 p-0 w-full"
                          placeholder="Unnamed Student"
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => removeStudent(student.id)}
                      disabled={students.length === 1}
                      className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all disabled:opacity-0"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-xl p-3">
                      <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#64748b] block mb-1">Conducted</span>
                      <div className="flex items-center gap-2">
                        <BookOpen size={14} className="text-[#64748b]" />
                        <input
                          type="number"
                          value={student.total}
                          onChange={(e) => updateStudent(student.id, 'total', e.target.value)}
                          className="bg-transparent font-bold text-sm focus:outline-none w-full font-mono"
                          placeholder="0"
                        />
                      </div>
                    </div>
                    <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-xl p-3">
                      <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#64748b] block mb-1">Attended</span>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-[#64748b]" />
                        <input
                          type="number"
                          value={student.attended}
                          onChange={(e) => updateStudent(student.id, 'attended', e.target.value)}
                          className="bg-transparent font-bold text-sm focus:outline-none w-full font-mono"
                          placeholder="0"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto pt-4 border-t border-[#f1f5f9]">
                    {error ? (
                      <div className="flex items-center gap-2 text-[#dc2626] py-1">
                        <AlertCircle size={14} />
                        <span className="text-[11px] font-semibold">{error}</span>
                      </div>
                    ) : isValid ? (
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#64748b]">Calculation</span>
                          <div className="flex items-baseline gap-1 mt-0.5">
                            <span className={`text-2xl font-extrabold ${isShortage ? 'text-amber-500' : 'text-[#2563eb]'}`}>
                              {percentage.toFixed(1)}
                            </span>
                            <span className="text-xs font-bold text-slate-300">%</span>
                          </div>
                        </div>
                        <div className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${isShortage ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                          {percentage >= 75 ? 'Optimal' : 'Shortage'}
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-slate-400 italic text-[11px] py-1.5">
                        <Hash size={14} />
                        Awaiting data...
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
      
      <footer className="mt-16 text-center">
        <div className="inline-flex items-center gap-4 bg-white border border-[#e2e8f0] px-6 py-3 rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
           <span className="text-[11px] font-bold uppercase tracking-widest text-[#64748b]">System Status</span>
           <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
           <span className="text-[11px] font-medium text-[#0f172a]">CALC_V1.4 OPERATIONAL</span>
        </div>
      </footer>
    </div>
  );
}
