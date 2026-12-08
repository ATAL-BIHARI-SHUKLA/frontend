"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Clock,
  Video,
  Check,
  X,
  Plus,
  Minus,
  Play,
  Gift,
  Sparkles,
  ShieldCheck,
  BrainCircuit,
  BarChart3,
  Bot,
  Cloud,
  Code2,
  Database,
  Cpu,
  Layers,
  Terminal,
  GitBranch,
  ServerCog,
  FileSpreadsheet,
  GraduationCap,
  Briefcase,
  TrendingDown,
  AlertCircle,
  AlertTriangle,
  Award,
  PlayCircle,
  Calculator,
  Hourglass,
  MessageCircle,
  ClipboardList,
  Headphones,
  CheckSquare,
  Workflow,
  Target,
  Compass,
  Map as MapIcon,
  Rocket,
  Wrench,
  LineChart,
  FileSearch,
  UserMinus,
  BarChart2,
  MessageSquareCode,
  CheckCircle2,
  BadgeCheck,
  Tv,
  Users,
  BookOpen,
  Trophy,
  Star,
  TrendingUp,
  XCircle,
  FileText,
  ListChecks,
  FileBadge,
  RotateCcw,
  UserCheck,
  LifeBuoy,
  Mail,
  BellRing,
} from "lucide-react";
import {
  WEBINAR_TARGET_DATE,
  SECTION_3_SPEAKER,
  SECTION_4_ROADMAPS,
  SECTION_5_TECH_STACK,
  SECTION_6_UNCOMFORTABLE_TRUTH,
  SECTION_7_WHY_STUCK,
  SECTION_8_NIGHT_QUESTIONS,
  SECTION_9_AI_CHANGING_JOBS,
  SECTION_10_SPEAKER_VIDEO,
  SECTION_11_DISCOVER,
  SECTION_12_MATHS_CODING,
  SECTION_13_STARTING_POINT,
  SECTION_14_CAREER_LADDER,
  SECTION_15_PROJECTS,
  SECTION_16_INTERVIEWS,
  SECTION_17_INSTRUCTOR,
  SECTION_18_TIMELINE,
  SECTION_19_TRACK_RECORD,
  SECTION_20_STORIES,
  SECTION_21_FOR_YOU,
  SECTION_22_FAQ,
  SECTION_23_TWO_CHOICES,
  SECTION_24_FINAL_CTA,
  SECTION_25_BONUSES,
  SECTION_26_TRUST,
  SECTION_27_SECURE_SEAT,
  SECTION_28_FORM,
  SECTION_29_STICKY_BAR,
} from "@/data/webinarContent";
import RegistrationForm from "@/components/RegistrationForm";
import RegistrationModal from "@/components/RegistrationModal";
import HeroSection from "@/components/HeroSection";
import {
  WaveDivider,
  SkillLevelCell,
  SpeakerVisualSlot,
} from "@/components/VisualHelpers";

interface TimeLeft {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function getTimeLeft(): TimeLeft {
  const diff = Math.max(
    0,
    new Date(WEBINAR_TARGET_DATE).getTime() - Date.now()
  );
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

function PrimaryCtaButton({
  label,
  onClick,
  className = "",
}: {
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7A42BE] to-[#5B2D90] px-6 py-3.5 text-sm font-extrabold tracking-wide text-white shadow-[0_10px_28px_rgba(91,45,144,0.45)] transition hover:brightness-110 active:scale-[0.99] sm:text-base ${className}`}
    >
      <span className="text-center">{label}</span>
      <ArrowRight className="h-4 w-4 shrink-0" />
    </button>
  );
}

const CONTAINER = "mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-10";

const ROADMAP_ICONS = [BrainCircuit, BarChart3, Bot, Cloud];
const TECH_GROUP_ICONS = [Code2, Cpu, Sparkles, ServerCog, FileSpreadsheet];
const TRUTH_ICONS = [GraduationCap, Briefcase, TrendingDown, AlertCircle];
const STUCK_ICONS = [
  AlertCircle,
  Award,
  Clock,
  PlayCircle,
  Calculator,
  Hourglass,
];
const DISCOVER_ICONS = [Target, Compass, MapIcon, Rocket];
const BACKGROUND_ICONS = [GraduationCap, Wrench, Code2, LineChart];
const PROJECT_ICONS = [FileSearch, UserMinus, Bot, BarChart2, ServerCog];
const TIMELINE_ICONS = [Tv, Users, BookOpen, Briefcase, Trophy];
const STAT_ICONS = [Tv, Briefcase, Users, Star, TrendingUp];
const BONUS_ICONS = [FileText, ListChecks, FileBadge, MessageCircle];
const TRUST_ICONS = [
  MessageCircle,
  RotateCcw,
  Video,
  CheckCircle2,
  UserCheck,
  LifeBuoy,
];
const SEAT_STEP_ICONS = [Mail, Video, BellRing, MessageCircle];

export default function WebinarLandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [videoNoticeOpen, setVideoNoticeOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-dvh bg-[#0B1F3A] pb-28 md:pb-32">
      <main className="w-full overflow-x-clip">
        <HeroSection onOpenModal={openModal} timeLeft={timeLeft} />

        {/* ============================================================ */}
        {/* 4. FOUR HIGH-PAYING AI CAREER ROADMAPS (LIGHT)               */}
        {/* ============================================================ */}
        <section className="fade-in-section bg-[#F8F7FC] py-10 text-[#0B1F3A] lg:py-14">
          <div className={CONTAINER}>
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#5B2D90]">
              {SECTION_4_ROADMAPS.label}
            </span>
            <h2 className="mt-2 text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_4_ROADMAPS.headline}
            </h2>
            <p className="mt-1.5 max-w-[70ch] text-sm font-medium text-slate-600 sm:text-base">
              {SECTION_4_ROADMAPS.subline}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {SECTION_4_ROADMAPS.cards.map((card, idx) => {
                const Icon = ROADMAP_ICONS[idx % ROADMAP_ICONS.length];
                return (
                  <div
                    key={card.title}
                    className="flex min-w-0 flex-col justify-between rounded-[18px] border border-slate-200/80 bg-white p-5 shadow-xs transition-transform duration-200 md:hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#5B2D90] text-xs font-extrabold text-white">
                          {card.num}
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5B2D90]/10 text-[#5B2D90]">
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-extrabold text-[#0B1F3A] sm:text-base">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {card.desc}
                      </p>
                    </div>
                    {/* Mini roadmap path line graphic */}
                    <div
                      aria-hidden="true"
                      className="mt-4 flex items-center gap-1.5 pt-2"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#5B2D90]" />
                      <span className="h-0.5 flex-1 bg-gradient-to-r from-[#5B2D90] to-[#C084FC]" />
                      <span className="h-2 w-2 rounded-full bg-[#7A42BE]" />
                      <span className="h-0.5 flex-1 bg-[#C084FC]/50" />
                      <span className="h-2.5 w-2.5 rounded-full border-2 border-[#5B2D90] bg-white" />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-[18px] border border-[#5B2D90]/25 bg-gradient-to-br from-[#0B1F3A] to-[#1A143B] p-5 text-white shadow-md sm:p-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#D8B4FE]">
                {SECTION_4_ROADMAPS.unlockTitle}
              </p>
              <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-slate-200 sm:text-base">
                {SECTION_4_ROADMAPS.unlockBody}
              </p>
              <p className="mt-3 max-w-[70ch] border-t border-white/15 pt-3 text-sm leading-relaxed text-slate-300">
                <strong className="text-white">
                  {SECTION_4_ROADMAPS.unlockNoteLead}
                </strong>{" "}
                {SECTION_4_ROADMAPS.unlockNoteBody}
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 5. TOOLS AND SKILLS (LIGHT WHITE)                            */}
        {/* ============================================================ */}
        <section className="bg-white py-10 text-[#0B1F3A] lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_5_TECH_STACK.headline}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {SECTION_5_TECH_STACK.groups.map((group, idx) => {
                const GroupIcon = TECH_GROUP_ICONS[idx % TECH_GROUP_ICONS.length];
                return (
                  <div
                    key={group.label}
                    className="min-w-0 rounded-[18px] border border-slate-200 bg-[#F8F7FC] p-5 transition-transform duration-200 md:hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#5B2D90]/10 text-[#5B2D90]">
                        <GroupIcon className="h-4 w-4" />
                      </span>
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#5B2D90]">
                        {group.label}
                      </h3>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {group.items.map((item) => (
                        <div
                          key={item}
                          className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0B1F3A] shadow-2xs sm:text-sm"
                        >
                          <Terminal className="h-3.5 w-3.5 shrink-0 text-[#5B2D90]" />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <WaveDivider fromColor="#FFFFFF" toColor="#0B1F3A" />

        {/* ============================================================ */}
        {/* 6. THE UNCOMFORTABLE TRUTH (DARK NAVY)                       */}
        {/* ============================================================ */}
        <section className="bg-[#0B1F3A] py-10 text-white lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_6_UNCOMFORTABLE_TRUTH.title}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {SECTION_6_UNCOMFORTABLE_TRUTH.cards.map((card, idx) => {
                const Icon = TRUTH_ICONS[idx % TRUTH_ICONS.length];
                return (
                  <div
                    key={card.lead}
                    className="flex min-w-0 items-start gap-3.5 rounded-[18px] border border-white/10 bg-[#12294A] p-5 transition-transform duration-200 md:hover:-translate-y-0.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5B2D90]/30 text-[#C084FC]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="max-w-[70ch] text-sm leading-relaxed text-slate-200 sm:text-base">
                      <strong className="text-[#C084FC]">{card.lead}</strong>{" "}
                      {card.body}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="mt-6 max-w-[70ch] text-sm font-semibold leading-relaxed text-slate-200 sm:text-base">
              {SECTION_6_UNCOMFORTABLE_TRUTH.bridgeLine}
            </p>

            <div className="mt-5 max-w-[420px]">
              <PrimaryCtaButton
                label={SECTION_6_UNCOMFORTABLE_TRUTH.button}
                onClick={openModal}
              />
            </div>

            <p className="mt-3 text-xs font-medium text-slate-400 sm:text-sm">
              {SECTION_6_UNCOMFORTABLE_TRUTH.meta}
            </p>
          </div>
        </section>

        <WaveDivider fromColor="#0B1F3A" toColor="#F8F7FC" />

        {/* ============================================================ */}
        {/* 7. WHY ARE YOU STUCK? (LIGHT)                                */}
        {/* ============================================================ */}
        <section className="bg-[#F8F7FC] py-10 text-[#0B1F3A] lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_7_WHY_STUCK.headline}
            </h2>
            <p className="mt-2 max-w-[70ch] text-sm text-slate-600 sm:text-base">
              {SECTION_7_WHY_STUCK.subline}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {SECTION_7_WHY_STUCK.cards.map((card, idx) => {
                const Icon = STUCK_ICONS[idx % STUCK_ICONS.length];
                return (
                  <div
                    key={card.title}
                    className="flex min-w-0 flex-col justify-between rounded-[18px] border border-slate-200 bg-white p-5 shadow-xs transition-transform duration-200 md:hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-extrabold text-[#5B2D90] sm:text-base">
                          {card.num} {card.title}
                        </h3>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#5B2D90]/10 text-[#5B2D90]">
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {card.body}
                      </p>
                    </div>
                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-rose-200/70 bg-rose-50/70 px-3 py-2.5 text-sm leading-relaxed text-[#0B1F3A]">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      <p>
                        <strong className="text-rose-700">Result:</strong>{" "}
                        {card.result}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <WaveDivider fromColor="#F8F7FC" toColor="#0B1F3A" />

        {/* ============================================================ */}
        {/* 8. THE QUESTIONS THAT KEEP YOU UP AT NIGHT (DARK NAVY)       */}
        {/* ============================================================ */}
        <section className="bg-[#0B1F3A] py-10 text-white lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_8_NIGHT_QUESTIONS.title}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {SECTION_8_NIGHT_QUESTIONS.items.map((item) => (
                <div
                  key={item.who}
                  className="relative min-w-0 rounded-[18px] rounded-tl-xs border border-white/15 bg-[#12294A] p-5 shadow-md"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 text-[#C084FC]" />
                    <strong className="text-xs font-extrabold uppercase tracking-wider text-[#C084FC]">
                      {item.who}
                    </strong>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                    {item.question}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[18px] border border-[#7A42BE]/50 bg-[#5B2D90]/25 p-6 text-center shadow-[0_0_32px_rgba(91,45,144,0.3)]">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-300">
                {SECTION_8_NIGHT_QUESTIONS.answerPrefix}
              </p>
              <p className="mt-1 animate-pulse text-4xl font-extrabold text-[#C084FC] sm:text-5xl">
                {SECTION_8_NIGHT_QUESTIONS.answerBig}
              </p>
              <p className="mx-auto mt-2 max-w-[70ch] text-sm font-semibold text-white sm:text-base">
                {SECTION_8_NIGHT_QUESTIONS.answerRest}
              </p>
            </div>
          </div>
        </section>

        <WaveDivider fromColor="#0B1F3A" toColor="#FFFFFF" />

        {/* ============================================================ */}
        {/* 9. AI IS NOT TAKING JOBS, IT'S CHANGING THEM (LIGHT)         */}
        {/* ============================================================ */}
        <section className="bg-white py-10 text-[#0B1F3A] lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_9_AI_CHANGING_JOBS.headline}
            </h2>

            <div className="mt-5 grid grid-cols-1 items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
              <div className="min-w-0 rounded-[18px] border border-rose-200 bg-rose-50/70 p-5 opacity-90">
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-4 w-4 text-rose-600" />
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-rose-700">
                    {SECTION_9_AI_CHANGING_JOBS.automatedTitle}
                  </h3>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-3 flex items-center gap-2 text-rose-400"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  <Headphones className="h-4 w-4" />
                  <CheckSquare className="h-4 w-4" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {SECTION_9_AI_CHANGING_JOBS.automatedText}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="flex items-center justify-center py-1 text-[#5B2D90]"
              >
                <ArrowRight className="h-6 w-6 rotate-90 md:rotate-0" />
              </div>

              <div className="min-w-0 rounded-[18px] border-2 border-[#5B2D90]/35 bg-[#F8F7FC] p-5 shadow-sm">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#5B2D90]" />
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#5B2D90]">
                    {SECTION_9_AI_CHANGING_JOBS.growingTitle}
                  </h3>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-3 flex items-center gap-2 text-[#5B2D90]"
                >
                  <Cpu className="h-4 w-4" />
                  <Database className="h-4 w-4" />
                  <Workflow className="h-4 w-4" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {SECTION_9_AI_CHANGING_JOBS.growingText}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-[70ch] rounded-[18px] border border-slate-200 bg-[#F8F7FC] p-5 text-sm font-semibold leading-relaxed text-[#0B1F3A] sm:text-base">
              <strong className="text-[#5B2D90]">Message:</strong>{" "}
              {SECTION_9_AI_CHANGING_JOBS.message}
            </p>
          </div>
        </section>

        <WaveDivider fromColor="#FFFFFF" toColor="#0B1F3A" />

        {/* ============================================================ */}
        {/* 10. MESSAGE FROM THE SPEAKER (DARK NAVY)                     */}
        {/* ============================================================ */}
        <section className="bg-[#0B1F3A] py-10 text-white lg:py-14">
          <div className={CONTAINER}>
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#D8B4FE]">
              {SECTION_10_SPEAKER_VIDEO.label}
            </span>
            <h2 className="mt-2 max-w-[70ch] text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_10_SPEAKER_VIDEO.headline}
            </h2>

            <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-2">
              <div>
                <button
                  type="button"
                  onClick={() => setVideoNoticeOpen((prev) => !prev)}
                  className="relative flex aspect-video min-h-[200px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[18px] border border-white/15 bg-gradient-to-br from-[#12294A] via-[#1A143B] to-[#0B1F3A] px-5 py-10 text-center transition hover:border-[#7A42BE]"
                >
                  <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#7A42BE] to-[#5B2D90] text-white shadow-[0_0_28px_rgba(122,66,190,0.65)]">
                    <Play className="ml-0.5 h-7 w-7 fill-current" />
                  </span>
                  <span className="relative z-10 mt-3 text-sm font-semibold text-slate-300">
                    {SECTION_10_SPEAKER_VIDEO.videoPlaceholder}
                  </span>
                </button>
                {videoNoticeOpen && (
                  <p className="mt-2 text-center text-xs text-[#D8B4FE]">
                    {SECTION_10_SPEAKER_VIDEO.videoPlaceholder}
                  </p>
                )}
              </div>

              <div className="rounded-[18px] border border-white/10 bg-[#12294A] p-5 sm:p-6">
                <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                  <strong className="text-white">
                    {SECTION_10_SPEAKER_VIDEO.outcomesLead}
                  </strong>{" "}
                  {SECTION_10_SPEAKER_VIDEO.outcomesSub}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {SECTION_10_SPEAKER_VIDEO.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-200 sm:text-base"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#C084FC]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 max-w-[420px]">
              <PrimaryCtaButton
                label={SECTION_10_SPEAKER_VIDEO.button}
                onClick={openModal}
              />
            </div>
          </div>
        </section>

        <WaveDivider fromColor="#0B1F3A" toColor="#F8F7FC" />

        {/* ============================================================ */}
        {/* 11. WHAT YOU'LL DISCOVER (LIGHT)                             */}
        {/* ============================================================ */}
        <section className="bg-[#F8F7FC] py-10 text-[#0B1F3A] lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_11_DISCOVER.title}
            </h2>

            <div className="mt-6 max-w-[780px] space-y-4 border-l-2 border-[#5B2D90]/35 pl-5">
              {SECTION_11_DISCOVER.parts.map((part, idx) => {
                const Icon = DISCOVER_ICONS[idx % DISCOVER_ICONS.length];
                return (
                  <div
                    key={part.title}
                    className="relative min-w-0 rounded-[18px] border border-slate-200 bg-white p-5 shadow-xs transition-transform duration-200 md:hover:-translate-y-0.5"
                  >
                    <span className="absolute -left-[31px] top-5 flex h-6 w-6 items-center justify-center rounded-full bg-[#5B2D90] text-white shadow-xs">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <h3 className="text-sm font-extrabold text-[#5B2D90] sm:text-base">
                      {part.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {part.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 12. HOW MUCH MATHS AND CODING DO YOU REALLY NEED? (LIGHT)    */}
        {/* ============================================================ */}
        <section className="bg-white py-10 text-[#0B1F3A] lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_12_MATHS_CODING.headline}
            </h2>
            <p className="mt-2 max-w-[70ch] text-sm text-slate-600 sm:text-base">
              {SECTION_12_MATHS_CODING.subline}
            </p>

            <div className="mt-5 w-full overflow-x-auto rounded-[18px] border border-slate-200 shadow-xs">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#0B1F3A] text-white">
                    {SECTION_12_MATHS_CODING.headers.map((header) => (
                      <th key={header} className="px-4 py-3.5 font-bold">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SECTION_12_MATHS_CODING.rows.map((row, idx) => (
                    <tr
                      key={row[0]}
                      className={idx % 2 === 0 ? "bg-white" : "bg-[#F8F7FC]"}
                    >
                      <td className="border-t border-slate-200 px-4 py-3.5 font-bold text-[#0B1F3A]">
                        {row[0]}
                      </td>
                      {row.slice(1).map((cell, i) => (
                        <td
                          key={`${row[0]}-${i}`}
                          className="border-t border-slate-200 px-4 py-3.5"
                        >
                          <SkillLevelCell level={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 max-w-[70ch] text-sm leading-relaxed text-slate-600">
              <strong className="text-[#0B1F3A]">Note under table:</strong>{" "}
              {SECTION_12_MATHS_CODING.note}
            </p>
          </div>
        </section>

        <WaveDivider fromColor="#FFFFFF" toColor="#0B1F3A" />

        {/* ============================================================ */}
        {/* 13. YOUR STARTING POINT DECIDES YOUR ROADMAP (DARK NAVY)     */}
        {/* ============================================================ */}
        <section className="bg-[#0B1F3A] py-10 text-white lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_13_STARTING_POINT.headline}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {SECTION_13_STARTING_POINT.cards.map((card, idx) => {
                const Icon = BACKGROUND_ICONS[idx % BACKGROUND_ICONS.length];
                return (
                  <div
                    key={card.title}
                    className="min-w-0 rounded-[18px] border border-white/10 bg-[#12294A] p-5 transition-transform duration-200 md:hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5B2D90] text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#C084FC]"
                      />
                      <h3 className="text-sm font-extrabold text-[#C084FC] sm:text-base">
                        {card.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-200">
                      {card.body}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="mt-6 text-center text-sm font-bold text-[#D8B4FE] sm:text-base">
              {SECTION_13_STARTING_POINT.closingLine}
            </p>
          </div>
        </section>

        <WaveDivider fromColor="#0B1F3A" toColor="#F8F7FC" />

        {/* ============================================================ */}
        {/* 14. ENTRY ROLES: THE HONEST CAREER LADDER (LIGHT)            */}
        {/* ============================================================ */}
        <section className="bg-[#F8F7FC] py-10 text-[#0B1F3A] lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_14_CAREER_LADDER.headline}
            </h2>

            {/* Ascending 3-step staircase visual on desktop */}
            <div className="mt-6 grid grid-cols-1 items-end gap-4 lg:grid-cols-3">
              {SECTION_14_CAREER_LADDER.steps.map((step, idx) => {
                const padTop =
                  idx === 0
                    ? "lg:min-h-[140px]"
                    : idx === 1
                    ? "lg:min-h-[185px]"
                    : "lg:min-h-[230px]";
                return (
                  <div
                    key={step.label}
                    className={`flex min-w-0 flex-col justify-between rounded-[18px] border border-[#5B2D90]/25 bg-white p-5 shadow-xs ${padTop}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#5B2D90]">
                        {step.label}
                      </h3>
                      <Layers className="h-4 w-4 text-[#5B2D90]" />
                    </div>
                    <p className="mt-3 text-sm font-semibold leading-relaxed text-[#0B1F3A] sm:text-base">
                      {step.roles}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="mt-5 max-w-[70ch] text-sm leading-relaxed text-slate-700 sm:text-base">
              {SECTION_14_CAREER_LADDER.closingLine}
            </p>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 15. PROJECTS THAT GET YOU SHORTLISTED (LIGHT WHITE)          */}
        {/* ============================================================ */}
        <section className="bg-white py-10 text-[#0B1F3A] lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_15_PROJECTS.headline}
            </h2>
            <p className="mt-2 text-sm font-bold text-[#5B2D90] sm:text-base">
              {SECTION_15_PROJECTS.subheading}
            </p>

            {/* Laptop / screenshot-style mockup cards */}
            <ol className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {SECTION_15_PROJECTS.projects.map((project, idx) => {
                const Icon = PROJECT_ICONS[idx % PROJECT_ICONS.length];
                return (
                  <li
                    key={project}
                    className="flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-[#F8F7FC] shadow-xs transition-transform duration-200 md:hover:-translate-y-0.5"
                  >
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-between border-b border-slate-200 bg-[#0B1F3A] px-3.5 py-2"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-rose-400" />
                        <span className="h-2 w-2 rounded-full bg-amber-400" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      </div>
                      <Icon className="h-3.5 w-3.5 text-[#C084FC]" />
                    </div>
                    <div className="flex items-center gap-3 p-4 text-sm font-semibold text-[#0B1F3A] sm:text-base">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#5B2D90] text-xs font-extrabold text-white">
                        {idx + 1}
                      </span>
                      <span className="min-w-0 break-words">{project}</span>
                    </div>
                  </li>
                );
              })}
            </ol>

            <p className="mt-5 max-w-[70ch] text-sm leading-relaxed text-slate-700 sm:text-base">
              {SECTION_15_PROJECTS.closingLine}
            </p>
          </div>
        </section>

        <WaveDivider fromColor="#FFFFFF" toColor="#0B1F3A" />

        {/* ============================================================ */}
        {/* 16. WHAT AI/ML INTERVIEWS REALLY TEST (DARK NAVY)            */}
        {/* ============================================================ */}
        <section className="bg-[#0B1F3A] py-10 text-white lg:py-14">
          <div className={CONTAINER}>
            <div className="flex items-center gap-2.5 text-[#C084FC]">
              <MessageSquareCode className="h-6 w-6" />
              <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight text-white">
                {SECTION_16_INTERVIEWS.headline}
              </h2>
            </div>

            <ul className="mt-5 grid grid-cols-1 gap-3 rounded-[18px] border border-white/10 bg-[#12294A] p-5 md:grid-cols-2">
              {SECTION_16_INTERVIEWS.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm text-slate-200 sm:text-base"
                >
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#C084FC]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 max-w-[70ch] text-sm font-medium text-slate-300 sm:text-base">
              {SECTION_16_INTERVIEWS.closingLine}
            </p>

            <div className="mt-5 max-w-[420px]">
              <PrimaryCtaButton
                label={SECTION_16_INTERVIEWS.button}
                onClick={openModal}
              />
            </div>
          </div>
        </section>

        <WaveDivider fromColor="#0B1F3A" toColor="#F8F7FC" />

        {/* ============================================================ */}
        {/* 17. MEET YOUR INSTRUCTOR (LIGHT)                             */}
        {/* ============================================================ */}
        <section id="instructor" className="bg-[#F8F7FC] py-10 text-[#0B1F3A] lg:py-14">
          <div className={CONTAINER}>
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#5B2D90]">
              {SECTION_17_INSTRUCTOR.label}
            </span>
            <h2 className="mt-2 text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_17_INSTRUCTOR.headline}
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
              {/* Large Instructor Avatar + Credential Badges */}
              <div className="flex flex-col items-center justify-center rounded-[18px] border border-slate-200 bg-white p-6 text-center shadow-xs">
                <SpeakerVisualSlot size="lg" />
                <p className="mt-4 text-base font-extrabold text-[#0B1F3A]">
                  {SECTION_3_SPEAKER.name}
                </p>
                <div className="mt-3 flex items-center justify-center gap-2 text-[#5B2D90]">
                  <GraduationCap className="h-4 w-4" />
                  <Award className="h-4 w-4" />
                  <BadgeCheck className="h-4 w-4" />
                </div>
              </div>

              <div className="min-w-0 rounded-[18px] border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <p className="max-w-[70ch] text-sm leading-relaxed text-slate-700 sm:text-base">
                  <strong className="text-[#0B1F3A]">
                    {SECTION_17_INSTRUCTOR.achievementsLead}
                  </strong>{" "}
                  {SECTION_17_INSTRUCTOR.achievementsBody}
                </p>

                <h3 className="mt-5 text-sm font-extrabold text-[#0B1F3A] sm:text-base">
                  {SECTION_17_INSTRUCTOR.educationHeading}
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-slate-700 sm:text-base">
                  {SECTION_17_INSTRUCTOR.educationBullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <h3 className="mt-5 text-sm font-extrabold text-[#0B1F3A] sm:text-base">
                  {SECTION_17_INSTRUCTOR.doneHeading}
                </h3>
                <ul className="mt-3 space-y-2">
                  {SECTION_17_INSTRUCTOR.notItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600 sm:text-base"
                    >
                      <X className="mt-1 h-4 w-4 shrink-0 text-rose-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                  {SECTION_17_INSTRUCTOR.yesItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#0B1F3A] sm:text-base"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#5B2D90]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-5 max-w-[70ch] text-sm font-semibold leading-relaxed text-[#0B1F3A] sm:text-base">
              {SECTION_17_INSTRUCTOR.closingLine}
            </p>
          </div>
        </section>

        <WaveDivider fromColor="#F8F7FC" toColor="#0B1F3A" />

        {/* ============================================================ */}
        {/* 18. HE BUILT TECHLEARNS FROM ZERO (TIMELINE) (DARK NAVY)     */}
        {/* ============================================================ */}
        <section className="bg-[#0B1F3A] py-10 text-white lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_18_TIMELINE.title}
            </h2>

            <div className="mt-6 max-w-[760px] space-y-4 border-l-2 border-[#7A42BE] pl-5">
              {SECTION_18_TIMELINE.events.map((ev, idx) => {
                const Icon = TIMELINE_ICONS[idx % TIMELINE_ICONS.length];
                return (
                  <div
                    key={`${ev.year}-${idx}`}
                    className="relative rounded-[18px] border border-white/10 bg-[#12294A] p-4 sm:p-5"
                  >
                    <span className="absolute -left-[31px] top-5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#0B1F3A] bg-[#C084FC] text-[#0B1F3A]">
                      <Icon className="h-3 w-3" />
                    </span>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#C084FC]">
                      {ev.year}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-200 sm:text-base">
                      {ev.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 max-w-[760px] rounded-[18px] border border-[#7A42BE]/40 bg-[#5B2D90]/20 p-5 sm:p-6">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#D8B4FE]">
                {SECTION_18_TIMELINE.quoteLabel}
              </p>
              <p className="mt-2 text-sm italic leading-relaxed text-white sm:text-base">
                {SECTION_18_TIMELINE.quoteText}
              </p>
            </div>
          </div>
        </section>

        <WaveDivider fromColor="#0B1F3A" toColor="#FFFFFF" />

        {/* ============================================================ */}
        {/* 19. TRACK RECORD THAT SPEAKS (LIGHT)                         */}
        {/* ============================================================ */}
        <section className="bg-white py-10 text-[#0B1F3A] lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_19_TRACK_RECORD.title}
            </h2>
            <p className="mt-1 text-sm font-semibold text-slate-500">
              {SECTION_19_TRACK_RECORD.disclaimer}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {SECTION_19_TRACK_RECORD.stats.map((stat, idx) => {
                const Icon = STAT_ICONS[idx % STAT_ICONS.length];
                return (
                  <div
                    key={stat}
                    className="flex min-w-0 items-start gap-3 rounded-[18px] border border-slate-200 bg-[#F8F7FC] p-4 text-sm font-semibold text-[#0B1F3A] transition-transform duration-200 md:hover:-translate-y-0.5 sm:text-base"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#5B2D90]/10 text-[#5B2D90]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>{stat}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-[18px] border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
              <h3 className="text-sm font-extrabold text-[#5B2D90] sm:text-base">
                {SECTION_19_TRACK_RECORD.recognizedHeading}
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
                {SECTION_19_TRACK_RECORD.recognizedBullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700 sm:text-base"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#5B2D90]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-slate-100 pt-3 text-sm font-semibold text-slate-600">
                {SECTION_19_TRACK_RECORD.workingAt}
              </p>
            </div>
          </div>
        </section>

        <WaveDivider fromColor="#FFFFFF" toColor="#0B1F3A" />

        {/* ============================================================ */}
        {/* 20. LEARNER STORIES (DARK NAVY)                              */}
        {/* ============================================================ */}
        <section className="bg-[#0B1F3A] py-10 text-white lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_20_STORIES.headline}
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              {SECTION_20_STORIES.helperNote}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {SECTION_20_STORIES.stories.map((story, idx) => (
                <div
                  key={`${story.label}-${idx}`}
                  className="flex min-w-0 flex-col justify-between rounded-[18px] border border-white/10 bg-[#12294A] p-5 transition-transform duration-200 md:hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <div
                        data-asset-slot={`public/images/learner-${idx + 1}.webp`}
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7A42BE] to-[#5B2D90] text-xs font-extrabold text-white ring-2 ring-[#C084FC]/40"
                      >
                        {idx + 1}
                      </div>
                      <span className="rounded-full bg-[#5B2D90]/30 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#D8B4FE]">
                        {story.label}
                      </span>
                    </div>

                    <p className="mt-3 text-sm italic leading-relaxed text-slate-200">
                      {story.quote}
                    </p>
                  </div>

                  <div>
                    <div className="mt-3 space-y-1.5 rounded-xl bg-[#0B1F3A] p-3 text-xs text-slate-300">
                      <div className="flex items-center gap-1.5">
                        <strong className="text-white">BEFORE:</strong>{" "}
                        <span>{story.before}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="h-3.5 w-3.5 shrink-0 text-[#C084FC]" />
                        <strong className="text-[#C084FC]">AFTER:</strong>{" "}
                        <span>{story.after}</span>
                      </div>
                      <div>
                        <strong className="text-white">TIMELINE:</strong>{" "}
                        {story.timeline}
                      </div>
                    </div>

                    <p className="mt-3 text-xs font-bold text-slate-300">
                      {story.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-center text-xs text-slate-400 sm:text-sm">
              {SECTION_20_STORIES.footerNote}
            </p>

            <div className="mx-auto mt-5 max-w-[420px]">
              <PrimaryCtaButton
                label={SECTION_20_STORIES.button}
                onClick={openModal}
              />
            </div>
          </div>
        </section>

        <WaveDivider fromColor="#0B1F3A" toColor="#F8F7FC" />

        {/* ============================================================ */}
        {/* 21. THIS MASTERCLASS IS FOR YOU IF (LIGHT)                   */}
        {/* ============================================================ */}
        <section className="bg-[#F8F7FC] py-10 text-[#0B1F3A] lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_21_FOR_YOU.title}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <ul className="space-y-3 rounded-[18px] border border-slate-200 bg-white p-5 shadow-xs">
                {SECTION_21_FOR_YOU.forYou.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 sm:text-base"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#5B2D90]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="rounded-[18px] border border-rose-200 bg-rose-50/70 p-5">
                <h3 className="text-sm font-extrabold text-rose-700 sm:text-base">
                  {SECTION_21_FOR_YOU.notForYouHeading}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {SECTION_21_FOR_YOU.notForYou.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700 sm:text-base"
                    >
                      <XCircle className="mt-1 h-4 w-4 shrink-0 text-rose-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 max-w-[420px]">
              <PrimaryCtaButton
                label={SECTION_21_FOR_YOU.button}
                onClick={openModal}
              />
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 22. YOUR QUESTIONS, ANSWERED (FAQ) (LIGHT WHITE)             */}
        {/* ============================================================ */}
        <section className="bg-white py-10 text-[#0B1F3A] lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_22_FAQ.title}
            </h2>

            <div className="mt-5 max-w-[780px] space-y-2.5">
              {SECTION_22_FAQ.items.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-[18px] border border-slate-200 bg-[#F8F7FC]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-bold text-[#0B1F3A] sm:text-base"
                    >
                      <span>{item.q}</span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#5B2D90]/10 text-[#5B2D90]">
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-200/80 bg-white px-4 py-3.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 max-w-[420px]">
              <PrimaryCtaButton
                label={SECTION_22_FAQ.button}
                onClick={openModal}
              />
            </div>
          </div>
        </section>

        <WaveDivider fromColor="#FFFFFF" toColor="#0B1F3A" />

        {/* ============================================================ */}
        {/* 23. YOU HAVE TWO CHOICES (DARK NAVY)                         */}
        {/* ============================================================ */}
        <section className="bg-[#0B1F3A] py-10 text-white lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_23_TWO_CHOICES.title}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="min-w-0 rounded-[18px] border border-white/10 bg-[#12294A] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-300">
                    {SECTION_23_TWO_CHOICES.choice1.heading}
                  </h3>
                  <ArrowRight className="h-5 w-5 text-slate-400" />
                </div>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300 sm:text-base">
                  {SECTION_23_TWO_CHOICES.choice1.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-white/10 pt-3 text-sm italic leading-relaxed text-slate-300">
                  <strong className="not-italic text-white">
                    {SECTION_23_TWO_CHOICES.choice1.outcomeLead}
                  </strong>{" "}
                  {SECTION_23_TWO_CHOICES.choice1.outcomeBody}
                </p>
              </div>

              <div className="min-w-0 rounded-[18px] border-2 border-[#7A42BE] bg-[#5B2D90]/25 p-5 shadow-[0_0_28px_rgba(91,45,144,0.3)] sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#D8B4FE]">
                    {SECTION_23_TWO_CHOICES.choice2.heading}
                  </h3>
                  <TrendingUp className="h-5 w-5 text-[#C084FC]" />
                </div>
                <ul className="mt-3 space-y-2">
                  {SECTION_23_TWO_CHOICES.choice2.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-white sm:text-base"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#C084FC]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-white/15 pt-3 text-sm italic leading-relaxed text-slate-200">
                  <strong className="not-italic text-white">
                    {SECTION_23_TWO_CHOICES.choice2.outcomeLead}
                  </strong>{" "}
                  {SECTION_23_TWO_CHOICES.choice2.outcomeBody}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 24. FINAL CTA (DARK PURPLE-NAVY WITH CIRCUIT & GLOW)         */}
        {/* ============================================================ */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#0B1F3A] to-[#1A143B] py-12 text-center text-white lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5B2D90]/35 blur-3xl"
          />
          <div className={`${CONTAINER} relative z-10`}>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5B2D90]/40 text-[#D8B4FE] ring-1 ring-[#7A42BE]/50">
              <Rocket className="h-6 w-6" />
            </div>
            <h2 className="mx-auto max-w-[70ch] text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_24_FINAL_CTA.headline}
            </h2>
            <div className="mx-auto mt-6 max-w-[420px]">
              <PrimaryCtaButton
                label={SECTION_24_FINAL_CTA.button}
                onClick={openModal}
              />
            </div>
          </div>
        </section>

        <WaveDivider fromColor="#1A143B" toColor="#F8F7FC" />

        {/* ============================================================ */}
        {/* 25. FREE BONUSES (LIGHT)                                     */}
        {/* ============================================================ */}
        <section className="bg-[#F8F7FC] py-10 text-[#0B1F3A] lg:py-14">
          <div className={CONTAINER}>
            <h2 className="text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_25_BONUSES.headline}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
              {SECTION_25_BONUSES.items.map((item, idx) => {
                const Icon = BONUS_ICONS[idx % BONUS_ICONS.length];
                return (
                  <div
                    key={item}
                    className="flex min-w-0 items-center gap-3.5 rounded-[18px] border border-slate-200 bg-white p-4 shadow-xs transition-transform duration-200 md:hover:-translate-y-0.5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7A42BE]/15 to-[#5B2D90]/15 text-[#5B2D90]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="flex items-center gap-2">
                      <Gift className="h-4 w-4 shrink-0 text-[#7A42BE]" />
                      <span className="text-sm font-bold text-[#0B1F3A] sm:text-base">
                        {item}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-4 text-sm italic text-slate-600">
              {SECTION_25_BONUSES.note}
            </p>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 26. TRUST AND TRANSPARENCY (LIGHT WHITE)                     */}
        {/* ============================================================ */}
        <section className="bg-white py-10 text-[#0B1F3A] lg:py-14">
          <div className={CONTAINER}>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5B2D90]">
              <ShieldCheck className="h-4 w-4" />
              <span>Trust and transparency</span>
            </div>
            <h2 className="mt-2 text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
              {SECTION_26_TRUST.headline}
            </h2>

            <ul className="mt-5 grid grid-cols-1 gap-3 rounded-[18px] border border-slate-200 bg-[#F8F7FC] p-5 md:grid-cols-2">
              {SECTION_26_TRUST.items.map((item, idx) => {
                const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
                return (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 sm:text-base"
                  >
                    <Icon className="mt-1 h-4 w-4 shrink-0 text-[#5B2D90]" />
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <WaveDivider fromColor="#FFFFFF" toColor="#0B1F3A" />

        {/* ============================================================ */}
        {/* 27. SECURE YOUR SEAT NOW (DARK NAVY)                         */}
        {/* ============================================================ */}
        <section className="bg-[#0B1F3A] py-10 text-white lg:py-14">
          <div className={CONTAINER}>
            <span className="inline-block rounded-full bg-[#5B2D90] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
              {SECTION_27_SECURE_SEAT.tag}
            </span>
            <h2 className="mt-3 text-[clamp(1.25rem,2.6vw,1.875rem)] font-extrabold leading-tight">
              {SECTION_27_SECURE_SEAT.heading}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
              {SECTION_27_SECURE_SEAT.steps.map((step, idx) => {
                const Icon = SEAT_STEP_ICONS[idx % SEAT_STEP_ICONS.length];
                return (
                  <div
                    key={step.title}
                    className="flex min-w-0 items-start gap-3 rounded-[18px] border border-white/10 bg-[#12294A] p-4 lg:flex-col"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#5B2D90] text-xs font-extrabold text-white">
                        {step.num}
                      </span>
                      <Icon className="h-4 w-4 text-[#C084FC]" />
                    </div>
                    <p className="text-sm leading-relaxed text-slate-200">
                      <strong className="text-white">{step.title}</strong>{" "}
                      {step.body}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 max-w-[420px]">
              <PrimaryCtaButton
                label={SECTION_27_SECURE_SEAT.button}
                onClick={openModal}
              />
            </div>
          </div>
        </section>

        <WaveDivider fromColor="#0B1F3A" toColor="#F8F7FC" />

        {/* ============================================================ */}
        {/* 28. REGISTRATION FORM SECTION (LIGHT)                        */}
        {/* ============================================================ */}
        <section
          id="registration-form"
          className="bg-[#F8F7FC] py-10 text-[#0B1F3A] lg:py-14"
        >
          <div className={CONTAINER}>
            <div className="mx-auto max-w-[540px]">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-block rounded-full bg-[#5B2D90]/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#5B2D90]">
                  {SECTION_28_FORM.tag}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B2D90]">
                  <GitBranch className="h-3.5 w-3.5" />
                  <ShieldCheck className="h-3.5 w-3.5" />
                </span>
              </div>
              <h2 className="mt-2 text-[clamp(1.375rem,3vw,2.125rem)] font-extrabold leading-tight">
                {SECTION_28_FORM.title}
              </h2>

              <div className="mt-5 rounded-[18px] border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <RegistrationForm idPrefix="page-reg" />
              </div>
            </div>

            <footer className="mt-10 flex flex-col items-center gap-3 border-t border-slate-200 pt-6 text-center text-xs text-slate-500 sm:text-sm">
              {/* TechLearns Logo Slot */}
              <div
                data-asset-slot="public/images/techlearns-logo.webp"
                role="img"
                aria-label="TechLearns Logo"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7A42BE] to-[#0B1F3A] text-xs font-extrabold text-white shadow-xs"
              >
                TL
              </div>
              <p>{SECTION_27_SECURE_SEAT.footer}</p>
            </footer>
          </div>
        </section>
      </main>

      {/* ============================================================ */}
      {/* 29. STICKY BOTTOM BAR (FULL-WIDTH MOBILE, FLOATING DESKTOP)  */}
      {/* ============================================================ */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#0B1F3A]/95 backdrop-blur-md md:inset-x-auto md:bottom-4 md:left-1/2 md:w-[500px] md:-translate-x-1/2 md:rounded-full md:border md:border-white/20 md:shadow-2xl">
        <div className="mx-auto flex w-full items-center justify-between gap-3 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 md:px-6 md:py-2.5">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-white">
              {SECTION_29_STICKY_BAR.price}
            </span>
            <span className="text-sm font-semibold text-slate-400 line-through">
              {SECTION_29_STICKY_BAR.originalPrice}
            </span>
          </div>
          <button
            type="button"
            onClick={openModal}
            className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#7A42BE] to-[#5B2D90] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_6px_20px_rgba(91,45,144,0.45)] transition hover:brightness-110 active:scale-[0.99] sm:text-sm"
          >
            <span>{SECTION_29_STICKY_BAR.button}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>

      {/* Registration Modal Popup */}
      <RegistrationModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
