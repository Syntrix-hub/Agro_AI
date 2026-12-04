import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Droplets,
  CloudSun,
  Bot,
  Bug,
  Cpu,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  Eye,
  Check,
  Compass
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { wakeBackend } from '../services/api';

export default function Landing() {
  const shouldReduceMotion = useReducedMotion();
  const { user } = useAuth();

  useEffect(() => {
    wakeBackend();
  }, []);

  // Core Value Capabilities (4 Main Ideas)
  const coreCapabilities = [
    {
      icon: Eye,
      title: 'Understand',
      subtitle: 'Know your crop and field condition.',
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      desc: 'Get clarity on canopy health, soil moisture levels, and vegetation status across all farm plots.'
    },
    {
      icon: CloudSun,
      title: 'Predict',
      subtitle: 'Understand weather and upcoming conditions.',
      color: 'text-teal-400',
      bg: 'bg-teal-500/10',
      border: 'border-teal-500/20',
      desc: 'Anticipate rainfall windows, temperature fluctuations, and humidity-driven disease risks.'
    },
    {
      icon: Droplets,
      title: 'Decide',
      subtitle: 'Make smarter irrigation and input decisions.',
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
      desc: 'Determine optimal irrigation runtimes and targeted fertilizer requirements to prevent waste.'
    },
    {
      icon: Bot,
      title: 'Act',
      subtitle: 'Get prioritized recommendations from your AI farm co-pilot.',
      color: 'text-emerald-300',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      desc: 'Receive clear, prioritized daily action items synthesized from your real field signals.'
    }
  ];

  // How AgroVision Works (4-Step Visual Flow)
  const workflowSteps = [
    {
      step: '01',
      title: 'SET UP YOUR FARM',
      desc: 'Add farm location, area, crop and soil information to build your digital field profile.',
      icon: MapPin,
      color: 'text-emerald-400',
      badgeBg: 'bg-emerald-500/10'
    },
    {
      step: '02',
      title: 'CONNECT YOUR DATA',
      desc: 'Weather, IoT sensors, crop images and field information flow into the platform.',
      icon: Cpu,
      color: 'text-teal-400',
      badgeBg: 'bg-teal-500/10'
    },
    {
      step: '03',
      title: 'AI ANALYZES YOUR FARM',
      desc: 'AI models combine available farm information and evaluate cross-field conditions.',
      icon: Sparkles,
      color: 'text-cyan-400',
      badgeBg: 'bg-cyan-500/10'
    },
    {
      step: '04',
      title: 'GET PRACTICAL ACTIONS',
      desc: 'Receive recommendations, alerts and a daily farm plan tailored to your field needs.',
      icon: CheckCircle2,
      color: 'text-emerald-300',
      badgeBg: 'bg-emerald-500/10'
    }
  ];

  // Why AgroVision AI (4 Principles)
  const principles = [
    {
      title: 'Farmer First',
      desc: 'Simple actions instead of complicated data.',
      detail: 'Clear, actionable advisories designed for practical decisions in the field rather than complex raw numbers.',
      icon: CheckCircle2,
      color: 'text-emerald-400'
    },
    {
      title: 'Context Aware',
      desc: 'Recommendations use your farm conditions when data is available.',
      detail: 'Advisories dynamically adapt based on your specific crop stage, soil profile, and localized microclimate.',
      icon: Compass,
      color: 'text-teal-400'
    },
    {
      title: 'AI Assisted',
      desc: 'AI helps analyze information and prioritize actions.',
      detail: 'Synthesizes multiple field signals into a single daily plan, highlighting urgent tasks first.',
      icon: Bot,
      color: 'text-cyan-400'
    },
    {
      title: 'Transparent',
      desc: 'When information is missing or uncertain, the system should make that clear.',
      detail: 'Confidence indicators and clear data notices ensure you always know the basis of every recommendation.',
      icon: ShieldCheck,
      color: 'text-emerald-300'
    }
  ];

  // 3 Feature Categories (Explore Ecosystem)
  const ecosystemCategories = [
    {
      icon: Eye,
      title: 'Farm Intelligence',
      badge: 'Crop & Agronomy',
      color: 'text-emerald-400',
      desc: 'Crop health, recommendations and yield insights.',
      items: ['AI Crop Disease Detection', 'Soil-Matched Crop Suitability', 'Harvest Yield Forecasting']
    },
    {
      icon: CloudSun,
      title: 'Environmental Intelligence',
      badge: 'Climate & Water',
      color: 'text-teal-400',
      desc: 'Weather, irrigation and field monitoring.',
      items: ['Hyperlocal Weather Radar', 'Smart Irrigation Scheduling', 'Wireless IoT Soil Telemetry']
    },
    {
      icon: Bot,
      title: 'AI Farm Management',
      badge: 'Operations & Co-Pilot',
      color: 'text-cyan-400',
      desc: 'AI Farm Agent, farm planning, ledger and analytics.',
      items: ['Autonomous Farm Co-Pilot', 'Daily Action Prioritization', 'Input Expense & Harvest Ledger']
    }
  ];

  const projectGallery = [
    {
      src: '/assets/home-farm-hero.jpg',
      alt: 'Hands holding rich fertile soil with a vibrant green seedling in warm sunlight',
      tag: 'Soil & Crop Foundation',
      title: 'Precision Soil & Yield AI',
      desc: 'Soil NPK, pH suitability, crop recommendations, and harvest yield forecasting tailored to every acre.',
      accent: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/15'
    },
    {
      src: '/assets/login-farm-1.jpg',
      alt: 'Precision drip irrigation lines and wireless IoT soil sensor in sunlit crop rows',
      tag: 'ESP32 IoT Telemetry',
      title: 'Smart Sensors & Borewell Control',
      desc: 'Live ESP32 capacitive moisture, DS18B20 soil temp, DHT22 microclimate sensing, and automated irrigation.',
      accent: 'text-teal-300 border-teal-500/30 bg-teal-500/15'
    },
    {
      src: '/assets/login-farm-2.jpg',
      alt: 'Farmer inspecting healthy green crops with a digital tablet in a smart farm',
      tag: 'AI Farm Co-Pilot',
      title: 'Leaf Pathology & Daily Plans',
      desc: '95.03% accurate MobileNetV2 crop disease scanning paired with daily action guidance in 11 Indian languages.',
      accent: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/15'
    },
    {
      src: '/assets/login-farm-3.jpg',
      alt: 'Terraced green agricultural fields with morning mist and irrigation at sunrise',
      tag: 'Climate & Water',
      title: 'Hyperlocal Weather & FAO-56',
      desc: 'Open-Meteo live meteorological radar combined with FAO-56 crop water depletion physics to save water.',
      accent: 'text-emerald-200 border-emerald-400/30 bg-emerald-400/15'
    }
  ];

  return (
    <div className="space-y-20 sm:space-y-28 pb-20 selection:bg-emerald-500 selection:text-black">
      {/* ========================================================================= */}
      {/* 1. CENTERED HERO SHOWCASE WITH ATTRACTIVE FARMING IMAGE & LIVE PREVIEW */}
      {/* ========================================================================= */}
      <section className="relative pt-8 sm:pt-12 pb-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Ambient Radial Spotlight behind Centered Visual */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[540px] sm:w-[760px] h-[380px] bg-gradient-to-tr from-emerald-500/18 via-teal-400/12 to-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
          {/* Status Pill */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E1E18]/90 border border-[#10B981]/30 text-[#10B981] text-[11px] sm:text-xs font-mono font-semibold shadow-lg shadow-emerald-950/30 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span>AI-POWERED SMART AGRICULTURE ECOSYSTEM</span>
          </motion.div>

          {/* CENTERPIECE: Attractive Smart Agriculture Hero Image */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl mx-auto flex flex-col items-center justify-center"
          >
            <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden bg-[#0E1E18] border border-emerald-500/35 shadow-[0_24px_70px_-15px_rgba(16,185,129,0.28)] group">
              <img
                src="/assets/home-farm-hero.jpg"
                alt="Hands cradling rich fertile soil and a vibrant green seedling in sunlit farmland"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08120E]/85 via-transparent to-black/15" />

              {/* Subtle Floating Bottom Overlay Tag */}
              <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                <span className="px-3 py-1 rounded-full bg-[#08120E]/80 border border-emerald-500/35 text-emerald-300 backdrop-blur-md font-semibold">
                  Cultivating Intelligence • Growing Sustainability
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#08120E]/80 border border-teal-500/30 text-teal-300 backdrop-blur-md">
                  IoT + ML Precision Farming
                </span>
              </div>
            </div>

            {/* Quick Capability Micro-Pills */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono">
              <span className="px-2.5 py-1 rounded-full bg-[#0E1E18] border border-[#1B382D] text-emerald-300">
                5 Production ML Models
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#0E1E18] border border-[#1B382D] text-teal-300">
                Live ESP32 IoT Telemetry
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#0E1E18] border border-[#1B382D] text-cyan-300">
                11 Indian Languages
              </span>
            </div>
          </motion.div>

          {/* Hero Headline & Subtitle */}
          <div className="space-y-3">
            <motion.h1
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-bold font-heading text-[#F3F7F5] tracking-tight leading-[1.12]"
            >
              Smarter Farms.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300">
                Better Decisions.
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.14 }}
              className="text-sm sm:text-base text-[#8FA59B] leading-relaxed max-w-2xl mx-auto"
            >
              AgroVision AI unites real-time ESP32 field sensors, hyperlocal weather radar, computer-vision crop diagnostics, and an autonomous AI Farm Co-Pilot into one clear command center.
            </motion.p>
          </div>

          {/* Centered Action Buttons */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-1"
          >
            <Link
              to={user ? "/dashboard" : "/register"}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-[#08120E] font-bold text-xs sm:text-sm shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span>{user ? "Open Farm Dashboard" : "Get Started Free"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0E1E18]/90 hover:bg-[#162E25] text-[#F3F7F5] border border-[#1B382D] hover:border-emerald-500/40 text-xs sm:text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span>Explore AgroVision</span>
              <ChevronRight className="w-4 h-4 text-emerald-400" />
            </a>
          </motion.div>
        </div>

        {/* Centered Live Intelligence Preview Strip */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22 }}
          className="relative z-10 mt-10 sm:mt-12 max-w-5xl mx-auto rounded-2xl bg-gradient-to-b from-[#0E1E18]/95 to-[#0A1712]/95 border border-[#1B382D] hover:border-emerald-500/35 p-5 sm:p-6 shadow-2xl shadow-black/60 transition-colors"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#1B382D]">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono font-bold tracking-wider text-[#F3F7F5] uppercase">
                LIVE FARM INTELLIGENCE PREVIEW
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
              Hardware + ML Telemetry Sync
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 py-4">
            <div className="p-3.5 rounded-xl bg-[#08120E] border border-[#1B382D] space-y-1.5">
              <span className="text-[11px] text-[#8FA59B] font-medium">Farm Health</span>
              <div className="flex items-center justify-between">
                <span className="text-lg font-mono font-bold text-[#F3F7F5]">88/100</span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">Optimal</span>
              </div>
              <div className="w-full h-1.5 bg-[#0E1E18] rounded-full overflow-hidden">
                <div className="w-[88%] h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#08120E] border border-[#1B382D] space-y-1">
              <span className="text-[11px] text-[#8FA59B] font-medium">Soil Moisture (ESP32)</span>
              <div className="flex items-center gap-1.5 text-lg font-mono font-bold text-teal-300">
                <Droplets className="w-4 h-4 text-teal-400" />
                <span>41% VWC</span>
              </div>
              <span className="text-[10px] text-[#8FA59B] block">Root zone balanced</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#08120E] border border-[#1B382D] space-y-1">
              <span className="text-[11px] text-[#8FA59B] font-medium">Microclimate Radar</span>
              <div className="flex items-center gap-1.5 text-lg font-bold text-amber-300">
                <CloudSun className="w-4 h-4 text-amber-400" />
                <span>28.4°C</span>
              </div>
              <span className="text-[10px] text-[#8FA59B] block">Open-Meteo Live Feed</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#08120E] border border-[#1B382D] space-y-1">
              <span className="text-[11px] text-[#8FA59B] font-medium">Crop Pathology AI</span>
              <div className="flex items-center gap-1.5 text-lg font-bold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>Healthy</span>
              </div>
              <span className="text-[10px] text-[#8FA59B] block">95.03% MobileNetV2</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-transparent border border-emerald-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-[#F3F7F5]/95">
              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong className="text-emerald-300">AI Insight:</strong> Soil moisture and crop stage are balanced — schedule next drip check tomorrow morning (6:00 AM – 8:30 AM).
              </span>
            </div>
            <span className="text-[10px] text-[#8FA59B]/70 font-mono shrink-0">
              Illustrative Farm Preview
            </span>
          </div>
        </motion.div>
      </section>

      {/* ========================================================================= */}
      {/* 1B. REALISTIC PROJECT SHOWCASE GALLERY (AGROVISION IN THE FIELD) */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold">
            AGROVISION IN THE FIELD
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F3F7F5] tracking-tight">
            Where real farming meets intelligent technology.
          </h2>
          <p className="text-xs sm:text-sm text-[#8FA59B] leading-relaxed">
            Built for real fields—connecting ESP32 hardware sensors, machine learning diagnostics, weather intelligence, and sustainable irrigation in one ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projectGallery.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.35, delay: idx * 0.07 }}
              className="group rounded-2xl bg-[#0E1E18] border border-[#1B382D] hover:border-emerald-500/45 overflow-hidden shadow-xl shadow-black/40 hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#08120E]">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1E18] via-transparent to-black/25" />
                <span className={`absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border backdrop-blur-md ${item.accent}`}>
                  {item.tag}
                </span>
              </div>
              <div className="p-5 space-y-1.5 flex-1">
                <h3 className="text-base sm:text-lg font-bold font-heading text-[#F3F7F5] group-hover:text-emerald-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#8FA59B] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. VALUE PROPOSITION: 4 Core Capabilities */}
      {/* ========================================================================= */}
      <section id="core-value" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/10 border border-[#10B981]/20 text-[#10B981] text-xs font-mono font-semibold">
            CORE CAPABILITIES
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F3F7F5] tracking-tight">
            From farm data to practical decisions.
          </h2>
          <p className="text-xs sm:text-sm text-[#8FA59B] leading-relaxed">
            AgroVision AI connects information from your farm and turns it into clear, actionable guidance.
          </p>
        </div>

        {/* 4 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {coreCapabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.title}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                className="p-5 rounded-2xl bg-gradient-to-b from-[#0E1E18] to-[#0B1712] border border-[#1B382D] hover:border-emerald-500/45 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/30 transition-all duration-200 group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className={`w-9 h-9 rounded-lg ${cap.bg} border ${cap.border} flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${cap.color}`} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#F3F7F5] group-hover:text-emerald-300 transition-colors">
                      {cap.title}
                    </h3>
                    <p className="text-xs font-semibold text-emerald-400/90 mt-0.5">
                      {cap.subtitle}
                    </p>
                  </div>
                  <p className="text-xs text-[#8FA59B] leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. HOW AGROVISION WORKS (4-Step Visual Flow) */}
      {/* ========================================================================= */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-mono font-semibold">
            THE PROCESS
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F3F7F5] tracking-tight">
            How AgroVision AI works
          </h2>
          <p className="text-xs sm:text-sm text-[#8FA59B]">
            A continuous intelligence cycle transforming field signals into daily farm actions.
          </p>
        </div>

        {/* 4-Step Sequence */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {workflowSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className="p-5 rounded-2xl bg-gradient-to-b from-[#0E1E18] to-[#0B1712] border border-[#1B382D] relative overflow-hidden flex flex-col justify-between group hover:border-teal-500/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-950/25 transition-all duration-200"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-mono font-bold text-emerald-400/80">
                      {step.step}
                    </span>
                    <div className={`p-1.5 rounded-md ${step.badgeBg}`}>
                      <Icon className={`w-4 h-4 ${step.color}`} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-mono font-bold text-[#F3F7F5] tracking-wider uppercase">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#8FA59B] mt-2 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. AI FARM CO-PILOT SECTION */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0E1E18] border border-[#1B382D] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: AI Farm Agent Story */}
            <div className="lg:col-span-6 space-y-4 text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-mono font-semibold">
                <Bot className="w-3.5 h-3.5" />
                <span>AI FARM CO-PILOT</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F3F7F5] tracking-tight">
                Your digital farm co-pilot.
              </h2>

              <p className="text-xs sm:text-sm text-[#8FA59B] leading-relaxed">
                Instead of checking every farming condition separately, AgroVision AI brings important information together and helps prioritize what needs your attention.
              </p>

              <div className="pt-2">
                <Link
                  to="/ai-farming"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-xs font-bold transition-all duration-200"
                >
                  <span>Explore AI Farming</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Column: Today's Farm Plan Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-xl bg-[#08120E] border border-[#1B382D] p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-[#1B382D]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold tracking-wider text-[#F3F7F5]">
                      TODAY'S FARM PLAN
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#1B382D]/50 text-[#8FA59B] border border-[#1B382D]">
                    Example AI Farm Plan
                  </span>
                </div>

                {/* Plan Items */}
                <div className="space-y-2.5">
                  <div className="p-3 rounded-lg bg-[#0E1E18] border border-amber-500/20 flex items-start gap-3">
                    <span className="text-base mt-0.5">🌧</span>
                    <div className="space-y-0.5 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#F3F7F5]">Delay irrigation</span>
                        <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded">
                          Action
                        </span>
                      </div>
                      <p className="text-[11px] text-[#8FA59B]">
                        Rain is expected.
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-[#0E1E18] border border-emerald-500/20 flex items-start gap-3">
                    <span className="text-base mt-0.5">🌱</span>
                    <div className="space-y-0.5 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#F3F7F5]">Inspect crop leaves</span>
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                          Attention
                        </span>
                      </div>
                      <p className="text-[11px] text-[#8FA59B]">
                        Humidity conditions require attention.
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-[#0E1E18] border border-teal-500/20 flex items-start gap-3">
                    <span className="text-base mt-0.5">💧</span>
                    <div className="space-y-0.5 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#F3F7F5]">Monitor soil moisture</span>
                        <span className="text-[10px] font-mono text-teal-400 bg-teal-500/10 px-1.5 py-0.5 rounded">
                          Stable
                        </span>
                      </div>
                      <p className="text-[11px] text-[#8FA59B]">
                        Current conditions are adequate.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. CROP + WEATHER INTELLIGENCE (Combined Visual Section) */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono font-semibold">
            FIELD REASONING
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F3F7F5] tracking-tight">
            Understand what your farm conditions mean.
          </h2>
          <p className="text-xs sm:text-sm text-[#8FA59B]">
            AgroVision combines environmental indicators to generate clear agronomic actions.
          </p>
        </div>

        {/* Combined Intelligence Flow */}
        <div className="p-6 rounded-2xl bg-[#0E1E18] border border-[#1B382D] space-y-6">
          {/* Signal Synthesis Banner */}
          <div className="p-3.5 rounded-xl bg-[#08120E] border border-[#1B382D] flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-mono text-center">
            <span className="px-2.5 py-1 rounded bg-[#1B382D]/40 text-[#F3F7F5]">Weather</span>
            <span className="text-emerald-400 font-bold">+</span>
            <span className="px-2.5 py-1 rounded bg-[#1B382D]/40 text-[#F3F7F5]">Crop Condition</span>
            <span className="text-emerald-400 font-bold">+</span>
            <span className="px-2.5 py-1 rounded bg-[#1B382D]/40 text-[#F3F7F5]">Soil / IoT</span>
            <span className="text-emerald-400 font-bold">+</span>
            <span className="px-2.5 py-1 rounded bg-[#1B382D]/40 text-[#F3F7F5]">Farm Context</span>
            <span className="text-emerald-400 font-bold text-sm">➔</span>
            <span className="px-3 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
              AI Intelligence ➔ Actionable Guidance
            </span>
          </div>

          {/* 3 Illustrative Scenario Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#08120E] border border-[#1B382D] space-y-2">
              <div className="text-xs font-mono font-bold text-amber-400">
                Rain expected
              </div>
              <div className="text-sm font-bold text-[#F3F7F5] flex items-center gap-1.5">
                <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Delay irrigation</span>
              </div>
              <p className="text-xs text-[#8FA59B] leading-relaxed">
                Prevents field waterlogging and saves pump electricity by utilizing forecasted precipitation.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#08120E] border border-[#1B382D] space-y-2">
              <div className="text-xs font-mono font-bold text-teal-400">
                High humidity
              </div>
              <div className="text-sm font-bold text-[#F3F7F5] flex items-center gap-1.5">
                <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Inspect crop for fungal symptoms</span>
              </div>
              <p className="text-xs text-[#8FA59B] leading-relaxed">
                Alerts you to inspect lower leaves early before spore proliferation damages yield.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#08120E] border border-[#1B382D] space-y-2">
              <div className="text-xs font-mono font-bold text-cyan-400">
                Low soil moisture
              </div>
              <div className="text-sm font-bold text-[#F3F7F5] flex items-center gap-1.5">
                <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Check irrigation requirement</span>
              </div>
              <p className="text-xs text-[#8FA59B] leading-relaxed">
                Calculates precise water volume based on root depth to protect vegetative growth.
              </p>
            </div>
          </div>

          <div className="text-[11px] text-center text-[#8FA59B]/70 font-mono">
            * Illustrative examples demonstrating multi-signal reasoning logic.
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. AI CROP ANALYSIS (3-Layer Pipeline) */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold">
            IMAGE INTELLIGENCE
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F3F7F5] tracking-tight">
            See what is happening to your crops.
          </h2>
          <p className="text-xs sm:text-sm text-[#8FA59B]">
            Upload a leaf, plant, fruit or seed image to diagnose symptoms and receive agricultural advice.
          </p>
        </div>

        {/* 3-Layer Visual Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-[#0E1E18] border border-[#1B382D] space-y-3 relative group hover:border-emerald-500/30 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-emerald-400 font-bold">LAYER 01</span>
              <Eye className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#F3F7F5]">AI Vision</h3>
              <p className="text-xs text-emerald-400/90 font-medium">"What is this?"</p>
            </div>
            <p className="text-xs text-[#8FA59B] leading-relaxed">
              Identifies the crop species and image quality.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#0E1E18] border border-[#1B382D] space-y-3 relative group hover:border-teal-500/30 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-teal-400 font-bold">LAYER 02</span>
              <Bug className="w-4 h-4 text-teal-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#F3F7F5]">ML Disease Model</h3>
              <p className="text-xs text-teal-400/90 font-medium">"What could be wrong?"</p>
            </div>
            <p className="text-xs text-[#8FA59B] leading-relaxed">
              Analyzes supported disease conditions and symptoms.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#0E1E18] border border-[#1B382D] space-y-3 relative group hover:border-cyan-500/30 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-cyan-400 font-bold">LAYER 03</span>
              <Sparkles className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#F3F7F5]">Agricultural Intelligence</h3>
              <p className="text-xs text-cyan-400/90 font-medium">"What should I do?"</p>
            </div>
            <p className="text-xs text-[#8FA59B] leading-relaxed">
              Provides practical guidance and preventive treatment steps.
            </p>
          </div>
        </div>

        <div className="text-center pt-6">
          <Link
            to="/features"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0E1E18] hover:bg-[#1B382D]/40 text-[#F3F7F5] border border-[#1B382D] text-xs font-medium transition-all"
          >
            <span>Explore Crop Health</span>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
          </Link>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. FARM INTELLIGENCE PREVIEW (Dashboard Preview Section) */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold">
            UNIFIED VIEW
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F3F7F5] tracking-tight">
            One view of your farm.
          </h2>
          <p className="text-xs sm:text-sm text-[#8FA59B]">
            A unified dashboard bringing all your critical farm telemetry together in one place.
          </p>
        </div>

        {/* Dashboard Preview Shell */}
        <div className="rounded-2xl bg-[#0E1E18] border border-[#1B382D] p-5 sm:p-7 shadow-2xl shadow-black/50 space-y-6">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1B382D]">
            <div className="flex items-center gap-3">
              <span className="text-lg">🌾</span>
              <div>
                <h3 className="text-sm font-bold text-[#F3F7F5]">Green Valley Farms — Plot A</h3>
                <p className="text-[11px] text-[#8FA59B]">4.5 Acres • Silt Loam Soil • Tomato (Vegetative)</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded text-[11px] font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
              Dashboard Preview
            </span>
          </div>

          {/* 4 Quick Stat Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-lg bg-[#08120E] border border-[#1B382D]">
              <div className="text-[11px] text-[#8FA59B]">Farm Health</div>
              <div className="text-base font-bold font-mono text-emerald-400 mt-1">88</div>
              <div className="text-[10px] text-[#8FA59B] mt-0.5">Optimal condition</div>
            </div>
            <div className="p-3 rounded-lg bg-[#08120E] border border-[#1B382D]">
              <div className="text-[11px] text-[#8FA59B]">Weather</div>
              <div className="text-base font-bold font-mono text-[#F3F7F5] mt-1">Rain</div>
              <div className="text-[10px] text-amber-400 mt-0.5">Precipitation expected</div>
            </div>
            <div className="p-3 rounded-lg bg-[#08120E] border border-[#1B382D]">
              <div className="text-[11px] text-[#8FA59B]">Crop Health</div>
              <div className="text-base font-bold font-mono text-emerald-400 mt-1">Healthy</div>
              <div className="text-[10px] text-[#8FA59B] mt-0.5">Diagnostic clear</div>
            </div>
            <div className="p-3 rounded-lg bg-[#08120E] border border-[#1B382D]">
              <div className="text-[11px] text-[#8FA59B]">Soil Moisture</div>
              <div className="text-base font-bold font-mono text-teal-300 mt-1">41%</div>
              <div className="text-[10px] text-teal-400 mt-0.5">Root zone normal</div>
            </div>
          </div>

          {/* 2-Column Overview: Actions & AI Insight */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-6 p-4 rounded-xl bg-[#08120E] border border-[#1B382D] space-y-2.5">
              <div className="text-xs font-mono font-bold text-[#F3F7F5] flex items-center justify-between">
                <span>TODAY'S ACTIONS</span>
                <span className="text-[10px] text-emerald-400">2 Items Active</span>
              </div>
              <div className="space-y-2">
                <div className="p-2.5 rounded bg-[#0E1E18] border border-[#1B382D] flex items-center justify-between text-xs">
                  <span className="text-[#F3F7F5]">Postpone drip irrigation for 24h</span>
                  <span className="text-[10px] font-mono text-amber-400">Rain Alert</span>
                </div>
                <div className="p-2.5 rounded bg-[#0E1E18] border border-[#1B382D] flex items-center justify-between text-xs">
                  <span className="text-[#F3F7F5]">Inspect tomato foliage for blight</span>
                  <span className="text-[10px] font-mono text-teal-400">Humidity Alert</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 p-4 rounded-xl bg-[#08120E] border border-[#1B382D] space-y-2.5 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono font-bold text-emerald-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>AI INSIGHT</span>
                </div>
                <p className="text-xs text-[#8FA59B] mt-2 leading-relaxed">
                  "Weather and soil moisture sensors indicate adequate field hydration. High relative humidity elevates fungal vulnerability. Recommended action: inspect lower leaves before next fertilization cycle."
                </p>
              </div>
              <div className="text-[10px] text-emerald-400/80 font-mono">
                Generated from microclimate + soil telemetry
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-2 text-center">
            <Link
              to={user ? "/dashboard" : "/login"}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-[#08120E] font-bold text-xs sm:text-sm shadow-md shadow-emerald-500/15 transition-all"
            >
              <span>{user ? "Open Dashboard" : "Enter AgroVision AI"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. WHY AGROVISION AI (4 Principles) */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold">
            PHILOSOPHY
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F3F7F5] tracking-tight">
            Built around the farmer.
          </h2>
          <p className="text-xs sm:text-sm text-[#8FA59B]">
            Four core principles guiding every recommendation and feature.
          </p>
        </div>

        {/* 4 Principle Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {principles.map((pr, idx) => {
            const Icon = pr.icon;
            return (
              <motion.div
                key={pr.title}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                className="p-5 rounded-xl bg-[#0E1E18] border border-[#1B382D] space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${pr.color}`} />
                    <h3 className="text-sm font-bold text-[#F3F7F5]">{pr.title}</h3>
                  </div>
                  <p className="text-xs font-semibold text-emerald-400/90">
                    {pr.desc}
                  </p>
                  <p className="text-xs text-[#8FA59B] leading-relaxed">
                    {pr.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. FEATURE PREVIEW (3 Categories Only) */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-mono font-semibold">
            ECOSYSTEM OVERVIEW
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F3F7F5] tracking-tight">
            Explore the AgroVision ecosystem
          </h2>
          <p className="text-xs sm:text-sm text-[#8FA59B]">
            Three interconnected pillars providing end-to-end farm intelligence.
          </p>
        </div>

        {/* 3 Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ecosystemCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className="p-6 rounded-2xl bg-gradient-to-b from-[#0E1E18] to-[#0B1712] border border-[#1B382D] hover:border-emerald-500/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/30 transition-all duration-200 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-[#08120E] border border-[#1B382D] flex items-center justify-center">
                      <Icon className={`w-4 h-4 ${cat.color}`} />
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#1B382D]/40 text-[#8FA59B]">
                      {cat.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#F3F7F5]">{cat.title}</h3>
                    <p className="text-xs text-[#8FA59B] mt-1">{cat.desc}</p>
                  </div>

                  {/* Feature Highlights */}
                  <div className="space-y-1.5 pt-1">
                    {cat.items.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-[#F3F7F5]/90">
                        <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center pt-8">
          <Link
            to="/features"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs sm:text-sm font-bold transition-all"
          >
            <span>View All Features</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10. FINAL CALL TO ACTION */}
      {/* ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-b from-[#0E1E18] to-[#08120E] border border-[#1B382D] p-8 sm:p-10 text-center space-y-5 shadow-xl">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6 text-emerald-400" />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F3F7F5] tracking-tight">
              Ready to make better decisions for your farm?
            </h2>
            <p className="text-xs sm:text-sm text-[#8FA59B] leading-relaxed">
              Set up your farm and let AgroVision AI turn your farm data into practical intelligence.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to={user ? "/dashboard" : "/register"}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-[#08120E] font-bold text-xs sm:text-sm shadow-md shadow-emerald-500/20 transition-all active:scale-[0.98]"
            >
              <span>{user ? "Go to Dashboard" : "Get Started Free"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {!user && (
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0E1E18] hover:bg-[#1B382D]/40 text-[#F3F7F5] border border-[#1B382D] text-xs sm:text-sm font-medium transition-all active:scale-[0.98]"
              >
                <span>Sign In</span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
