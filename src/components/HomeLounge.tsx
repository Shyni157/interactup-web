import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Linkedin,
  MessageCircle,
  Mic,
  Users,
  CheckCircle2,
  Building2,
  ClipboardCheck,
  Award,
  GraduationCap,
} from 'lucide-react';
import {
  CAPABILITY_TILES,
  COMPETITIONS,
  FAQ_ITEMS,
  HERO_IMAGE,
  PATHWAYS,
} from '../data/interactupData';
import { GalleryItem, NavView } from '../types/interactup';
import { SpeakerBooth } from './SpeakerBooth';
import {
  EcosystemsSection,
  GallerySection,
  LiveProjectsSection,
  PartnershipsSection,
} from './EcosystemSections';
import { IconBadge } from './IconBadge';

interface HomeLoungeProps {
  onNavigate: (view: NavView) => void;
  onOpenRegister: (title: string, subtitle: string) => void;
  onOpenImpact: () => void;
  onOpenReel: (item: GalleryItem) => void;
}

export const HomeLounge: React.FC<HomeLoungeProps> = ({
  onNavigate,
  onOpenRegister,
  onOpenImpact,
  onOpenReel,
}) => {
  // Collapsed by default so the page feels light and breathable
  const [openFaqId, setOpenFaqId] = useState<string>('');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Hero Column */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-2xl bg-[#F1E6E9] text-[#C86D84] text-[11px] sm:text-xs font-bold tracking-wide">
              GLOBAL & PAN-INDIA ECOSYSTEM • 6,000+ MEMBERS • 45+ CAMPUSES
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#23262E] leading-[1.12] tracking-tight text-balance">
              YOU DON'T HAVE TO BE GREAT TO START, BUT YOU HAVE TO START TO BE GREAT.
            </h1>

            <p className="text-sm sm:text-base text-[#6E7382] leading-relaxed max-w-2xl">
              100% free global speaking & leadership community for students (Engineering, Medical, Law, Management, Commerce, Arts & Sciences), professionals, and founders—conquer stage fear, debate, execute live projects, and connect worldwide.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  onNavigate('lobby');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
              >
                <span>Find Your Circle</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenRegister(
                    'Join Official InteractUp WhatsApp',
                    'Get speaking circle invites, competition alerts, and live project briefs.'
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#F1E6E9] hover:bg-[#E7D4DA] text-[#23262E] text-sm font-semibold sakura-border transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#C86D84]" />
                <span>Join Official WhatsApp</span>
              </button>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl text-[#6E7382] hover:text-[#23262E] hover:bg-[#F1E6E9]/60 text-sm font-semibold transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#6C91B0]" />
                <span>Follow on LinkedIn</span>
              </a>
            </div>

            {/* 3 Icon-Backed Stat/Feature Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('competitions-section')}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white hover:bg-[#F1E6E9]/60 text-left sakura-border transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-xl bg-[#C86D84]/12 text-[#C86D84] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </span>
                <span className="text-xs font-semibold text-[#23262E] leading-tight">
                  For Students — Free Clubs & Debates
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('partnerships-section')}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white hover:bg-[#F1E6E9]/60 text-left sakura-border transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-xl bg-[#6C91B0]/14 text-[#6C91B0] flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" />
                </span>
                <span className="text-xs font-semibold text-[#23262E] leading-tight">
                  For Colleges — Campus Chapters
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('live-projects-section')}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white hover:bg-[#F1E6E9]/60 text-left sakura-border transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-xl bg-[#C86D84]/12 text-[#C86D84] flex items-center justify-center shrink-0">
                  <ClipboardCheck className="w-4 h-4" />
                </span>
                <span className="text-xs font-semibold text-[#23262E] leading-tight">
                  Live Projects — Pan-India Execution
                </span>
              </button>
            </div>
          </div>

          {/* Right Hero Column: Editorial Visual + Featured Session Callout Card */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="relative rounded-[24px] overflow-hidden sakura-border sakura-shadow flex-1 min-h-[250px]">
              <img
                src={HERO_IMAGE}
                alt="InteractUp students and working professionals in a friendly public speaking discussion circle"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#23262E]/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-medium">
                <span>Friendly Small-Group Circles</span>
                <span>100% Free Global Access</span>
              </div>
            </div>

            <div className="bg-white rounded-[24px] p-5 sm:p-6 sakura-border sakura-shadow flex flex-col justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-2xl bg-[#6C91B0]/14 text-[#6C91B0] flex items-center justify-center shrink-0">
                  <Mic className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-xs font-semibold text-[#C86D84]">
                    Featured Fluency Batch
                  </span>
                  <h2 className="font-display text-lg font-bold text-[#23262E]">
                    Want to improve public speaking?
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6E7382] mt-1">
                    Crush stage anxiety in Mrs. Shweta Shukla's small-group fluency sessions.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[rgba(35,38,46,0.06)] flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#23262E]">
                  <Users className="w-4 h-4 text-[#6C91B0]" />
                  <span>6,000+ Community Members</span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenRegister(
                      "Mrs. Shweta Shukla's Fluency Session",
                      'Reserve your spot in the next friendly small-group fluency batch.'
                    )
                  }
                  className="px-4 py-2 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
                >
                  Join Session
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ACTIVE COMPETITIONS & CHALLENGES */}
      <section
        id="competitions-section"
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
      >
        <div className="mb-8">
          <p className="text-xs font-semibold text-[#C86D84] mb-1.5">
            DON'T JUST WATCH. JUMP IN!
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#23262E]">
            Active Competitions & Challenges
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMPETITIONS.map((comp) => (
            <div
              key={comp.id}
              className="bg-white rounded-[24px] p-6 sakura-border sakura-shadow flex flex-col justify-between gap-5"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-3">
                  <IconBadge icon={comp.icon} tone={comp.tone} size="md" />
                  <span className="px-3 py-1 rounded-2xl bg-[#F1E6E9] text-xs font-semibold text-[#23262E]">
                    {comp.badge}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-[#23262E]">
                    {comp.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E7382] mt-1.5">
                    {comp.summary}
                  </p>
                </div>

                <ul className="space-y-1.5 pt-1">
                  {comp.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-xs font-medium text-[#23262E]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#6C91B0] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3.5">
                <div className="text-xs text-[#6E7382] flex items-center justify-between pt-3 border-t border-[rgba(35,38,46,0.06)]">
                  <span>{comp.schedule}</span>
                  <span>{comp.spots}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenRegister(
                      comp.title,
                      `${comp.badge} · ${comp.schedule} (${comp.spots})`
                    )
                  }
                  className="w-full py-3 px-5 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Apply Now & Register
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BRAND IMPACT & FOOTPRINT */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-[#F1E6E9]/75 rounded-[24px] p-6 sm:p-8 lg:p-10 sakura-border">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-semibold text-[#C86D84]">
                Brand Impact & Footprint
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#23262E]">
                National Impact & Achievements Showcase
              </h2>
              <p className="text-sm text-[#6E7382]">
                Real leadership, live projects & national impact built across India.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenImpact}
                  className="px-5 py-3 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  Explore Impact Report →
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('ecosystems');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-5 py-3 rounded-2xl bg-white hover:bg-[#F9F6F7] text-[#23262E] text-xs sm:text-sm font-semibold sakura-border transition-colors cursor-pointer"
                >
                  View All List
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
              <div className="bg-white rounded-[20px] p-5 sakura-border space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#C86D84]/12 text-[#C86D84] flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#23262E] tabular-nums">
                  6,000+
                </div>
                <div className="text-xs font-medium text-[#6E7382]">
                  Community Members
                </div>
              </div>

              <div className="bg-white rounded-[20px] p-5 sakura-border space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#6C91B0]/14 text-[#6C91B0] flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#23262E] tabular-nums">
                  45+
                </div>
                <div className="text-xs font-medium text-[#6E7382]">
                  Premier Campuses
                </div>
              </div>

              <div className="bg-white rounded-[20px] p-5 sakura-border space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#C86D84]/12 text-[#C86D84] flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#23262E] tabular-nums">
                  120+
                </div>
                <div className="text-xs font-medium text-[#6E7382]">
                  Speaking & Debate Showcases
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR WORK PROMISE (DEVELOPMENT & HAPPINESS) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="mb-8">
          <p className="text-xs font-semibold text-[#C86D84] mb-1.5">
            DEVELOPMENT & HAPPINESS
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#23262E]">
            Our Work Promise Across Every Stage
          </h2>
        </div>

        {/* Icon-Bulleted Checklists for Students / Working Professionals / Startups */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {PATHWAYS.map((pathway) => (
            <div
              key={pathway.id}
              className="bg-white rounded-[24px] p-6 sakura-border sakura-shadow flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <IconBadge icon={pathway.icon} tone={pathway.tone} size="md" />
                  <span className="px-3 py-1 rounded-2xl bg-[#F1E6E9] text-xs font-semibold text-[#23262E]">
                    {pathway.audience}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#23262E]">
                    {pathway.headline}
                  </h3>
                  <p className="text-xs text-[#6E7382] mt-1">
                    {pathway.summary}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-2 border-t border-[rgba(35,38,46,0.06)]">
                  {pathway.bullets.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#23262E]"
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          pathway.tone === 'sakura'
                            ? 'text-[#C86D84]'
                            : 'text-[#6C91B0]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* 8 Compact Icon-Backed Capability Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {CAPABILITY_TILES.map((tile) => (
            <div
              key={tile.metric + tile.label}
              className="bg-white rounded-[20px] p-4 sakura-border flex items-start gap-3"
            >
              <IconBadge icon={tile.icon} tone={tile.tone} size="sm" />
              <div className="min-w-0">
                <div className="font-display text-base font-bold text-[#23262E] truncate">
                  {tile.metric}
                </div>
                <div className="text-xs text-[#6E7382] leading-snug mt-0.5">
                  {tile.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. LIVE PROJECTS & REAL-WORLD EXECUTION */}
      <LiveProjectsSection onOpenRegister={onOpenRegister} />

      {/* 6. 13+ SPECIALIZED ECOSYSTEMS */}
      <EcosystemsSection onOpenRegister={onOpenRegister} />

      {/* 7. COLLEGE & UNIVERSITY PARTNERSHIPS + BENEFITS PAGER (1 / 7) */}
      <PartnershipsSection onOpenRegister={onOpenRegister} />

      {/* 8. PUBLIC SPEAKING GUIDE & FAQ (COLLAPSED ACCORDION BY DEFAULT) */}
      <section className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="text-center mb-8">
          <p className="text-xs font-semibold text-[#C86D84] mb-1.5">
            Public Speaking Guide & FAQ
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#23262E]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-[20px] sakura-border sakura-shadow overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F1E6E9]/45 transition-colors"
                >
                  <span className="font-display text-sm sm:text-base font-bold text-[#23262E]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#6C91B0] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#6E7382] leading-relaxed border-t border-[rgba(35,38,46,0.06)] pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. THE 30-SECOND SPEAKER BOOTH */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SpeakerBooth />
      </section>

      {/* 10. THE LIVE EXPERIENCE GALLERY */}
      <GallerySection onOpenReel={onOpenReel} />
    </div>
  );
};
