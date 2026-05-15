/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  ChevronRight, 
  LayoutDashboard, 
  Map as MapIcon, 
  FileText, 
  Users, 
  MessageSquare, 
  Bell, 
  Search, 
  MoreVertical, 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  HardHat,
  ShieldCheck,
  Briefcase,
  TrendingUp,
  DollarSign,
  Download,
  Filter,
  LogOut,
  MapPin,
  Menu,
  X
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  BarChart, 
  Bar, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Utility for Tailwind class merging */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- CONSTANTS & DATA ---

enum UserRole {
  ADMIN = 'ADMIN',
  ENGINEER = 'ENGINEER',
  CONTRACTOR = 'CONTRACTOR'
}

interface Project {
  id: string;
  name: string;
  category: string;
  location: string;
  budget: number; // in Billion EGP
  completionRate: number; // Percentage
  remainingWorks: number; // in Billion EGP
  details?: string;
  pmoLead: string;
  status: 'Healthy' | 'Slow' | 'Critical';
  teamSize: number;
}

const ECG_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'New Alamein Towers',
    category: 'High-Rise Towers',
    location: 'New Alamein',
    budget: 73.5,
    completionRate: 79.8,
    remainingWorks: 27.5,
    details: '15 Towers, Plot LD00 to LD08',
    pmoLead: 'M. Ahmed',
    status: 'Healthy',
    teamSize: 48
  },
  {
    id: '2',
    name: 'Latin District – New Alamein',
    category: 'Urban Residential',
    location: 'New Alamein',
    budget: 40,
    completionRate: 76.4,
    remainingWorks: 19,
    details: '404 Acres, 10,316 Units',
    pmoLead: 'S. Hassan',
    status: 'Healthy',
    teamSize: 21
  },
  {
    id: '3',
    name: 'The Heritage City – Old City',
    category: 'Heritage Urban',
    location: 'Old City',
    budget: 11.4,
    completionRate: 78,
    remainingWorks: 5.1,
    details: 'Area: 1,091,500 sqm',
    pmoLead: 'N. Youssef',
    status: 'Healthy',
    teamSize: 8
  },
  {
    id: '4',
    name: 'AASTMT Alamein Campus',
    category: 'Educational',
    location: 'New Alamein',
    budget: 4,
    completionRate: 97,
    remainingWorks: 0.15,
    details: 'Area: 280,000 sqm',
    pmoLead: 'R. Mostafa',
    status: 'Healthy',
    teamSize: 5
  },
  {
    id: '5',
    name: 'Marassi',
    category: 'Leisure & Residential',
    location: 'North Coast',
    budget: 8.2,
    completionRate: 99,
    remainingWorks: 0.08,
    pmoLead: 'Z. Kamal',
    status: 'Healthy',
    teamSize: 55
  },
  {
    id: '6',
    name: 'Katameya Coast',
    category: 'Residential',
    location: 'North Coast',
    budget: 4.2,
    completionRate: 70.7,
    remainingWorks: 1.26,
    pmoLead: 'H. Ezzat',
    status: 'Slow',
    teamSize: 13
  },
  {
    id: '7',
    name: 'Hacienda Waters',
    category: 'Coastal Development',
    location: 'North Coast',
    budget: 15,
    completionRate: 2,
    remainingWorks: 13,
    pmoLead: 'E. Said',
    status: 'Healthy',
    teamSize: 7
  },
  {
    id: '8',
    name: 'Silver Sands',
    category: 'Coastal Residential',
    location: 'North Coast',
    budget: 40,
    completionRate: 76,
    remainingWorks: 1.6,
    pmoLead: 'K. Mahmoud',
    status: 'Healthy',
    teamSize: 19
  }
];

const ANALYTICS_DATA = [
  { month: 'Jan', progress: 45, budget: 12 },
  { month: 'Feb', progress: 52, budget: 15 },
  { month: 'Mar', progress: 48, budget: 18 },
  { month: 'Apr', progress: 61, budget: 22 },
  { month: 'May', progress: 72, budget: 28 },
  { month: 'Jun', progress: 79.8, budget: 35 },
];

const FEED_SYSTEM = [
  { id: 1, type: 'observation', user: 'ECG Engineer', project: 'Alamein Towers', text: 'Re-bar structural inspection required for Tower 03 L24.', time: '2h ago', status: 'Pending' },
  { id: 2, type: 'implementation', user: 'Contractor – Redcon', project: 'Latin District', text: 'Floor finishing samples uploaded for approval.', time: '4h ago', status: 'In Review' },
  { id: 3, type: 'alert', user: 'System', project: 'Katameya Coast', text: 'Schedule delay detected in sector B phase 2.', time: '1d ago', status: 'Caution' },
  { id: 4, type: 'closed', user: 'Consultant Lead', project: 'AASTMT', text: 'Site drainage technical submittal approved.', time: '2d ago', status: 'Closed' }
];

// --- COMPONENTS ---

const Badge = ({ children, variant = 'default' }: { children: React.ReactNode, variant?: 'default' | 'success' | 'warning' | 'error' | 'outline' }) => {
  const styles = {
    default: 'bg-ecg-accent/10 text-ecg-accent',
    success: 'bg-emerald-100 text-emerald-700',
    warning: 'bg-amber-100 text-amber-700',
    error: 'bg-red-100 text-red-700',
    outline: 'border border-ecg-slate/20 text-ecg-slate'
  };
  return (
    <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider', styles[variant])}>
      {children}
    </span>
  );
};

const SectionHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-6">
    <h2 className="text-2xl font-display font-medium text-ecg-charcoal tracking-tight lowercase first-letter:uppercase">{title}</h2>
    {subtitle && <p className="text-sm text-ecg-slate/60 mt-1">{subtitle}</p>}
  </div>
);

// --- MAIN UI ---

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserRole>(UserRole.ADMIN);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const stats = useMemo(() => ({
    totalProjects: ECG_PROJECTS.length,
    activeProjects: ECG_PROJECTS.filter(p => p.status === 'Healthy').length,
    totalBudget: ECG_PROJECTS.reduce((acc, p) => acc + p.budget, 0).toFixed(1),
    avgProgress: (ECG_PROJECTS.reduce((acc, p) => acc + p.completionRate, 0) / ECG_PROJECTS.length).toFixed(1)
  }), []);

  const renderMap = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader title="Regional Strategic Map" subtitle="Geospatial distribution of North Coast mega-projects" />
      
      <div className="relative w-full aspect-[21/9] bg-white border border-ecg-slate/10 rounded-3xl overflow-hidden architectural-grid shadow-inner">
        {/* Stylized Coast Line */}
        <svg viewBox="0 0 1000 400" className="absolute inset-0 w-full h-full">
          <path 
            d="M0,150 Q150,140 300,160 T600,140 T1000,150 L1000,0 L0,0 Z" 
            fill="#eff6ff" 
            stroke="#dbeafe" 
            strokeWidth="2"
          />
          <text x="50" y="80" className="text-[10px] font-bold fill-blue-300 uppercase tracking-[1em]">Mediterranean Sea</text>
          
          {/* Project Pins */}
          {ECG_PROJECTS.map((p, i) => {
            // Pseudo-random but consistent positions for the demo
            const x = 100 + (parseInt(p.id) * 110) % 800;
            const y = 160 + (Math.sin(parseInt(p.id)) * 20);
            return (
              <g 
                key={p.id} 
                className="cursor-pointer group"
                onClick={() => { setSelectedProject(p); setActiveTab('project-details'); }}
              >
                <motion.circle 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  cx={x} cy={y} r="6" 
                  className={cn(
                    "transition-all duration-300",
                    p.status === 'Healthy' ? "fill-ecg-accent" : "fill-amber-500"
                  )} 
                />
                <circle cx={x} cy={y} r="12" className="fill-ecg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity animate-ping" />
                <foreignObject x={x + 15} y={y - 20} width="150" height="40">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white border border-ecg-slate/10 px-2 py-1 rounded shadow-sm">
                    <p className="text-[10px] font-bold text-ecg-charcoal truncate">{p.name}</p>
                    <p className="text-[8px] text-ecg-slate/40 uppercase tracking-tighter">{p.category}</p>
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-8 left-8 p-6 bg-white/80 backdrop-blur-md border border-ecg-slate/10 rounded-2xl space-y-3">
          <p className="text-[10px] font-bold text-ecg-slate/40 uppercase tracking-widest mb-2">Pin Legend</p>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-ecg-accent" />
            <span className="text-[11px] font-semibold text-ecg-slate">On Schedule</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-[11px] font-semibold text-ecg-slate">In Review</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { l: 'Primary Hubs', v: '03', d: 'New Alamein, Ras El Hekma, Alexandria' },
          { l: 'Total Area', v: '1.4M sqm', d: 'Construction footprint supervised' },
          { l: 'Digital Twin Status', v: 'Synced', d: '92% BIM coverage established' }
        ].map((card, i) => (
          <div key={i} className="p-6 bg-white border border-ecg-slate/10 rounded-2xl shadow-sm">
            <p className="text-[10px] font-bold text-ecg-slate/30 uppercase tracking-widest">{card.l}</p>
            <p className="text-2xl font-display font-bold text-ecg-charcoal mt-1 tracking-tight">{card.v}</p>
            <p className="text-xs text-ecg-slate/60 mt-2">{card.d}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDocuments = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <SectionHeader title="Engineering Document Hub" subtitle="Central technical repository for active site coordination" />
        <div className="flex gap-4 mb-6">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ecg-slate/30" size={14} />
              <input type="text" placeholder="Search files..." className="pl-10 pr-4 py-2 border border-ecg-slate/10 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-ecg-accent/20" />
           </div>
           <button className="flex items-center gap-2 px-4 py-2 bg-ecg-charcoal text-white rounded-lg text-xs font-bold uppercase tracking-widest">
             <Download size={14} /> Batch Export
           </button>
        </div>
      </div>

      <div className="bg-white border border-ecg-slate/10 rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-ecg-surface/50 border-b border-ecg-slate/5">
              <th className="px-8 py-4 text-[10px] font-bold text-ecg-slate/30 uppercase tracking-[0.2em]">Ref ID</th>
              <th className="px-8 py-4 text-[10px] font-bold text-ecg-slate/30 uppercase tracking-[0.2em]">Entity</th>
              <th className="px-8 py-4 text-[10px] font-bold text-ecg-slate/30 uppercase tracking-[0.2em]">Project Hub</th>
              <th className="px-8 py-4 text-[10px] font-bold text-ecg-slate/30 uppercase tracking-[0.2em]">Issue Date</th>
              <th className="px-8 py-4 text-[10px] font-bold text-ecg-slate/30 uppercase tracking-[0.2em]">Security</th>
              <th className="px-8 py-4 text-[10px] font-bold text-ecg-slate/30 uppercase tracking-[0.2em]">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ecg-slate/5">
            {[
              { id: 'DWG-0012', name: 'Structural_T01_S_Rev03.pdf', project: 'Alamein Towers', date: 'May 12, 2026', security: 'Restricted' },
              { id: 'BOQ-4421', name: 'BoQ_Main_Contract_Final.xlsx', project: 'Latin District', date: 'May 08, 2026', security: 'Director Only' },
              { id: 'SUB-9982', name: 'MEP_Ducting_Submittal.pdf', project: 'Heritage City', date: 'May 14, 2026', security: 'Standard' },
              { id: 'REP-0032', name: 'HSE_Weekly_Audit_W2.pdf', project: 'Silver Sands', date: 'May 15, 2026', security: 'Standard' },
              { id: 'CNTR-881', name: 'Executed_Contract_V2.pdf', project: 'Marassi', date: 'Mar 12, 2026', security: 'Legal Unit' },
            ].map((doc, i) => (
              <tr key={i} className="group hover:bg-ecg-surface/30 transition-colors">
                <td className="px-8 py-6 text-xs font-mono text-ecg-slate/40">{doc.id}</td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-ecg-accent/5 rounded-lg text-ecg-accent">
                      <FileText size={16} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-ecg-charcoal">{doc.name}</p>
                      <p className="text-[10px] text-ecg-slate/40 uppercase font-semibold">Technical Draft</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6 text-sm text-ecg-slate/60">{doc.project}</td>
                <td className="px-8 py-6 text-sm text-ecg-slate/60">{doc.date}</td>
                <td className="px-8 py-6"><Badge variant="outline">{doc.security}</Badge></td>
                <td className="px-8 py-6">
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-white border border-transparent hover:border-ecg-slate/10 rounded-lg transition-all text-ecg-slate/30 hover:text-ecg-accent">
                      <Download size={16} />
                    </button>
                    <button className="p-2 hover:bg-white border border-transparent hover:border-ecg-slate/10 rounded-lg transition-all text-ecg-slate/30 hover:text-ecg-accent">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Projects', value: stats.totalProjects, icon: Building2, trend: '+2 this quarter' },
          { label: 'Active Sites', value: stats.activeProjects, icon: HardHat, trend: '94% uptime' },
          { label: 'Total Value', value: `${stats.totalBudget}B`, icon: DollarSign, trend: 'EGP Portfolio' },
          { label: 'Avg Completion', value: `${stats.avgProgress}%`, icon: TrendingUp, trend: '+4.2% since May' }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 bg-white border border-ecg-slate/10 rounded-2xl group hover:border-ecg-accent/40 transition-all shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-ecg-surface rounded-lg group-hover:bg-ecg-accent/10 transition-colors">
                <stat.icon size={20} className="text-ecg-slate group-hover:text-ecg-accent" />
              </div>
              <span className="text-[10px] font-bold text-green-600 uppercase tracking-tighter">{stat.trend}</span>
            </div>
            <p className="text-xs font-semibold text-ecg-slate/50 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-3xl font-mono font-bold text-ecg-charcoal mt-1 tracking-tight">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress Chart */}
        <div className="lg:col-span-2 p-8 bg-white border border-ecg-slate/10 rounded-2xl shadow-sm">
          <SectionHeader title="Engineering Productivity" subtitle="Projected vs Actual completion rates across core hubs" />
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_DATA}>
                <defs>
                  <linearGradient id="colorProg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#3B82F6', strokeWidth: 2 }}
                />
                <Area type="monotone" dataKey="progress" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorProg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Health / Alerts */}
        <div className="p-8 bg-white border border-ecg-slate/10 rounded-2xl shadow-sm">
          <SectionHeader title="Operation Alerts" />
          <div className="space-y-4">
            {FEED_SYSTEM.map((msg) => (
              <div key={msg.id} className="flex gap-4 p-4 rounded-xl hover:bg-ecg-surface border border-transparent hover:border-ecg-slate/5 transition-all">
                <div className={cn(
                  "mt-1 p-2 rounded-full",
                  msg.type === 'alert' ? "bg-red-50 text-red-500" : 
                  msg.type === 'observation' ? "bg-blue-50 text-blue-500" : "bg-green-50 text-green-500"
                )}>
                  {msg.type === 'alert' ? <AlertCircle size={16} /> : 
                   msg.type === 'closed' ? <CheckCircle2 size={16} /> : <MessageSquare size={16} />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-ecg-charcoal">{msg.user}</p>
                    <span className="text-[10px] text-ecg-slate/40">•</span>
                    <p className="text-[10px] font-medium text-ecg-slate/40 mt-0.5">{msg.time}</p>
                  </div>
                  <p className="text-xs font-medium text-ecg-slate/40 underline decoration-ecg-slate/20 underline-offset-2 mt-1 truncate max-w-[150px]">{msg.project}</p>
                  <p className="text-sm text-ecg-slate mt-1 leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 text-xs font-bold text-ecg-accent uppercase tracking-widest bg-ecg-accent/5 rounded-xl transition-all hover:bg-ecg-accent hover:text-white">
            View All Activity
          </button>
        </div>
      </div>

      {/* Project Cards Grid */}
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <SectionHeader title="North Coast Portfolio" subtitle="Mega-projects currently under ECG supervision" />
          <div className="flex gap-2">
            <button className="p-2 border border-ecg-slate/10 rounded-lg hover:bg-white transition-colors">
              <Filter size={18} />
            </button>
            <button className="px-4 py-2 bg-white border border-ecg-slate/10 rounded-lg text-sm font-medium hover:bg-ecg-surface transition-colors">
              Export CAD
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {ECG_PROJECTS.map((project, i) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => { setSelectedProject(project); setActiveTab('project-details'); }}
              className="p-6 bg-white border border-ecg-slate/10 rounded-2xl cursor-pointer group hover:border-ecg-accent/30 hover:shadow-xl hover:shadow-ecg-accent/5 transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <Badge variant={project.status === 'Healthy' ? 'success' : 'warning'}>{project.status}</Badge>
                <button className="p-1 hover:bg-ecg-surface rounded"><MoreVertical size={14} /></button>
              </div>
              <h4 className="text-lg font-display font-bold text-ecg-charcoal leading-tight group-hover:text-ecg-accent transition-colors">
                {project.name}
              </h4>
              <div className="flex items-center gap-2 mt-2 text-ecg-slate/40">
                <MapPin size={12} />
                <span className="text-[10px] font-semibold uppercase tracking-tighter">{project.location}</span>
              </div>

              {/* Progress Bar */}
              <div className="mt-8 space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-bold text-ecg-slate/30 uppercase tracking-widest">Progress</span>
                  <span className="text-sm font-mono font-bold text-ecg-charcoal">{project.completionRate}%</span>
                </div>
                <div className="h-1.5 w-full bg-ecg-surface rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${project.completionRate}%` }}
                    className={cn(
                      "h-full rounded-full",
                      project.completionRate > 90 ? "bg-emerald-500" : "bg-ecg-accent"
                    )}
                  />
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-ecg-slate/5 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[9px] font-bold text-ecg-slate/30 uppercase tracking-tighter">Budget</p>
                  <p className="text-sm font-mono font-medium text-ecg-slate">{project.budget}B</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-ecg-slate/30 uppercase tracking-tighter">Remaining</p>
                  <p className="text-sm font-mono font-medium text-ecg-slate">{project.remainingWorks}B</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProjectDetails = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
      {selectedProject ? (
        <div className="space-y-8">
          {/* Project Header */}
          <div className="bg-white border border-ecg-slate/10 p-10 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-ecg-accent/5 -skew-x-12 translate-x-20" />
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-8">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <button 
                    onClick={() => setActiveTab('overview')}
                    className="p-2 hover:bg-ecg-surface rounded-xl transition-colors"
                  >
                    <Menu size={18} />
                  </button>
                  <div className="flex flex-col">
                    <h1 className="text-4xl font-display font-bold text-ecg-charcoal tracking-tight lowercase first-letter:uppercase">
                      {selectedProject.name}
                    </h1>
                    <div className="flex items-center gap-4 mt-2">
                      <p className="text-sm font-semibold text-ecg-accent uppercase tracking-widest">{selectedProject.category}</p>
                      <span className="text-ecg-slate/20">|</span>
                      <p className="text-sm text-ecg-slate/60 flex items-center gap-2"><MapPin size={14} /> {selectedProject.location}</p>
                    </div>
                  </div>
                </div>
                <p className="text-base text-ecg-slate leading-relaxed max-w-xl">
                  {selectedProject.details || "Enterprise-grade engineering supervision and project management for the Egyptian North Coast's transformation."}
                </p>
              </div>
              <div className="flex flex-col items-end gap-4 min-w-[200px]">
                <div className="text-right">
                  <p className="text-[10px] font-bold text-ecg-slate/30 uppercase tracking-widest">Global Status</p>
                  <p className="text-3xl font-display font-bold text-emerald-500">Operational</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-6 py-2.5 bg-ecg-charcoal text-white rounded-xl text-sm font-bold tracking-wide hover:bg-black transition-colors">
                    Upload RFI
                  </button>
                  <button className="p-2.5 border border-ecg-slate/10 rounded-xl hover:bg-ecg-surface transition-colors">
                    <Download size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Metrics Row */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
              {[
                { label: 'Completion', val: `${selectedProject.completionRate}%` },
                { label: 'Total Budget', val: `${selectedProject.budget}B EGP` },
                { label: 'Remaining', val: `${selectedProject.remainingWorks}B EGP` },
                { label: 'Invoices Paid', val: '64.2%' }
              ].map((m, i) => (
                <div key={i}>
                  <p className="text-[10px] font-bold text-ecg-slate/30 uppercase tracking-widest">{m.label}</p>
                  <p className="text-2xl font-mono font-bold text-ecg-charcoal mt-1">{m.val}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Col: Documents & Communication */}
            <div className="lg:col-span-2 space-y-8">
              {/* Communication Loop */}
              <div className="p-8 bg-white border border-ecg-slate/10 rounded-2xl shadow-sm">
                <div className="flex justify-between items-center mb-8">
                  <SectionHeader title="Consultant-Contractor Loop" subtitle="Closed-circuit technical implementation flow" />
                  <button className="px-4 py-2 bg-ecg-accent/5 text-ecg-accent text-[10px] font-bold uppercase tracking-widest rounded-lg hover:bg-ecg-accent hover:text-white transition-all">
                    Initiate Observation
                  </button>
                </div>
                
                <div className="space-y-4">
                  {[
                    { title: 'Sub-structure Reinforcement', owner: 'Lead Architect', status: 'Pending', priority: 'High', date: 'May 12, 2026' },
                    { title: 'HVAC Ducting Layout', owner: 'MEP Engineer', status: 'Implemented', priority: 'Normal', date: 'May 10, 2026' },
                    { title: 'Facade Glazing Proof', owner: 'Redcon Contract Lead', status: 'In Review', priority: 'Urgent', date: 'May 14, 2026' }
                  ].map((task, i) => (
                    <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-2xl border border-ecg-slate/5 bg-ecg-surface/30 hover:bg-white hover:shadow-md transition-all">
                      <div className="flex gap-4">
                        <div className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center border",
                          task.status === 'Implemented' ? "bg-green-50 border-green-100 text-green-600" : 
                          task.status === 'In Review' ? "bg-amber-50 border-amber-100 text-amber-600" : "bg-ecg-slate/5 border-ecg-slate/10 text-ecg-slate"
                        )}>
                          {task.status === 'Implemented' ? <CheckCircle2 size={24} /> : 
                           task.status === 'In Review' ? <Clock size={24} /> : <AlertCircle size={24} />}
                        </div>
                        <div className="space-y-1">
                          <h5 className="font-bold text-ecg-charcoal">{task.title}</h5>
                          <div className="flex items-center gap-3">
                            <p className="text-[10px] font-bold text-ecg-slate/40 uppercase tracking-widest">{task.owner}</p>
                            <span className="text-ecg-slate/10 text-[8px]">•</span>
                            <p className="text-[10px] text-ecg-slate/30">{task.date}</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 md:mt-0 flex items-center gap-4">
                        <Badge variant={task.priority === 'Urgent' ? 'error' : task.priority === 'High' ? 'warning' : 'outline'}>
                          {task.priority}
                        </Badge>
                        <div className="h-8 w-px bg-ecg-slate/5 hidden md:block" />
                        <button className="text-xs font-bold text-ecg-accent uppercase tracking-widest hover:underline underline-offset-4">
                          Actions
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* PDF Documents Table */}
              <div className="p-8 bg-white border border-ecg-slate/10 rounded-2xl shadow-sm">
                <SectionHeader title="Engineering Data Repository" subtitle="Centralized access to approved drawings, BoQs, and reports" />
                <div className="overflow-x-auto mt-6">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-ecg-slate/5">
                        <th className="pb-4 text-[10px] font-bold text-ecg-slate/30 uppercase tracking-[0.2em]">Document Name</th>
                        <th className="pb-4 text-[10px] font-bold text-ecg-slate/30 uppercase tracking-[0.2em]">Category</th>
                        <th className="pb-4 text-[10px] font-bold text-ecg-slate/30 uppercase tracking-[0.2em]">Size</th>
                        <th className="pb-4 text-[10px] font-bold text-ecg-slate/30 uppercase tracking-[0.2em]">Approved By</th>
                        <th className="pb-4 text-[10px] font-bold text-ecg-slate/30 uppercase tracking-[0.2em]">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ecg-slate/5">
                      {[
                        { name: 'Structural_T01_S_Rev03.pdf', cat: 'PDF Drawings', size: '42.1 MB', lead: 'H. Farag' },
                        { name: 'Landscape_Lighting_Plan.pdf', cat: 'Technical Submittal', size: '12.4 MB', lead: 'S. Nabil' },
                        { name: 'BoQ_Main_Contract_Final.xlsx', cat: 'BoQs', size: '4.8 MB', lead: 'Cost Unit' },
                        { name: 'HSE_Weekly_Audit_May-W2.pdf', cat: 'Site Reports', size: '8.9 MB', lead: 'Safety Dir' }
                      ].map((doc, i) => (
                        <tr key={i} className="group hover:bg-ecg-surface transition-colors">
                          <td className="py-4 text-sm font-medium text-ecg-charcoal flex items-center gap-3">
                            <FileText size={16} className="text-ecg-slate/20" />
                            {doc.name}
                          </td>
                          <td className="py-4"><Badge variant="outline">{doc.cat}</Badge></td>
                          <td className="py-4 text-sm text-ecg-slate/40">{doc.size}</td>
                          <td className="py-4 text-sm text-ecg-slate font-medium">{doc.lead}</td>
                          <td className="py-4">
                            <button className="p-2 hover:bg-white rounded-lg text-ecg-slate/40 hover:text-ecg-accent transition-all">
                              <Download size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Col: Team & Map */}
            <div className="space-y-8">
              {/* Site Map Section */}
              <div className="p-8 bg-white border border-ecg-slate/10 rounded-2xl shadow-sm h-[400px] relative overflow-hidden architectural-grid">
                <div className="absolute inset-0 bg-ecg-accent/5" />
                <div className="relative z-10 flex flex-col h-full">
                  <SectionHeader title="Geospatial Hub" subtitle="Real-time site coordination" />
                  <div className="mt-auto p-6 bg-white border border-ecg-slate/10 rounded-2xl text-center">
                    <MapIcon size={32} className="mx-auto text-ecg-accent/30 mb-2" />
                    <p className="text-sm font-bold text-ecg-charcoal uppercase tracking-widest">Interactive GIS</p>
                    <p className="text-xs text-ecg-slate/60 mt-1">Satellite overlay not enabled for preview mode.</p>
                  </div>
                </div>
              </div>

              {/* Project Lead */}
              <div className="p-8 bg-ecg-charcoal text-white rounded-2xl shadow-xl shadow-ecg-charcoal/20">
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">PMO Liaison</p>
                <div className="flex items-center gap-4 mt-6">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-2xl font-bold font-display uppercase tracking-widest">
                    {selectedProject.pmoLead.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h6 className="text-xl font-display font-bold leading-none">{selectedProject.pmoLead}</h6>
                    <p className="text-xs text-white/40 mt-1 uppercase font-bold tracking-widest">Unit Lead – Coastal</p>
                  </div>
                </div>
                <button className="w-full mt-8 py-4 bg-white/10 hover:bg-white/20 transition-all rounded-xl text-xs font-bold uppercase tracking-widest">
                  Secure Direct Comms
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="h-[60vh] flex flex-col items-center justify-center text-ecg-slate/30">
          <Building2 size={64} className="mb-4 animate-pulse" />
          <p className="text-sm font-bold uppercase tracking-[0.2em]">Select a Project to View Metrics</p>
        </div>
      )}
    </div>
  );

  const navItems = [
    { id: 'overview', label: 'E-Dashboard', icon: LayoutDashboard },
    { id: 'portfolio', label: 'PMO Portfolio', icon: Building2 },
    { id: 'map', label: 'Regional Map', icon: MapIcon },
    { id: 'documents', label: 'Document Center', icon: FileText },
    { id: 'engineering', label: 'ECG Engineering', icon: ShieldCheck },
    { id: 'operations', label: 'Field Operations', icon: HardHat },
  ];

  return (
    <div className="min-h-screen bg-ecg-surface flex overflow-hidden">
      {/* SIDEBAR */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="bg-ecg-charcoal text-white border-r border-white/5 flex flex-col z-50 sticky top-0 h-screen"
      >
        <div className="p-8 flex items-center justify-between">
          {isSidebarOpen ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col">
              <span className="text-xl font-bold tracking-tighter text-white">ECG <span className="font-light text-white/40">| PMO</span></span>
              <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-white/50 mt-1">North Coast Operations</span>
            </motion.div>
          ) : (
            <div className="w-full flex justify-center">
              <Building2 className="text-ecg-accent" />
            </div>
          )}
        </div>

        <nav className="flex-1 mt-6 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3.5 transition-all duration-300 group",
                activeTab === item.id 
                  ? "bg-white/10 text-white border-l-4 border-ecg-accent" 
                  : "text-white/40 hover:text-white hover:bg-white/5 border-l-4 border-transparent"
              )}
            >
              <item.icon size={20} className={cn(activeTab === item.id ? "text-white" : "group-hover:text-white transition-colors")} />
              {isSidebarOpen && <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 space-y-2">
          {isSidebarOpen && (
            <div className="p-4 bg-white/5 rounded-2xl mb-4 border border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center text-green-500">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Role Validation</p>
                  <p className="text-[10px] font-bold text-white">{currentUser}</p>
                </div>
              </div>
            </div>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-3 text-white/20 hover:text-white transition-colors border border-white/5 rounded-xl"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <button className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-white/20 hover:text-red-400 hover:bg-red-500/5 transition-all group">
            <LogOut size={20} />
            {isSidebarOpen && <span className="text-xs font-bold uppercase tracking-widest">Access Termination</span>}
          </button>
        </div>
      </motion.aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col overflow-y-auto architectural-grid relative">
        {/* TOPBAR */}
        <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6 max-w-xl w-full">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ecg-slate/30" size={16} />
              <input 
                type="text" 
                placeholder="Search drawings, project IDs, or PMO leads..." 
                className="w-full pl-12 pr-4 py-2.5 bg-ecg-surface border border-ecg-slate/5 rounded-xl text-sm placeholder:text-ecg-slate/30 focus:outline-none focus:ring-1 focus:ring-ecg-accent/20 transition-all font-medium"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col items-end mr-4">
              <p className="text-[10px] font-bold text-ecg-slate/30 uppercase tracking-[0.2em]">Operational Access</p>
              <select 
                value={currentUser}
                onChange={(e) => setCurrentUser(e.target.value as UserRole)}
                className="bg-transparent text-sm font-bold text-ecg-charcoal focus:outline-none cursor-pointer hover:text-ecg-accent transition-colors"
              >
                <option value={UserRole.ADMIN}>Project Director (Root)</option>
                <option value={UserRole.ENGINEER}>ECG Site Engineer</option>
                <option value={UserRole.CONTRACTOR}>Lead Contractor</option>
              </select>
            </div>
            
            <button className="relative p-2.5 bg-white border border-ecg-slate/5 rounded-xl hover:bg-ecg-surface transition-all text-ecg-slate/60 hover:text-ecg-accent group">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white group-hover:animate-ping" />
            </button>
            
            <div className="h-10 w-px bg-ecg-slate/5" />
            
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-ecg-charcoal text-white flex items-center justify-center text-sm font-display font-bold">
                AF
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-bold text-ecg-charcoal leading-none">A. Farag</p>
                <p className="text-[9px] font-bold text-ecg-slate/40 uppercase tracking-widest mt-1">PMO Director</p>
              </div>
            </div>
          </div>
        </header>

        {/* VIEW PORT */}
        <div className="p-8 max-w-[1600px] mx-auto w-full">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
              >
                {renderDashboard()}
              </motion.div>
            )}
            {activeTab === 'project-details' && (
              <motion.div 
                key="project-details"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                {renderProjectDetails()}
              </motion.div>
            )}
            {activeTab === 'map' && (
              <motion.div 
                key="map-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
              >
                {renderMap()}
              </motion.div>
            )}
            {activeTab === 'documents' && (
              <motion.div 
                key="docs-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
              >
                {renderDocuments()}
              </motion.div>
            )}
            {['portfolio', 'engineering', 'operations'].includes(activeTab) && (
              <motion.div 
                key="fallback"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-[60vh] flex flex-col items-center justify-center text-ecg-slate/20"
              >
                <LayoutDashboard size={80} className="mb-4 opacity-5" />
                <h3 className="text-2xl font-display font-bold uppercase tracking-[0.4em]">{activeTab} View</h3>
                <p className="text-sm font-semibold uppercase mt-2 tracking-widest">Module under scheduled maintenance</p>
                <button 
                  onClick={() => setActiveTab('overview')}
                  className="mt-8 px-6 py-2.5 bg-ecg-charcoal text-white rounded-xl text-xs font-bold uppercase tracking-widest"
                >
                  Return to Dashboard
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* FOOTER */}
        <footer className="mt-auto py-10 px-8 border-t border-ecg-slate/5 bg-white/30 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <span className="text-2xl font-display font-black tracking-tighter text-ecg-charcoal/20">ECG</span>
              <div className="h-6 w-px bg-ecg-slate/10" />
              <p className="text-[10px] font-bold text-ecg-slate/40 uppercase tracking-widest leading-none">
                Engineering Consultants Group <br/>
                <span className="text-[8px] opacity-60">Internal Management System v4.2.0</span>
              </p>
            </div>
            <div className="flex gap-8">
              {['Terms of Service', 'Architecture Standards', 'Support Hub'].map((link) => (
                <a key={link} href="#" className="text-[10px] font-bold text-ecg-slate/40 uppercase tracking-widest hover:text-ecg-accent transition-colors">
                  {link}
                </a>
              ))}
            </div>
            <p className="text-[10px] font-bold text-ecg-slate/30 uppercase tracking-[0.2em]">&copy; 2026 ECG Group. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
