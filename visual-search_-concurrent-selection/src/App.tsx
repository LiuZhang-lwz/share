/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Eye, 
  Brain, 
  Target, 
  Layers, 
  Zap, 
  Share2, 
  Download, 
  ExternalLink,
  ChevronRight,
  Info,
  Beaker,
  Database
} from "lucide-react";
import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <Brain className="w-5 h-5 text-white" />
        </div>
        <span className="font-sans font-bold text-white tracking-tight">VisualBrain 视觉研究</span>
      </div>
      <div className="hidden md:flex items-center gap-8">
        <a href="#knowledge" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">前置知识</a>
        <a href="#impact" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">成见打破</a>
        <a href="#task" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">任务演示</a>
        <button className="bg-slate-800 text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-slate-700 transition-all flex items-center gap-2">
          阅读完整论文 <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <header className="pt-32 pb-20 px-6 border-b border-slate-800 bg-slate-900">
    <div className="max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <span className="px-3 py-1 bg-blue-900/30 text-blue-400 text-[10px] font-bold uppercase tracking-wider rounded-full border border-blue-800/50">
            神经科学
          </span>
          <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">
            Science Advances | 2025年11月
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold leading-[1.2] text-white mb-8">
          视觉搜索过程中内部目标和外部感知的并发选择
        </h1>
        <div className="flex flex-wrap items-center gap-6 text-slate-400 mb-10">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-xs font-bold text-slate-300">BL</div>
            <span className="text-sm font-medium underline decoration-slate-700 underline-offset-4 hover:text-white cursor-pointer">Baiwei Liu</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-xs font-bold text-slate-300">FE</div>
            <span className="text-sm font-medium underline decoration-slate-700 underline-offset-4 hover:text-white cursor-pointer">Freek van Ede</span>
          </div>
          <div className="ml-auto flex items-center gap-4">
             <div className="flex items-center gap-4 border-r border-slate-700 pr-4 mr-2">
                 <button className="p-2 hover:bg-slate-800 rounded-full transition-colors"><Share2 className="w-5 h-5 text-slate-400 hover:text-white" /></button>
                 <button className="p-2 hover:bg-slate-800 rounded-full transition-colors"><Download className="w-5 h-5 text-slate-400 hover:text-white" /></button>
             </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">文献分享人</span>
              <span className="text-sm font-bold text-blue-400">刘文章 (10240350424)</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </header>
);

const BackgroundConcepts = () => (
  <section id="knowledge" className="py-24 px-6 bg-slate-900 border-b border-slate-800">
    <div className="max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl font-serif font-bold text-white mb-6">第一部分：核心知识点前置</h2>
        <p className="text-slate-400">在深入实验之前，我们需要理解大脑处理信息的两个基本维度以及传统科学视角的局限性。</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 hover:border-blue-500/50 transition-colors">
          <div className="w-12 h-12 bg-blue-900/30 rounded-2xl flex items-center justify-center border border-blue-500/20 mb-6">
            <Beaker className="w-6 h-6 text-blue-400" />
          </div>
          <h4 className="text-xl font-bold text-white mb-3">内部选择 (Internal Selection)</h4>
          <p className="text-sm text-slate-400 leading-relaxed">在大脑的“工作记忆”中提取和调动已有的信息。这是一种不依赖当前外部视觉输入，完全在脑内进行的目标激活过程。</p>
        </div>
        <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 hover:border-emerald-500/50 transition-colors">
          <div className="w-12 h-12 bg-emerald-900/30 rounded-2xl flex items-center justify-center border border-emerald-500/20 mb-6">
            <Eye className="w-6 h-6 text-emerald-400" />
          </div>
          <h4 className="text-xl font-bold text-white mb-3">外部选择 (External Selection)</h4>
          <p className="text-sm text-slate-400 leading-relaxed">在外部复杂的视觉环境中搜寻和关注特定的感官刺激。例如在人群中寻找穿红衣服的朋友，属于空间视觉注意的分流。</p>
        </div>
        <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 hover:border-purple-500/50 transition-colors">
          <div className="w-12 h-12 bg-purple-900/30 rounded-2xl flex items-center justify-center border border-purple-500/20 mb-6">
            <Brain className="w-6 h-6 text-purple-400" />
          </div>
          <h4 className="text-xl font-bold text-white mb-3">传统视角的局限</h4>
          <p className="text-sm text-slate-400 leading-relaxed">科学界过去普遍认为，这两种过程共享大脑有限的“注意力瓶颈”，因此只能“串行”（排队且排他地）进行。即大脑不能同时向内外极点分配注意力。</p>
        </div>
      </div>
    </div>
  </section>
);

const ImpactSection = () => (
  <section id="impact" className="py-24 bg-slate-950 px-6">
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-16">
         <h2 className="text-3xl font-serif font-bold text-white mb-4">第二部分：本研究的突破性影响</h2>
         <p className="text-slate-400">打破传统的串行注意力假说</p>
      </div>
      <div className="grid md:grid-cols-[1fr_2fr] gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20">
            <Info className="w-6 h-6 text-blue-400" />
          </div>
          <h2 className="text-2xl font-serif font-medium italic text-white">
            “大脑并不一定是轮流处理信息的。”
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            传统观点认为，处理内部记忆与外部感知的选择过程是孤立研究的。本研究挑战了这种串行处理的观点，为大脑的并行机制提供了新证据。
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-sm"
        >
          <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">摘要 Abstract</h3>
          <p className="font-serif text-base text-slate-300 leading-relaxed">
            灵活的目标导向行为依赖于选择相关的内部目标表征和外部感知。
            我们在人类身上提供了概念验证的证据，表明<b className="text-white">内部和外部的选择过程不必以严格的串行方式轮流进行</b>，而是可以并发发展的。
            我们的研究结果挑战了将大脑状态描绘为内部或外部聚焦的观点。
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

interface DiscoveryCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  delay?: number;
}

const DiscoveryCard = ({ icon: Icon, title, description, delay = 0 }: DiscoveryCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="group bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
  >
    <div className="w-12 h-12 bg-slate-800 group-hover:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6 transition-colors">
      <Icon className="w-6 h-6 text-slate-400 group-hover:text-blue-400" />
    </div>
    <h4 className="text-xl font-sans font-bold text-white mb-3">{title}</h4>
    <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
  </motion.div>
);

const FindingsGrid = () => (
  <section className="py-24 px-6 bg-slate-950">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">第四部分：实验核心结论</h2>
          <p className="text-slate-400">这项研究带来了三个根本性的转变，重新定义了我们对注意力时间协调机制的理解。</p>
        </div>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          <div className="w-2 h-2 rounded-full bg-slate-800"></div>
          <div className="w-2 h-2 rounded-full bg-slate-800"></div>
        </div>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        <DiscoveryCard 
          icon={Zap} 
          title="时间上的重叠"
          description="大脑对内部搜索目标的提取与对外部刺激的搜索在时间上高度重叠，均在提示出现后约200毫秒同步启动。"
          delay={0.1}
        />
        <DiscoveryCard 
          icon={Layers} 
          title="神经机制分离"
          description="这些过程依赖于几乎不重叠的神经活动模式。脑电数据解码显示，内部选择偏向额叶，而外部选择偏向后枕叶。"
          delay={0.2} 
        />
        <DiscoveryCard 
          icon={Target} 
          title="空间独立性"
          description="即使内部和外部目标位于完全相反的空间方向，并行搜索依然有效，未产生额外的时间损耗。"
          delay={0.3}
        />
      </div>
    </div>
  </section>
);

const ExperimentalDesign = () => (
  <section className="py-24 px-6 border-b border-slate-800 bg-slate-900">
    <div className="max-w-6xl mx-auto">
       <div className="text-center mb-16 max-w-3xl mx-auto">
        <h2 className="text-3xl font-serif font-bold text-white mb-4" id="task">第三部分：精巧的实验范式设计</h2>
        <p className="text-slate-400">双分离双诱导的记忆视觉搜索任务（Memory-Guided Visual Search），巧妙剥离内部与外部的空间属性。</p>
       </div>
       
       <div className="grid lg:grid-cols-[1fr_1.5fr] gap-16 items-center">
         <div className="space-y-10">
           <div className="flex gap-4">
             <div className="w-8 h-8 rounded-full bg-blue-900/30 text-blue-400 border border-blue-500/30 font-bold flex items-center justify-center shrink-0">1</div>
             <div>
               <h4 className="font-bold text-white mb-2">记忆编码 (Encoding)</h4>
               <p className="text-sm text-slate-400 leading-relaxed">屏幕两侧（或上下）呈现两个不同颜色的物体（实验1为日常物品如水杯、帽子）。受试者需要将其特征与空间位置编码到工作记忆中。</p>
             </div>
           </div>
           
           <div className="flex gap-4">
             <div className="w-8 h-8 rounded-full bg-blue-900/30 text-blue-400 border border-blue-500/30 font-bold flex items-center justify-center shrink-0">2</div>
             <div>
               <h4 className="font-bold text-white mb-2">延迟保持 (Delay)</h4>
               <p className="text-sm text-slate-400 leading-relaxed">刺激信号消失，仅保留中央十字注视点，受试者在记忆中保持这两个图像的信息（实验1为1000ms，实验2减短以增加trial）。</p>
             </div>
           </div>
           
           <div className="flex gap-4">
             <div className="w-8 h-8 rounded-full bg-blue-900/30 text-blue-400 border border-blue-500/30 font-bold flex items-center justify-center shrink-0">3</div>
             <div>
               <h4 className="font-bold text-white mb-2">提取特征与并发搜索 (Search)</h4>
               <p className="text-sm text-slate-400 leading-relaxed">中央注视点变为目标颜色（例如紫色）作为线索，同时四周出现4个全灰阶的形状阵列。由于外部并没有颜色，受试者必须依赖记忆：首先回想起“紫色是水杯，当时在我的左部”，随后立即将注意力投射到外部空间，在灰阶阵列中锁定水杯的位置并按键。</p>
             </div>
           </div>
         </div>

         <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-sm relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
           <h3 className="text-xl font-bold font-serif text-white mb-4 inline-flex items-center gap-2">
             <Zap className="w-5 h-5 text-blue-400" />
             核心突破：正交化的空间解耦
           </h3>
           <p className="text-slate-300 leading-relaxed mb-6 text-sm">
             在常规任务中，我们寻找的物品和它所在的位置往往是混在一起的。本实验最精妙之处在于：<strong className="text-blue-400">图形在“记忆中的空间位置”与其在“外部视觉搜索阵列中的位置”被设计为完全独立（正交）。</strong>
           </p>
           <ul className="space-y-4 text-sm text-slate-400 border-l-2 border-slate-600 pl-4">
             <li>例如：一个目标在记忆编码时出现在<span className="font-bold text-white">左侧</span>。</li>
             <li>在随后的视觉搜索阵列中，这个目标会均等地出现在<span className="font-bold text-white">上、下、左、右</span>四个位置之一。</li>
           </ul>
           <p className="text-slate-400 leading-relaxed mt-6 text-sm italic">
             这种设计使得研究人员可以通过眼动仪和64通道EEG，<strong className="text-emerald-400">独立捕捉“指向内部记忆空间”的注意力标记与“指向外部视觉空间”的注意力标记</strong>，从而观测这两个过程在时间上是排队进行（串行）还是齐头并进（并行）。
           </p>
         </div>
       </div>
    </div>
  </section>
);

const InteractiveTask = () => {
  const [stage, setStage] = useState(0); 
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedExp, setSelectedExp] = useState<1 | 2>(1);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setStage((s) => (s + 1) % 3);
      }, 4000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, selectedExp]);

  const stagesExp1 = [
    { label: "1. 记忆编码 (Encoding)", desc: "实验1采用日常物品的图像，需要将其特征与位置进行绑定。将左侧的【紫色水杯】和右侧的【绿色帽子】存入工作记忆中。" },
    { label: "2. 延迟保持 (Delay)", desc: "测试屏幕清空，仅保留中央十字作为注视点。参与者现在只在脑海中维持这两个物品的形状及其对应的颜色和空间位置。" },
    { label: "3. 并发提取与搜索 (Search)", desc: "由于中心十字变为紫色，受试者必须在脑内回想起“哪个物品是紫色的？”——提取出目标是左侧的【水杯】（内部提取），随即便在外部无颜色的灰阶阵列正上方锁定了该水杯（外部视觉搜索）。" }
  ];

  const stagesExp2 = [
    { label: "1. 记忆编码 (Encoding)", desc: "实验2采用简单的几何图形作为刺激物，降低了记忆负荷。将左侧的【紫色圆形】和右侧的【绿色正方形】存入工作记忆中。" },
    { label: "2. 延迟保持 (Delay)", desc: "测试屏幕清空，仅有中央十字。参与者在脑海中维持这两个图形的特征和空间位置。" },
    { label: "3. 并发提取与搜索 (Search)", desc: "中心十字变为紫色。受试者必须先在脑内回想起目标是左侧的【圆形】（内部提取），同时在外部灰阶阵列正上方定位该圆形（外部视觉搜索）。" }
  ];

  const stages = selectedExp === 1 ? stagesExp1 : stagesExp2;

  const renderLeftObject = (isGrayscale: boolean) => {
    if (selectedExp === 1) {
      const color = isGrayscale ? "currentColor" : "#9333ea"; // Purple Cup
      const fill = isGrayscale ? "none" : "#a855f7";
      return (
        <svg viewBox="0 0 100 100" fill={fill} stroke={color} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" className="w-16 h-16 md:w-24 md:h-24">
          {/* Glass / Cup */}
          <path d="M30,10 L70,10 L60,90 L40,90 Z" />
          <path d="M70,20 L80,20 C85,20 90,25 90,32 C90,39 85,44 80,44 L68,44" fill="none" />
          {!isGrayscale && (
            <>
              <path d="M30,20 L70,20" stroke="white" strokeWidth="2" />
              <path d="M35,40 L65,40" stroke="white" strokeWidth="2" />
              <path d="M42,10 L50,90" stroke="white" strokeWidth="2" opacity="0.4" />
            </>
          )}
        </svg>
      );
    } else {
      const color = isGrayscale ? "currentColor" : "#9333ea";
      return (
        <svg viewBox="0 0 100 100" fill={isGrayscale ? "none" : color} stroke={color} strokeWidth="4" className="w-16 h-16 md:w-24 md:h-24">
          <circle cx="50" cy="50" r="40" />
        </svg>
      );
    }
  };

  const renderRightObject = (isGrayscale: boolean) => {
    if (selectedExp === 1) {
      const color = isGrayscale ? "currentColor" : "#16a34a"; // Green Hat
      const fill = isGrayscale ? "none" : "#22c55e";
      return (
        <svg viewBox="0 0 100 100" fill={fill} stroke={color} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" className="w-16 h-16 md:w-24 md:h-24">
          {/* Hat */}
          <path d="M25,55 C25,10 75,10 75,55" />
          <path d="M10,55 L90,55" strokeWidth="8" />
          <rect x="25" y="45" width="50" height="10" fill={isGrayscale ? "currentColor" : "#14532d"} stroke="none" />
          {!isGrayscale && <path d="M35,25 C45,15 55,15 65,25" stroke="white" strokeWidth="2" fill="none" opacity="0.4" />}
        </svg>
      );
    } else {
      const color = isGrayscale ? "currentColor" : "#16a34a";
      return (
        <svg viewBox="0 0 100 100" fill={isGrayscale ? "none" : color} stroke={color} strokeWidth="4" className="w-16 h-16 md:w-24 md:h-24">
          <rect x="15" y="15" width="70" height="70" />
        </svg>
      );
    }
  };

  const renderTopTarget = (isGrayscale: boolean) => renderLeftObject(isGrayscale);
  
  const renderBottomObject = (isGrayscale: boolean) => {
    if (selectedExp === 1) {
      const color = isGrayscale ? "currentColor" : "#eab308"; // Yellow Tennis Ball
      const fill = isGrayscale ? "none" : "#fef08a";
      return (
        <svg viewBox="0 0 100 100" fill={fill} stroke={color} strokeWidth="6" strokeLinecap="round" className="w-16 h-16 md:w-24 md:h-24">
          {/* Tennis Ball */}
          <circle cx="50" cy="50" r="40" />
          <path d="M35,15 A35,35 0 0,0 35,85" fill="none" />
          <path d="M65,15 A35,35 0 0,1 65,85" fill="none" />
        </svg>
      );
    } else {
      const color = isGrayscale ? "currentColor" : "#eab308";
      return (
        <svg viewBox="0 0 100 100" fill={isGrayscale ? "none" : color} stroke={color} strokeWidth="4" strokeLinejoin="round" className="w-16 h-16 md:w-24 md:h-24">
          <polygon points="50,15 90,85 10,85" />
        </svg>
      );
    }
  };

  const renderRightTargetObject = (isGrayscale: boolean) => {
    if (selectedExp === 1) {
      const color = isGrayscale ? "currentColor" : "#ef4444"; // Red Chess piece
      const fill = isGrayscale ? "none" : "#f87171";
      return (
        <svg viewBox="0 0 100 100" fill={fill} stroke={color} strokeWidth="6" strokeLinejoin="round" className="w-16 h-16 md:w-24 md:h-24">
          {/* Chess piece */}
          <circle cx="50" cy="20" r="12" />
          <path d="M40,32 L60,32 C60,40 68,52 68,64 C68,76 55,85 55,85 L45,85 C45,75 32,76 32,64 C32,52 40,40 40,32 Z" />
          <path d="M30,85 L70,85 L75,95 L25,95 Z" />
          {!isGrayscale && <path d="M45,45 L55,45" stroke="white" strokeWidth="2" opacity="0.5" />}
        </svg>
      );
    } else {
      const color = isGrayscale ? "currentColor" : "#ef4444";
      return (
        <svg viewBox="0 0 100 100" fill={isGrayscale ? "none" : color} stroke={color} strokeWidth="4" className="w-16 h-16 md:w-24 md:h-24 transform rotate-45 scale-75">
          <rect x="15" y="15" width="70" height="70" />
        </svg>
      );
    }
  };

  return (
    <section className="py-24 px-6 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-16 items-center">
          <div>
            <span className="text-blue-400 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">可视化实验模拟</span>
            <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
              <h2 className="text-3xl font-serif font-bold leading-tight">
                第一视角体验<br/> <span className="text-blue-400">双诱导搜索任务</span> 
              </h2>
              <div className="flex bg-slate-800 rounded-xl p-1">
                <button 
                  onClick={() => { setSelectedExp(1); setStage(0); setIsPlaying(true); }}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${selectedExp === 1 ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-700'}`}
                >
                  实验 1 (日常物品)
                </button>
                <button 
                  onClick={() => { setSelectedExp(2); setStage(0); setIsPlaying(true); }}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${selectedExp === 2 ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-700'}`}
                >
                  实验 2 (简单图形)
                </button>
              </div>
            </div>
            
            <div className="space-y-4 mb-8">
              {stages.map((item, i) => (
                <button 
                  key={i}
                  onClick={() => { setStage(i); setIsPlaying(false); }}
                  className={`flex flex-col gap-2 p-5 rounded-2xl border transition-all text-left w-full ${stage === i ? 'bg-white/10 border-white/20' : 'border-transparent opacity-40 hover:opacity-100 hover:bg-white/5'}`}
                >
                  <h5 className="font-bold text-sm tracking-wide text-white">{item.label}</h5>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
               <button 
                 onClick={() => setIsPlaying(!isPlaying)}
                 className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold rounded-xl transition-colors flex items-center gap-2"
               >
                 {isPlaying ? "暂停自动播放" : "恢复自动播放"}
               </button>
            </div>
          </div>

          <div className="relative bg-[#0F172A] rounded-[40px] aspect-square md:aspect-video border border-white/10 shadow-2xl flex items-center justify-center p-8 overflow-hidden isolate">
            {/* CRT Monitor Effect */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-black/40 z-10" />
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay z-10"></div>
            
            <AnimatePresence mode="wait">
              {stage === 0 && (
                <motion.div 
                  key="encoding"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  <div className="absolute font-bold text-white text-2xl z-0">+</div>
                  
                  {/* Left Pattern */}
                  <motion.div 
                    initial={{ x: -20, opacity: 0 }} 
                    animate={{ x: 0, opacity: 1 }} 
                    className="absolute left-[15%] md:left-[25%] flex flex-col items-center gap-4 z-10 drop-shadow-2xl"
                  >
                    {renderLeftObject(false)}
                  </motion.div>
                  
                  {/* Right Pattern */}
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }} 
                    animate={{ x: 0, opacity: 1 }} 
                    className="absolute right-[15%] md:right-[25%] flex flex-col items-center gap-4 z-10 drop-shadow-2xl"
                  >
                    {renderRightObject(false)}
                  </motion.div>
                </motion.div>
              )}

              {stage === 1 && (
                <motion.div 
                  key="delay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.1 }}
                  className="w-full h-full flex items-center justify-center relative"
                >
                  <div className="font-bold text-white text-2xl">+</div>
                </motion.div>
              )}

              {stage === 2 && (
                <motion.div 
                  key="concurrent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full relative flex items-center justify-center bg-[#0F172A]"
                >
                  {/* Cue */}
                  <div className="absolute font-bold text-3xl text-[#a855f7] z-20" style={{ textShadow: '0 0 20px rgba(168,85,247,0.8)' }}>+</div>
                  
                  {/* Search Array Shapes (Mid-gray outlines on dark background) */}
                  <div className="absolute inset-0 flex items-center justify-center z-10 text-slate-500">
                    {/* Top: Search Target */}
                    <div className="absolute top-[10%] md:top-[12%] flex flex-col items-center">
                      {renderTopTarget(true)}
                    </div>

                    {/* Bottom: Filler object */}
                    <div className="absolute bottom-[10%] md:bottom-[12%] flex flex-col items-center">
                       {renderBottomObject(true)}
                    </div>

                    {/* Left: The other memory object (but not cued) */}
                    <div className="absolute left-[15%] md:left-[22%] flex flex-col items-center">
                      {renderRightObject(true)}
                    </div>

                    {/* Right: Filler object 2 */}
                    <div className="absolute right-[15%] md:right-[22%] flex flex-col items-center">
                      {renderRightTargetObject(true)}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const PaperFooter = () => (
  <footer className="py-32 px-6 bg-slate-950 border-t border-slate-800">
    <div className="max-w-7xl mx-auto grid md:grid-cols-[1.5fr_1fr_1fr] gap-16">
      <div className="space-y-8">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Beaker className="w-5 h-5 text-white" />
            </div>
            <span className="font-sans font-bold text-white tracking-tight">Liu & van Ede 实验室</span>
        </div>
        <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
          探索工作记忆极限和视觉注意机制的交叉前沿。基于尖端脑电(EEG)和眼动追踪技术，揭示内部大脑状态引导复杂外部行为的运作方式。
        </p>
        <div className="flex gap-4">
          <button className="text-xs font-bold text-slate-500 hover:text-white transition-colors uppercase tracking-widest border-b border-transparent hover:border-white pb-1">Twitter社交/X</button>
          <button className="text-xs font-bold text-slate-500 hover:text-white transition-colors uppercase tracking-widest border-b border-transparent hover:border-white pb-1">实验室主页</button>
          <button className="text-xs font-bold text-slate-500 hover:text-white transition-colors uppercase tracking-widest border-b border-transparent hover:border-white pb-1">GitHub源集</button>
        </div>
      </div>

      <div className="space-y-4">
        <h6 className="text-xs font-bold uppercase tracking-widest text-slate-500">合作支撑机构</h6>
        <ul className="space-y-3">
          <li className="text-sm text-slate-400 hover:text-blue-400 cursor-pointer transition-colors">荷兰阿姆斯特丹自由大学</li>
          <li className="text-sm text-slate-400 hover:text-blue-400 cursor-pointer transition-colors">脑与行为研究所 (IBB)</li>
          <li className="text-sm text-slate-400 hover:text-blue-400 cursor-pointer transition-colors">欧洲研究委员会 (ERC Grant)</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h6 className="text-xs font-bold uppercase tracking-widest text-slate-500">出版与署名引用</h6>
        <p className="text-sm text-slate-400 leading-relaxed italic">
          文献引述：Liu, B., & van Ede, F. (2025). Concurrent selection of internal goals and external sensations during visual search. <b className="text-white">Science Advances</b>, 11(45), eadx8191.
        </p>
        <p className="text-[10px] text-slate-500 mt-4 underline hover:text-slate-300 cursor-pointer">采用 CC BY 4.0 开放获取协议</p>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold text-slate-600 uppercase tracking-[0.3em] gap-4">
      <span>© 2025 Science Advances</span>
      <span>由 AI Studio 定制设计呈现</span>
    </div>
  </footer>
);

const mockChartData = [
  { time: 0, internal: 0.1, external: 0.05 },
  { time: 100, internal: 0.12, external: 0.08 },
  { time: 200, internal: 0.2, external: 0.15 },
  { time: 300, internal: 0.6, external: 0.45 },
  { time: 400, internal: 0.9, external: 0.8 },
  { time: 500, internal: 1.0, external: 0.95 },
  { time: 600, internal: 0.7, external: 0.8 },
  { time: 700, internal: 0.4, external: 0.5 },
  { time: 800, internal: 0.2, external: 0.3 },
  { time: 900, internal: 0.1, external: 0.15 },
  { time: 1000, internal: 0.05, external: 0.05 }
];

const StatsDisplay = () => (
  <section className="py-24 px-6 bg-slate-950 overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h2 className="text-3xl font-serif font-bold text-white leading-tight">可靠的跨条件实验证据。</h2>
          <p className="text-slate-400 leading-relaxed">
            我们进行了两项广泛的实验，从复杂的现实世界物体对象过渡到受控的几何形状，以确保我们的发现不仅限于特定的视觉刺激。
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800 shadow-sm transition-transform hover:-translate-y-1">
              <p className="text-3xl font-bold text-blue-500">87%</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">实验 1 准确率</p>
            </div>
            <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800 shadow-sm transition-transform hover:-translate-y-1">
              <p className="text-3xl font-bold text-emerald-500">83%</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">实验 2 准确率</p>
            </div>
          </div>
          <p className="text-sm text-slate-500 italic">“参与者的平均反应时间(RTs)均低于900毫秒，远在最大规定时间内。”</p>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-blue-500/10 blur-3xl rounded-full" />
          <div className="relative bg-slate-900 p-8 rounded-[32px] border border-slate-800 shadow-xl overflow-hidden">
             <div className="flex items-center justify-between mb-8">
                <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">时间动态 (扫视偏移化)</h4>
                <Layers className="w-5 h-5 text-blue-400" />
             </div>
             
             <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorInternal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorExternal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#64748B" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#64748B" }} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #1e293b', backgroundColor: '#0f172a', color: '#f8fafc', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.5)' }}/>
                    <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: '#f8fafc' }} />
                    <Area type="monotone" name="内部选择 (Internal)" dataKey="internal" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorInternal)" />
                    <Area type="monotone" name="外部选择 (External)" dataKey="external" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorExternal)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

             <div className="pt-6 mt-4 border-t border-slate-800">
               <p className="text-xs text-slate-400 font-serif italic text-center">
                 图示：内部目标提取和外部目标获取具有惊人的时间并发性（同步于~200ms启动）。
               </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const MethodologySection = () => (
  <section className="py-12 px-6 bg-slate-900 border-b border-slate-800">
    <div className="max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-2xl font-serif font-bold text-white mb-6">研究测量与验证技术</h2>
        <p className="text-slate-400">为了精准捕捉转瞬即逝的注意力，研究团队采用了高分辨率的时空测量技术。</p>
      </div>
      
      <div className="grid md:grid-cols-4 gap-12">
        {[
          { icon: Eye, title: "眼跳偏差追踪", desc: "采用速度检测法以 1000Hz 超高频率记录眼跳轨迹偏移。" },
          { icon: Brain, title: "EEG 神经解码", desc: "应用多变量马氏距离算法解码受试者的宽频神经活动。" },
          { icon: Zap, title: "探照灯分析", desc: "迭代处理头皮电极子集的解码，定位特定的皮层活动区域。" },
          { icon: Beaker, title: "Jackknife 统计", desc: "量化潜伏期差异并辅以 95% 置信区间建立强大的置信统计。" }
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-6 border border-slate-700 text-slate-400 group hover:bg-blue-600 hover:text-white transition-all hover:border-blue-500">
              <item.icon className="w-8 h-8" />
            </div>
            <h5 className="font-bold text-sm tracking-widest uppercase mb-3 text-white">{item.title}</h5>
            <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const KeyInsight = () => (
  <section className="py-24 px-6 bg-blue-600 text-white">
    <div className="max-w-4xl mx-auto text-center space-y-8">
      <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-widest">
        第五部分：洞见总结 (The Spatial Invariant)
      </div>
      <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
        方向不限制大脑的表现。
      </h2>
      <p className="text-xl text-blue-100 font-serif italic max-w-2xl mx-auto">
        "与保持方向垂直相比，即使处于完全相反的空间方位的焦点任务中，内部和外部的选择任务也同样顺畅，无损耗地部署在执行架构中。"
      </p>
      <div className="pt-8">
        <div className="flex justify-center -space-x-4">
          <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
            <ChevronRight className="w-6 h-6 rotate-180" />
          </div>
          <div className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center">
            <Brain className="w-8 h-8 text-blue-600" />
          </div>
          <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
            <ChevronRight className="w-6 h-6" />
          </div>
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] mt-6 text-blue-200">相反空间部署的无阻碍执行</p>
      </div>
    </div>
  </section>
);

const SaccadeAnalysis = () => {
  const saccadeData = [
    { time: 0, internal: 0, external: 0 },
    { time: 100, internal: 1, external: 0.5 },
    { time: 200, internal: 5, external: 4.8 },
    { time: 300, internal: 12, external: 11.5 },
    { time: 400, internal: 18, external: 19 },
    { time: 500, internal: 15, external: 16 },
    { time: 600, internal: 8, external: 9 },
    { time: 700, internal: 2, external: 3 },
  ];

  return (
    <section className="py-24 px-6 bg-slate-900 border-t border-slate-800 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-500 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Microsaccade Signatures</span>
          <h2 className="text-3xl font-serif font-bold text-white mb-6">微眼跳揭示并发的注意部署</h2>
          <p className="text-slate-400">通过 1000Hz 频率的高清眼动追踪测试，微眼跳（Microsaccades）在潜伏期的时间轴上清晰地显示了内外注意力的并发时程。</p>
        </div>

        <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 shadow-2xl max-w-4xl mx-auto">
          <div className="h-80 w-full text-slate-300">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={saccadeData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 12 }} label={{ value: "线索后时间 (ms)", position: "bottom", offset: 0, fill: "#64748b" }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 12 }} label={{ value: "微眼跳方向偏差效能", angle: -90, position: "insideLeft", fill: "#64748b" }} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} />
                <Legend verticalAlign="top" wrapperStyle={{ fontSize: '12px' }}/>
                <Line type="monotone" name="内部记忆选择 (Internal)" dataKey="internal" stroke="#a855f7" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" name="外部视觉搜索 (External)" dataKey="external" stroke="#22c55e" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm text-slate-400 mt-6 text-center">
            * 结果显示：大脑向<strong className="text-purple-400">记忆区内部表征</strong>的注意汇聚，与向<strong className="text-emerald-400">外部视觉阵列</strong>的注意转移，在不到 200 毫秒的时间窗口内几乎完美重合、并发启动。
          </p>
        </div>
      </div>
    </section>
  );
};

const NeuralAnalysis = () => {
  const eegData = [
    { time: -200, within: 0, across: 0 },
    { time: 0, within: 0.1, across: 0.05 },
    { time: 200, within: 2.1, across: -0.1 },
    { time: 400, within: 1.8, across: 0.2 },
    { time: 600, within: 1.5, across: -0.3 },
    { time: 800, within: 1.2, across: 0.1 },
    { time: 1000, within: 0.8, across: 0.05 },
  ];

  return (
    <section className="py-24 px-6 bg-slate-950 border-t border-slate-800 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-500 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Neural Signatures</span>
          <h2 className="text-3xl font-serif font-bold text-white mb-6">内部与外部选择的神经表征差异</h2>
          <p className="text-slate-400">基于 64 通道 EEG 数据的独立解码 (Multivariate Pattern Analysis) 显示，两者依赖于极大不重叠的神经图谱模式。</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-2xl">
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Database className="w-5 h-5 text-purple-400" />
              跨域泛化测试 (Cross-domain generalization)
            </h4>
            <div className="h-64 w-full text-slate-300">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={eegData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 12, fill: '#64748b' }} label={{ value: "时间 (ms)", position: "insideBottomRight", offset: -5, fill: "#64748b", fontSize: 12 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 12, fill: '#64748b' }} label={{ value: "解码强度", angle: -90, position: "insideLeft", fill: "#64748b", fontSize: 12 }} />
                  <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} />
                  <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px' }}/>
                  <Line type="monotone" name="领域内测试 (Within-domain)" dataKey="within" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} />
                  <Line type="monotone" name="跨领域预测 (Across-domain)" dataKey="across" stroke="#ef4444" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4, strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-slate-400 mt-4 text-center leading-relaxed">
              * 图示说明：跨领域测试（例如用内部记忆追踪训练的模型，去预测外部视觉搜索的效果）的表现解码强度几乎为零。这直接证明了两种并行选择动用了<strong className="text-white">不同</strong>的神经网络分布。
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 hover:border-purple-500/50 transition-colors">
              <h5 className="font-bold text-white mb-2 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-purple-500" /> 前脑 vs 后脑分布
              </h5>
              <p className="text-sm text-slate-400 leading-relaxed">
                探照灯分析（Searchlight Topography）揭示了拓扑学上的分布差异：尽管两者都激活了视觉皮层区域，但<strong>内部目标的提取显著偏向前侧（Anterior）</strong>，而外部目标的搜索更集中在后侧视觉区（Posterior）。
              </p>
            </div>
            
            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 hover:border-emerald-500/50 transition-colors">
              <h5 className="font-bold text-white mb-2 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500" /> 并行不干扰的神经学基础
              </h5>
              <p className="text-sm text-slate-400 leading-relaxed">
                正由于大脑利用了不重叠的神经图谱来编码内部记忆和外部视觉选择，使得受试者在处理“冲突的”空间请求（例如在相悖的空间方向上同时部署注意力）时，几乎不会产生神经资源的激烈争夺。这也解释了为何相反方向的部署不会产生额外的绩效损耗。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const BehavioralResults = () => {
  const behaviorData = [
    { name: '同向(Same)', acc: 1.0, rt: -1.0 },
    { name: '相反(Opposite)', acc: -0.05, rt: -0.1 },
    { name: '垂直(基线)', acc: 0, rt: 0 },
  ];

  return (
  <section className="py-24 px-6 bg-slate-900 border-t border-slate-800 text-white">
    <div className="max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl font-serif font-bold text-white mb-6">空间组合的行为学表现</h2>
        <p className="text-slate-400">将内部记忆位置和外部阵列位置进行组合测试（同向、反向、垂直），我们发现了令人惊讶的独立性与协同效应。</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
        <div className="space-y-6">
          {/* Same Direction */}
          <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700 hover:border-emerald-500/50 transition-colors">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <div className="flex space-x-1">
                  <div className="w-6 h-6 rounded-full border border-blue-400 flex items-center justify-center">
                    <ChevronRight className="w-3 h-3 text-blue-400" />
                  </div>
                  <div className="w-6 h-6 rounded-full border border-emerald-400 flex items-center justify-center">
                    <ChevronRight className="w-3 h-3 text-emerald-400" />
                  </div>
                </div>
                <h4 className="font-bold text-white">同向部署 (Same)</h4>
              </div>
              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider rounded-full border border-emerald-500/20">
                协同增效
              </span>
            </div>
            <p className="text-sm text-slate-400 mb-2">内外注意力指向同一侧时，准确率最高，反应耗时最短。</p>
          </div>

          {/* Opposite Direction */}
          <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700 hover:border-purple-500/50 transition-colors">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <div className="flex space-x-1">
                  <div className="w-6 h-6 rounded-full border border-blue-400 flex items-center justify-center">
                    <ChevronRight className="w-3 h-3 text-blue-400" />
                  </div>
                  <div className="w-6 h-6 rounded-full border border-purple-400 flex items-center justify-center">
                    <ChevronRight className="w-3 h-3 text-purple-400 rotate-180" />
                  </div>
                </div>
                <h4 className="font-bold text-white">反向部署 (Opposite)</h4>
              </div>
              <span className="px-3 py-1 bg-purple-500/10 text-purple-400 text-[10px] font-bold uppercase tracking-wider rounded-full border border-purple-500/20">
                无额外损耗
              </span>
            </div>
            <p className="text-sm text-slate-400 mb-2">指向完全相反侧时，表现并未比垂直基线更差。打破了完全排他争夺的理论模型。</p>
          </div>

          {/* Perpendicular Direction */}
          <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700 hover:border-slate-500/50 transition-colors">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <div className="flex space-x-1">
                  <div className="w-6 h-6 rounded-full border border-blue-400 flex items-center justify-center">
                    <ChevronRight className="w-3 h-3 text-blue-400" />
                  </div>
                  <div className="w-6 h-6 rounded-full border border-slate-400 flex items-center justify-center">
                    <ChevronRight className="w-3 h-3 text-slate-400 rotate-90" />
                  </div>
                </div>
                <h4 className="font-bold text-white">垂直部署 (Perpendicular)</h4>
              </div>
              <span className="px-3 py-1 bg-slate-500/10 text-slate-400 text-[10px] font-bold uppercase tracking-wider rounded-full border border-slate-500/20">
                中性基线
              </span>
            </div>
            <p className="text-sm text-slate-400">两者空间正交，作为横纵对比的中立基准线。</p>
          </div>
        </div>

        <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 relative shadow-2xl h-[400px]">
           <h4 className="text-sm font-bold text-slate-300 mb-6 text-center">标准化表现变化 (相对于基线)</h4>
           <ResponsiveContainer width="100%" height="80%">
            <BarChart data={behaviorData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#334155" />
              <XAxis type="number" stroke="#64748b" tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis dataKey="name" type="category" stroke="#64748b" tick={{ fontSize: 12, fill: '#64748b' }} width={90} />
              <RechartsTooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}/>
              <Legend verticalAlign="top" wrapperStyle={{ fontSize: '12px' }}/>
              <Bar dataKey="acc" name="准确率增益" fill="#10b981" radius={[0, 4, 4, 0]} />
              <Bar dataKey="rt" name="反应耗时(负值代表变快)" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
           <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-6 text-center">
             (负RT代表反应时间缩短，即表现更优)
           </p>
        </div>
      </div>
    </div>
  </section>
  );
};

export default function App() {
  return (
    <div className="font-sans min-h-screen selection:bg-blue-500/30 selection:text-blue-200 bg-slate-950">
      <Navbar />
      <Hero />
      <BackgroundConcepts />
      <ImpactSection />
      <ExperimentalDesign />
      <InteractiveTask />
      <SaccadeAnalysis />
      <NeuralAnalysis />
      <MethodologySection />
      <FindingsGrid />
      <StatsDisplay />
      <BehavioralResults />
      <KeyInsight />
      <PaperFooter />
      
      {/* Dynamic Cursor or small floating detail */}
      <div className="fixed bottom-8 left-8 p-3 bg-slate-800 border border-slate-700 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] hidden lg:flex items-center gap-4 z-40 hover:scale-105 transition-transform cursor-pointer group">
        <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors border border-emerald-500/20">
          <Eye className="w-5 h-5 text-emerald-400" />
        </div>
        <div className="pr-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">正在阅读中</p>
          <p className="text-xs font-bold text-white">视觉搜索动态机制</p>
        </div>
      </div>
    </div>
  );
}
