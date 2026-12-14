import React, { useState } from 'react';
import {
  MapPin,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Play,
  ArrowRight,
  Users,
  Briefcase,
  Award,
} from 'lucide-react';
import {
  ECOSYSTEM_INITIATIVES,
  GALLERY_ITEMS,
  PARTNERSHIP_BENEFITS,
  PROJECT_CITIES,
  PROJECT_TRACKS,
} from '../data/interactupData';
import {
  EcosystemCategory,
  GalleryCategory,
  GalleryItem,
} from '../types/interactup';
import { IconBadge } from './IconBadge';

interface RegisterTrigger {
  onOpenRegister: (title: string, subtitle: string) => void;
}

/* -------------------------------------------------------------------------- */
/* 1. LIVE PROJECTS & REAL-WORLD EXECUTION                                    */
/* -------------------------------------------------------------------------- */
export const LiveProjectsSection: React.FC<RegisterTrigger> = ({
  onOpenRegister,
}) => {
  const [selectedTrackId, setSelectedTrackId] = useState(PROJECT_TRACKS[0].id);
  const [selectedCity, setSelectedCity] = useState<string>('Delhi NCR');

  const activeTrack =
    PROJECT_TRACKS.find((t) => t.id === selectedTrackId) || PROJECT_TRACKS[0];

  return (
    <section
      id="live-projects-section"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-semibold text-[#C86D84] mb-1.5">
            Pan-India Reach — 45+ Cities
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#23262E]">
            Hands-On Live Projects Beyond Textbooks
          </h2>
        </div>

        {/* City Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {PROJECT_CITIES.map((city) => {
            const active = selectedCity === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => setSelectedCity(city)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#C86D84] text-white'
                    : 'bg-white hover:bg-[#F1E6E9] text-[#23262E] sakura-border'
                }`}
              >
                <MapPin className={`w-3.5 h-3.5 ${active ? 'text-white' : 'text-[#6C91B0]'}`} />
                <span>{city}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean 2-Column Split: Compact Icon Track Selector Pills on Left, Visual Preview Card on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 flex flex-col gap-2.5">
          <div className="text-xs font-medium text-[#6E7382] px-1 mb-0.5">
            Click any track to preview · {selectedCity}
          </div>
          {PROJECT_TRACKS.map((track) => {
            const isSelected = track.id === activeTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setSelectedTrackId(track.id)}
                className={`w-full text-left px-4 py-3.5 rounded-[20px] transition-all cursor-pointer sakura-border flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#F1E6E9] ring-2 ring-[#C86D84]/35'
                    : 'bg-white hover:bg-[#F1E6E9]/50'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <IconBadge icon={track.icon} tone={track.tone} size="sm" />
                  <div className="min-w-0">
                    <div className="font-display text-sm font-bold text-[#23262E] truncate">
                      {track.title}
                    </div>
                    <div className="text-xs text-[#6E7382] truncate">
                      {track.summary}
                    </div>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold shrink-0 ${
                    track.tag === 'Past Live Project'
                      ? 'bg-[#6C91B0]/14 text-[#23262E]'
                      : 'bg-[#C86D84]/12 text-[#C86D84]'
                  }`}
                >
                  {track.tag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Structured Visual Preview Card */}
        <div className="lg:col-span-7 bg-white rounded-[24px] p-6 sm:p-8 sakura-border sakura-shadow flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="inline-flex items-center gap-3">
                <IconBadge icon={activeTrack.icon} tone={activeTrack.tone} size="lg" />
                <div>
                  <span className="text-xs font-semibold text-[#C86D84]">
                    {activeTrack.tag} · {selectedCity}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#23262E]">
                    {activeTrack.title}
                  </h3>
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-2xl bg-[#F9F6F7] sakura-border text-xs font-medium text-[#6E7382]">
                {activeTrack.cities}
              </span>
            </div>

            <p className="text-sm text-[#6E7382] leading-relaxed">
              {activeTrack.summary}
            </p>

            <div className="mt-6 space-y-2.5">
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#6E7382]">
                Deliverables
              </h4>
              <ul className="space-y-2.5">
                {activeTrack.deliverables.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#23262E]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#6C91B0] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-[18px] bg-[#F9F6F7] sakura-border flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#6C91B0]/14 text-[#6C91B0] flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-[#6E7382]">Squad Format</div>
                  <div className="text-xs sm:text-sm font-semibold text-[#23262E]">
                    {activeTrack.teamFormat}
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-[18px] bg-[#F9F6F7] sakura-border flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#C86D84]/12 text-[#C86D84] flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-[#6E7382]">Outcome</div>
                  <div className="text-xs sm:text-sm font-semibold text-[#23262E]">
                    {activeTrack.outcome}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-[rgba(35,38,46,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs text-[#6E7382] inline-flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-[#6C91B0]" />
              <span>Rolling deployments in {selectedCity} & Pan-India</span>
            </span>
            <button
              type="button"
              onClick={() =>
                onOpenRegister(
                  `Apply for ${activeTrack.title}`,
                  `Join the ${selectedCity} & Pan-India live execution cohort.`
                )
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Apply for Live Track</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. 13+ SPECIALIZED ECOSYSTEMS                                              */
/* -------------------------------------------------------------------------- */
const ECOSYSTEM_TABS: EcosystemCategory[] = [
  'All Initiatives (13)',
  'Soft Skills & Stage',
  'Hard Skills & Careers',
  'Execution & Startups',
  'Wellness & Global',
];

export const EcosystemsSection: React.FC<RegisterTrigger> = ({
  onOpenRegister,
}) => {
  const [activeTab, setActiveTab] = useState<EcosystemCategory>(
    'All Initiatives (13)'
  );

  const filtered =
    activeTab === 'All Initiatives (13)'
      ? ECOSYSTEM_INITIATIVES
      : ECOSYSTEM_INITIATIVES.filter((item) => item.category === activeTab);

  return (
    <section
      id="ecosystems-section"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16"
    >
      <div className="mb-7">
        <p className="text-xs font-semibold text-[#C86D84] mb-1.5">
          EVERYTHING UNDER ONE ROOF
        </p>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#23262E]">
          13+ Specialized Ecosystems
        </h2>
        <p className="text-sm text-[#6E7382] mt-1">
          Stage craft, career circles, startups, and global forums—all in one place.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {ECOSYSTEM_TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#C86D84] text-white'
                  : 'bg-white hover:bg-[#F1E6E9] text-[#6E7382] hover:text-[#23262E] sakura-border'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Minimal Initiative Cards: Icon Badge + Title + 1 Short Tag + 1 Concise Sentence */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4.5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-[22px] p-5 sakura-border sakura-shadow flex flex-col justify-between gap-4 hover:bg-[#F1E6E9]/35 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <IconBadge icon={item.icon} tone={item.tone} size="md" />
                <span
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold ${
                    item.tone === 'sakura'
                      ? 'bg-[#C86D84]/12 text-[#C86D84]'
                      : 'bg-[#6C91B0]/14 text-[#6C91B0]'
                  }`}
                >
                  {item.shortTag}
                </span>
              </div>

              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#23262E]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6E7382] mt-1 leading-snug">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[rgba(35,38,46,0.06)] flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#6E7382]">
                {item.cadence}
              </span>
              <button
                type="button"
                onClick={() =>
                  onOpenRegister(
                    `Join ${item.title}`,
                    `${item.shortTag} · ${item.cadence}`
                  )
                }
                className="text-xs font-semibold text-[#C86D84] hover:underline cursor-pointer shrink-0"
              >
                Join Circle →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. COLLEGE & UNIVERSITY PARTNERSHIPS + BENEFITS PAGER (1 / 7)              */
/* -------------------------------------------------------------------------- */
export const PartnershipsSection: React.FC<RegisterTrigger> = ({
  onOpenRegister,
}) => {
  const [pageIdx, setPageIdx] = useState(0);
  const benefit = PARTNERSHIP_BENEFITS[pageIdx];

  const prev = () =>
    setPageIdx((i) => (i - 1 + PARTNERSHIP_BENEFITS.length) % PARTNERSHIP_BENEFITS.length);
  const next = () =>
    setPageIdx((i) => (i + 1) % PARTNERSHIP_BENEFITS.length);

  return (
    <section
      id="partnerships-section"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16"
    >
      <div className="bg-white rounded-[24px] p-6 sm:p-8 lg:p-10 sakura-border sakura-shadow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Partnership Pitch & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#C86D84] mb-2">
                College & Corporate Collaborations
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#23262E]">
                Launch an Official InteractUp College Chapter on Your Campus
              </h2>
              <p className="text-sm text-[#6E7382] mt-2.5 leading-relaxed">
                Unlock free speaking clubs, live audits, campus internships, and New Delhi Immersion delegations for your university.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onOpenRegister(
                    'Open a College Collab',
                    'Launch an official InteractUp College Chapter for your campus.'
                  )
                }
                className="px-5 py-3 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Open a College Collab
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenRegister(
                    'Brand & Audit Partnerships',
                    'Partner with InteractUp for Pan-India Mystery Audits, Stock Audits, and Case Leagues.'
                  )
                }
                className="px-5 py-3 rounded-2xl bg-[#F1E6E9] hover:bg-[#E7D4DA] text-[#23262E] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Brand & Audit Partnerships
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenRegister(
                    'Request Partner Chapter Details',
                    'Receive the official Campus Chapter MoU & academic calendar.'
                  )
                }
                className="px-4 py-3 rounded-2xl bg-[#F9F6F7] hover:bg-[#F1E6E9] text-[#23262E] text-xs sm:text-sm font-semibold sakura-border transition-colors cursor-pointer"
              >
                Request Partner Chapter Details
              </button>
            </div>
          </div>

          {/* Right: Clean Numbered Icon Card Carousel (1 / 7) */}
          <div className="lg:col-span-6 rounded-[22px] bg-[#F1E6E9]/70 p-6 sakura-border flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="inline-flex items-center gap-2.5">
                  <IconBadge icon={benefit.icon} tone={benefit.tone} size="sm" />
                  <span className="px-3 py-1 rounded-2xl bg-white text-xs font-semibold text-[#23262E]">
                    {benefit.tag}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    className="w-9 h-9 rounded-2xl bg-white hover:bg-[#F9F6F7] flex items-center justify-center text-[#23262E] sakura-border transition-colors cursor-pointer"
                    aria-label="Previous partnership benefit"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-bold text-[#23262E] tabular-nums px-1.5">
                    {pageIdx + 1} / {PARTNERSHIP_BENEFITS.length}
                  </span>
                  <button
                    type="button"
                    onClick={next}
                    className="w-9 h-9 rounded-2xl bg-white hover:bg-[#F9F6F7] flex items-center justify-center text-[#23262E] sakura-border transition-colors cursor-pointer"
                    aria-label="Next partnership benefit"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#23262E]">
                {String(benefit.index).padStart(2, '0')}. {benefit.title}
              </h3>
              <p className="text-sm text-[#6E7382] mt-1.5">
                {benefit.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {benefit.highlights.map((hl, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#23262E]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#6C91B0] shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center gap-1.5">
              {PARTNERSHIP_BENEFITS.map((b, idx) => (
                <button
                  key={b.index}
                  type="button"
                  onClick={() => setPageIdx(idx)}
                  aria-label={`View benefit ${idx + 1}: ${b.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === pageIdx
                      ? 'w-7 bg-[#C86D84]'
                      : 'w-2 bg-[#23262E]/20 hover:bg-[#C86D84]/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. THE LIVE EXPERIENCE GALLERY (COMMUNITY LIVE ARCHIVE)                    */
/* -------------------------------------------------------------------------- */
const GALLERY_TABS: GalleryCategory[] = [
  'All Archive',
  'Leader Talks',
  'Debates & Battles',
  'Reels & Clips',
  'Workshops & Meetups',
];

interface GallerySectionProps {
  onOpenReel: (item: GalleryItem) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  onOpenReel,
}) => {
  const [activeTab, setActiveTab] = useState<GalleryCategory>('All Archive');

  const items =
    activeTab === 'All Archive'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section
      id="gallery-section"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16"
    >
      <div className="mb-7">
        <p className="text-xs font-semibold text-[#C86D84] mb-1.5">
          COMMUNITY LIVE ARCHIVE
        </p>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#23262E]">
          The Live Experience Gallery
        </h2>
        <p className="text-sm text-[#6E7382] mt-1">
          Mock Press simulations, JAM 2.0 battles, and InspireTalk leader sessions.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {GALLERY_TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#C86D84] text-white'
                  : 'bg-white hover:bg-[#F1E6E9] text-[#6E7382] hover:text-[#23262E] sakura-border'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Gallery Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-[24px] overflow-hidden sakura-border sakura-shadow flex flex-col justify-between group"
          >
            <div>
              <div className="relative h-44 bg-[#F1E6E9] overflow-hidden">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#F1E6E9] to-[#F9F6F7]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#23262E]/75 via-[#23262E]/15 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white font-medium">
                  <span>{item.category}</span>
                  <span className="tabular-nums">{item.duration}</span>
                </div>
              </div>

              <div className="p-5">
                <div className="text-xs text-[#6E7382] mb-1">{item.speaker}</div>
                <h3 className="font-display text-lg font-bold text-[#23262E]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6E7382] mt-1 line-clamp-2">
                  {item.summary}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5">
              <button
                type="button"
                onClick={() => onOpenReel(item)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-[#F1E6E9] hover:bg-[#C86D84] text-[#23262E] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Click to Play Reel</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
