import { useState, useRef } from 'react';
import {
  BarChart, Bar, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area, ComposedChart
} from 'recharts';
import { 
  TrendingUp, TrendingDown, DollarSign, Package, Globe, Cpu, 
  BarChart3, Activity, ShieldCheck, Zap,
  ArrowUpRight, ArrowDownRight, Bell, User, LayoutDashboard,
  Wallet, Network, Ship, Camera, Check
} from 'lucide-react';
import { cn } from './lib/utils';
import { domToBlob } from 'modern-screenshot';

// --- 数据准备 (基于 OCR 内容) ---

const financialData = [
  { year: '2023', revenue: 6023.1, profit: 300.4, cash: 1697.2 },
  { year: '2024', revenue: 7771.0, profit: 402.5, cash: 1334.5 },
  { year: '2025', revenue: 8039.6, profit: 326.2, cash: 591.3 }, // 单位：亿人民币
];

const quarterlyPerformance = [
  { name: '第一季度', revenue: 1703.6, profit: 91.5 },
  { name: '第二季度', revenue: 2009.2, profit: 63.5 }, // 行业价格战低谷
  { name: '第三季度', revenue: 1949.8, profit: 78.2 },
  { name: '第四季度', revenue: 2376.9, profit: 92.8 },
];

const segmentData = [
  { name: '汽车及相关产品', value: 6483.9, color: '#3b82f6' },
  { name: '手机部件及组装', value: 1551.8, color: '#10b981' },
];

const exportData = [
  { region: '拉美 (巴西等)', value: 45, growth: 220 },
  { region: '欧洲', value: 25, growth: 268 },
  { region: '东南亚 (泰国等)', value: 35, growth: 180 },
];

const techInvestment = [
  { year: '2021', value: 106 },
  { year: '2022', value: 202 },
  { year: '2023', value: 395 },
  { year: '2024', value: 542 },
  { year: '2025', value: 634 }, // 研发投入趋势
];

// --- 通用 UI 组件 ---

const StatCard = ({ title, value, subtext, trend, trendValue, icon: Icon }: any) => (
  <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col justify-between">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-primary/5 rounded-lg">
        <Icon className="text-primary" size={20} />
      </div>
      {trend && (
        <div className={cn("flex items-center text-xs font-bold px-2 py-1 rounded-full", 
          trend === 'up' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700")}>
          {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {trendValue}
        </div>
      )}
    </div>
    <div>
      <h3 className="text-secondary-foreground text-sm font-medium mb-1">{title}</h3>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-secondary-foreground mt-2">{subtext}</p>
    </div>
  </div>
);

const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-6">
    <h2 className="text-xl font-bold text-foreground tracking-tight">{title}</h2>
    {subtitle && <p className="text-sm text-secondary-foreground">{subtitle}</p>}
  </div>
);

// --- 页面视图组件 ---

const OverviewView = () => (
  <div className="animate-fade-in">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      <StatCard title="营业收入" value="¥8039.6亿" subtext="创历史新高" trend="up" trendValue="+3.46%" icon={DollarSign} />
      <StatCard title="归母净利润" value="¥326.2亿" subtext="主动让利策略" trend="down" trendValue="-18.97%" icon={TrendingDown} />
      <StatCard title="全球销量" value="460.2万辆" subtext="连续四年全球新能源第一" trend="up" trendValue="+6.94%" icon={Package} />
      <StatCard title="海外销量" value="105.0万辆" subtext="出口增速行业第一" trend="up" trendValue="140%" icon={Globe} />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
      <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
        <SectionHeader title="营收与利润趋势 (2023-2025)" subtitle="单位：亿人民币" />
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={financialData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
              <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} cursor={{fill: '#f9fafb'}} />
              <Legend iconType="circle" />
              <Bar name="营业收入" dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar name="归母净利润" dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
        <SectionHeader title="2025 季度业绩波动" subtitle="单位：亿人民币" />
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={quarterlyPerformance}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
              <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
              <Area type="monotone" name="季度营收" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
              <Line type="monotone" name="季度利润" dataKey="profit" stroke="#10b981" strokeWidth={2} dot={{ r: 4, fill: '#10b981' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </div>
);

const FinancialsView = () => (
  <div className="animate-fade-in">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
      <StatCard title="总资产" value="¥8837.3亿" subtext="较上年末增长 12.81%" icon={Wallet} />
      <StatCard title="归母净资产" value="¥2462.7亿" subtext="较上年末增长 32.94%" icon={ShieldCheck} />
      <StatCard title="经营现金流" value="¥591.3亿" subtext="同比下降 55.69% (战略支出)" icon={Activity} />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
      <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
        <SectionHeader title="现金流异动深度剖析" subtitle="战略性反哺供应链与海外投入" />
        <div className="space-y-6">
          <div className="p-4 bg-red-50 rounded-lg border border-red-100">
            <h4 className="font-bold text-red-700 mb-2 flex items-center gap-2">
              <TrendingDown size={18} /> 现金流下滑主因
            </h4>
            <ul className="text-sm text-red-600 space-y-2 list-disc pl-4">
              <li><strong>存货占用：</strong>海外物流周期拉长，在途存货及备件激增至 1384 亿元。</li>
              <li><strong>供应链优化：</strong>主动加快对供应商付款节奏，全年购买商品支出达 5793 亿元。</li>
              <li><strong>资本开支：</strong>投资活动流出 1974 亿元，主要用于巴西、泰国等海外工厂建设。</li>
            </ul>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={financialData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar name="经营性现金流净额" dataKey="cash" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Line name="归母净利润" dataKey="profit" stroke="#10b981" strokeWidth={3} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
        <SectionHeader title="板块营收解构" />
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={segmentData} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={5} dataKey="value">
                {segmentData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-6 border-t border-border pt-6">
          <div className="flex justify-between items-center mb-4 text-sm">
            <span className="text-secondary-foreground font-medium">汽车业务毛利率:</span>
            <span className="text-primary font-bold">20.48% (全行业领先)</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-secondary-foreground font-medium">手机部件毛利率:</span>
            <span className="text-green-600 font-bold">6.29% (正处于 AI 转型期)</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const GlobalStrategyView = () => (
  <div className="animate-fade-in">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      <StatCard title="出海覆盖" value="119 个国家" subtext="覆盖全球六大洲" icon={Globe} />
      <StatCard title="海外毛利率" value="19.47%" subtext="显著高于国内 16.65%" trend="up" trendValue="+2.82%" icon={TrendingUp} />
      <StatCard title="自有船队" value="8 艘滚装船" subtext="打通研发-制造-物流闭环" icon={Ship} />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
      <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
        <SectionHeader title="海外重点区域表现" subtitle="出口销量与同比增速" />
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={exportData}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" hide />
              <YAxis dataKey="region" type="category" axisLine={false} tickLine={false} width={100} />
              <Tooltip cursor={{fill: 'transparent'}} />
              <Bar name="区域销量系数" dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
              <Bar name="同比增速 (%)" dataKey="growth" fill="#10b981" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 p-4 bg-primary/5 rounded-lg text-xs leading-relaxed">
          <span className="font-bold text-primary">专家解析：</span>欧洲市场注册量实现 268.6% 的爆发式增长。BYD 正在通过“高举高打”的定价策略，在海外重塑高端品牌形象，获取技术代差带来的超额利润。
        </div>
      </div>

      <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
        <SectionHeader title="全球化“本土制造”版图" />
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-4 hover:bg-secondary/50 rounded-xl transition-colors cursor-default border border-transparent hover:border-border">
             <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">BR</div>
             <div className="flex-1">
                <h4 className="font-bold">巴西工厂</h4>
                <p className="text-xs text-secondary-foreground">历时 15 个月实现首车下线，成为撬动拉美市场的核心支点。</p>
             </div>
             <div className="text-right"><span className="text-blue-600 font-bold">投产</span></div>
          </div>
          <div className="flex items-center gap-4 p-4 hover:bg-secondary/50 rounded-xl transition-colors cursor-default border border-transparent hover:border-border">
             <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">TH</div>
             <div className="flex-1">
                <h4 className="font-bold">泰国工厂</h4>
                <p className="text-xs text-secondary-foreground">迎来投产一周年，顺利交付第 9 万辆车，东南亚出海枢纽。</p>
             </div>
             <div className="text-right"><span className="text-green-600 font-bold">扩产</span></div>
          </div>
          <div className="flex items-center gap-4 p-4 hover:bg-secondary/50 rounded-xl transition-colors cursor-default border border-transparent hover:border-border">
             <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">HU</div>
             <div className="flex-1">
                <h4 className="font-bold">匈牙利工厂</h4>
                <p className="text-xs text-secondary-foreground">欧洲大本营建设稳步推进，预计将成为规避关税壁垒的关键。</p>
             </div>
             <div className="text-right"><span className="text-orange-600 font-bold">推进</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const TechnologyView = () => (
  <div className="animate-fade-in">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      <StatCard title="2025 研发投入" value="¥634.4 亿" subtext="同比增长 17%" trend="up" trendValue="+17%" icon={Activity} />
      <StatCard title="研发工程师" value="12 万+" subtext="全球最大研发团队之一" icon={User} />
      <StatCard title="储能出货量" value="60GWh+" subtext="全球储能系统出货第一" icon={Zap} />
      <StatCard title="智驾保有量" value="256 万辆" subtext="国内智驾普及率增速第一" icon={Network} />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
      <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
        <SectionHeader title="研发投入趋势 (2021-2025)" subtitle="单位：亿人民币" />
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={techInvestment}>
              <defs>
                <linearGradient id="colorTech" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="value" name="研发投入" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorTech)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
        <SectionHeader title="2026 技术路线图" />
        <div className="space-y-6">
          <div className="p-4 border border-primary/20 bg-primary/5 rounded-xl">
             <h4 className="font-bold flex items-center gap-2 mb-2"><Zap className="text-primary" size={18} /> 全域千伏高压架构</h4>
             <p className="text-sm text-secondary-foreground">基于第二代刀片电池，实现“闪充 5 分钟，畅行 400 公里”的极致补能体验。</p>
          </div>
          <div className="p-4 border border-green-200 bg-green-50 rounded-xl">
             <h4 className="font-bold flex items-center gap-2 mb-2"><Network className="text-green-600" size={18} /> “天神之眼 5.0”</h4>
             <p className="text-sm text-secondary-foreground">搭载最新大模型，通过 256 万辆量产车构建的“数据飞轮”实现 L3 级自动驾驶量产。</p>
          </div>
          <div className="p-4 border border-purple-200 bg-purple-50 rounded-xl">
             <h4 className="font-bold flex items-center gap-2 mb-2"><Cpu className="text-purple-600" size={18} /> AI 算力基建爆发</h4>
             <p className="text-sm text-secondary-foreground">电子业务全面转向 AI 服务器、液冷系统及高效电源，成为公司估值上行的新引擎。</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- 主页面结构 ---

const App = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [captureSuccess, setCaptureSuccess] = useState(false);
  const dashboardRef = useRef<HTMLElement>(null);

  const handleCapture = async () => {
    if (!dashboardRef.current || isCapturing) return;
    
    setIsCapturing(true);
    try {
      const blob = await domToBlob(dashboardRef.current, {
        backgroundColor: '#f9fafb', // Matching background-background
        scale: 2,
      });
      
      if (blob) {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
        setCaptureSuccess(true);
        setTimeout(() => setCaptureSuccess(false), 3000);
      }
    } catch (err) {
      console.error('Failed to capture dashboard:', err);
    } finally {
      setIsCapturing(false);
    }
  };

  const navItems = [
    { id: 'overview', label: '数据概览', icon: LayoutDashboard },
    { id: 'financials', label: '财务深度解析', icon: BarChart3 },
    { id: 'global', label: '全球出海战略', icon: Globe },
    { id: 'technology', label: '技术护城河', icon: Cpu },
  ];

  const SidebarContent = () => (
    <>
      <div className="flex items-center gap-2 mb-8">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg shadow-primary/20">B</div>
        <div className="flex flex-col">
           <span className="font-bold text-lg tracking-tight leading-none">比亚迪财报</span>
           <span className="text-[10px] text-secondary-foreground uppercase tracking-widest mt-1">Financial Intelligence</span>
        </div>
      </div>
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <button 
            key={item.id}
            onClick={() => {
              setActiveTab(item.id);
              setIsMobileMenuOpen(false);
            }}
            className={cn("flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-left", 
              activeTab === item.id ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" : "text-secondary-foreground hover:bg-secondary")}
          >
            <item.icon size={20} /> {item.label}
          </button>
        ))}
      </nav>
      
      <div className="mt-auto p-4 bg-secondary/50 rounded-2xl">
         <p className="text-[10px] text-secondary-foreground uppercase tracking-widest font-bold mb-2">当前视角</p>
         <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold">
               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
               2025 年度分析报告
            </div>
            <button 
              onClick={handleCapture}
              disabled={isCapturing}
              className={cn(
                "p-1.5 rounded-lg transition-all duration-300 opacity-20 hover:opacity-100 hover:bg-background/50",
                captureSuccess ? "text-green-600 opacity-100" : "text-secondary-foreground"
              )}
              title="截图并复制"
            >
              {captureSuccess ? <Check size={14} /> : <Camera size={14} />}
            </button>
         </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* 移动端导覆盖层 */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-card p-6 border-r border-border shadow-2xl animate-fade-in flex flex-col">
            <div className="flex justify-end mb-4">
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-secondary-foreground">
                <Globe size={24} className="rotate-45" /> {/* Close icon fallback or use a proper X */}
              </button>
            </div>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* 桌面端侧边栏 */}
      <aside className="w-64 border-r border-border p-6 flex-col gap-8 hidden lg:flex sticky top-0 h-screen bg-card">
        <SidebarContent />
      </aside>

      {/* 主内容区 */}
      <main ref={dashboardRef} className="flex-1 p-4 md:p-10 max-w-7xl mx-auto w-full bg-background">
        {/* 顶部标题栏 */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 md:mb-10">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 lg:hidden border border-border rounded-xl bg-card text-secondary-foreground"
            >
              <LayoutDashboard size={24} />
            </button>
            <div>
              <h1 className="text-xl md:text-3xl font-bold tracking-tight">比亚迪 2025 年度财报看板</h1>
              <p className="text-secondary-foreground text-[10px] md:text-sm mt-1">报告周期：2025年 (北京时间)</p>
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-4 w-full sm:w-auto justify-end">
            <button className="p-2 text-secondary-foreground hover:bg-secondary rounded-xl transition-colors relative border border-border">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-card"></span>
            </button>
            <div className="flex items-center gap-2 md:gap-3 border border-border p-1 md:p-1.5 pr-3 md:pr-4 rounded-xl bg-card shadow-sm">
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-primary/10 flex items-center justify-center overflow-hidden border border-primary/20">
                <User size={18} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs md:text-sm font-bold leading-none">分析师 A</span>
                <span className="text-[9px] md:text-[10px] text-secondary-foreground mt-1">高级研究员</span>
              </div>
            </div>
          </div>
        </header>

        {/* 内容路由 */}
        {activeTab === 'overview' && <OverviewView />}
        {activeTab === 'financials' && <FinancialsView />}
        {activeTab === 'global' && <GlobalStrategyView />}
        {activeTab === 'technology' && <TechnologyView />}

        <footer className="mt-20 pt-10 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-secondary-foreground mb-10 uppercase tracking-widest font-bold">
          <p>© 2026 BYD FINANCIAL INTELLIGENCE. 数据来源于比亚迪官方 2025 年度报告.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">隐私政策</a>
            <a href="#" className="hover:text-primary transition-colors">服务条款</a>
            <a href="#" className="hover:text-primary transition-colors">联系分析师</a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
