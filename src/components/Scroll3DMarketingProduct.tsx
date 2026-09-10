import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Megaphone, Zap, Award, BarChart3, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Scroll3DMarketingProduct: React.FC = () => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll-Driven 3D Transformations
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Smooth spring physics for scroll movement
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 20,
    restDelta: 0.001,
  });

  // 3D Rotations tied to scroll
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [30, 0, -25]);
  const rotateY = useTransform(smoothProgress, [0, 0.5, 1], [-20, 0, 20]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.88, 1.04, 0.9]);
  const translateZ = useTransform(smoothProgress, [0, 0.5, 1], [-50, 40, -30]);
  const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.6]);

  // Floating elements parallax offset
  const floatY = useTransform(smoothProgress, [0, 1], [40, -40]);

  return (
    <div ref={containerRef} className="mt-12 py-6 relative max-w-5xl mx-auto perspective-1000">
      {/* Scroll-Driven 3D Container */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          scale,
          translateZ,
          opacity,
          transformStyle: 'preserve-3d',
        }}
        className="relative rounded-3xl bg-gradient-to-b from-[#0F0B30] via-[#0D0A26] to-[#070514] border border-[#2200EE]/50 p-6 sm:p-10 shadow-[0_20px_60px_-15px_rgba(34,0,238,0.5)] overflow-hidden"
      >
        {/* Shimmer top edge lighting */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#5533FF] to-transparent animate-shimmer" />

        {/* 3D Product Header: Marketing Control Center */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-white/10 relative z-10">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-[#2200EE] text-white shadow-[0_0_20px_#2200EE]">
              <BarChart3 className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-xs uppercase font-extrabold tracking-widest text-[#5533FF] flex items-center space-x-1.5">
                <Award className="w-3.5 h-3.5 text-yellow-300" />
                <span>{t('3D Marketing Engine', '3D Marketing-Motor')}</span>
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                {t('Growio Live Growth & Conversion Dashboard', 'Growio Live Conversion Dashboard')}
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-2 bg-white/[0.05] border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold text-emerald-400 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>{t('Live Scroll Tracking Active', 'Live Scroll Tracking')}</span>
          </div>
        </div>

        {/* 3D Dashboard Main Screen Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8 relative z-10">
          {/* Main Growth Metric Chart (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-4xl sm:text-5xl font-extrabold text-white font-heading tracking-tight glow-text-primary">
                  €4.280.500
                </span>
                <span className="ml-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  +340% ROAS
                </span>
              </div>
              <span className="text-xs font-semibold text-gray-400">
                {t('Current Revenue Return', 'Aktuelles Umsatzergebnis')}
              </span>
            </div>

            {/* 3D Animated Bar Chart Pillars */}
            <div className="h-44 flex items-end justify-between gap-2 pt-4 border-b border-white/10 pb-4">
              {[
                { month: 'Apr', height: '40%', val: '€180k' },
                { month: 'May', height: '55%', val: '€320k' },
                { month: 'Jun', height: '70%', val: '€510k' },
                { month: 'Jul', height: '65%', val: '€480k' },
                { month: 'Aug', height: '85%', val: '€890k' },
                { month: 'Sep', height: '100%', val: '€1.2M', highlight: true },
              ].map((bar, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center group">
                  <div className="text-[10px] text-gray-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity mb-1">
                    {bar.val}
                  </div>
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: bar.height }}
                    transition={{ duration: 1, delay: idx * 0.1 }}
                    className={`w-full rounded-t-xl transition-all duration-300 relative ${
                      bar.highlight
                        ? 'bg-gradient-to-t from-[#2200EE] via-[#5533FF] to-cyan-400 shadow-[0_0_20px_#2200EE]'
                        : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    {bar.highlight && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cyan-300 animate-ping" />
                    )}
                  </motion.div>
                  <span className="mt-2 text-[10px] uppercase font-bold text-gray-400">
                    {bar.month}
                  </span>
                </div>
              ))}
            </div>

            {/* Micro Specs Footer */}
            <div className="grid grid-cols-3 gap-3 text-center pt-2">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-base font-extrabold text-white font-heading">7.8x</div>
                <div className="text-[10px] uppercase text-gray-400 font-semibold">Meta ROAS</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-base font-extrabold text-white font-heading">98.6%</div>
                <div className="text-[10px] uppercase text-gray-400 font-semibold">RSVP Rate</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-base font-extrabold text-white font-heading">0.4s</div>
                <div className="text-[10px] uppercase text-gray-400 font-semibold">Web Speed</div>
              </div>
            </div>
          </div>

          {/* Floating 3D Interactive Product Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <motion.div
              style={{ y: floatY }}
              className="p-5 rounded-2xl bg-white/[0.05] border border-white/15 backdrop-blur-xl shadow-xl hover:border-[#5533FF] transition-all group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
                    <Megaphone className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-white">Performance Ad Campaign</span>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-bold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  ACTIVE
                </span>
              </div>
              <p className="text-xs text-gray-300 font-medium">
                {t('Omnichannel Meta & TikTok acquisition engine generating 2,400+ leads/mo.', 'Omnichannel Meta & TikTok Kampagne mit 2.400+ Leads/Monat.')}
              </p>
              <div className="mt-3 flex items-center justify-between text-[11px] text-[#5533FF] font-bold">
                <span>View Campaign Funnel</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.div>

            <motion.div
              className="p-5 rounded-2xl bg-white/[0.05] border border-white/15 backdrop-blur-xl shadow-xl hover:border-yellow-400/60 transition-all group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 rounded-xl bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-white">Digital 3D Invitation Web Card</span>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-bold rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">
                  HOT
                </span>
              </div>
              <p className="text-xs text-gray-300 font-medium">
                {t('Interactive flip card with live music ambient track & instant calendar sync.', 'Interaktive Webkarte mit Live-Musik & Kalender-Sync.')}
              </p>
              <div className="mt-3 flex items-center justify-between text-[11px] text-yellow-400 font-bold">
                <span>Try Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating 3D Notification Pill Badge */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-4 right-8 bg-[#2200EE] border border-[#5533FF] px-4 py-2 rounded-full text-xs font-extrabold text-white shadow-[0_0_25px_#2200EE] flex items-center space-x-2 z-20 pointer-events-none"
        >
          <Zap className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
          <span>{t('Scroll Down to Pivot 3D Product 🔄', 'Scrollen zum Drehen 🔄')}</span>
        </motion.div>
      </motion.div>
    </div>
  );
};
