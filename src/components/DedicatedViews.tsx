import React from 'react';
import { Calendar, CheckCircle2, MapPin, Sparkles, ArrowRight } from 'lucide-react';
import { IMMERSION_IMAGE, IMMERSION_SCHEDULE } from '../data/interactupData';
import { GalleryItem, NavView } from '../types/interactup';
import {
  EcosystemsSection,
  GallerySection,
  LiveProjectsSection,
  PartnershipsSection,
} from './EcosystemSections';
import { SpeakerBooth } from './SpeakerBooth';

interface ImmersionViewProps {
  onOpenRegister: (title: string, subtitle: string) => void;
  onNavigate: (view: NavView) => void;
}

export const ImmersionView: React.FC<ImmersionViewProps> = ({
  onOpenRegister,
  onNavigate,
}) => {
  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="bg-white rounded-[24px] overflow-hidden sakura-border sakura-shadow grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-[#F1E6E9] text-xs font-semibold text-[#C86D84] mb-4">
              <MapPin className="w-3.5 h-3.5 text-[#6C91B0]" />
              <span>University Immersion Program — New Delhi Edition</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#23262E] leading-tight">
              Two Days of Live Stage Showcases, Firesides & Leadership
            </h1>
            <p className="text-sm text-[#6E7382] mt-3 leading-relaxed">
              Campus leads, debate finalists, professionals & founders gather in New Delhi for live project briefings and global delegation induction.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onOpenRegister(
                  'University Immersion — New Delhi Edition',
                  'Apply as an individual delegate or nominate your campus chapter cohort.'
                )
              }
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Apply for New Delhi Cohort</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('partnerships');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-5 py-3.5 rounded-2xl bg-[#F1E6E9] hover:bg-[#E7D4DA] text-[#23262E] text-sm font-semibold transition-colors cursor-pointer"
            >
              Campus Delegation Details
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 min-h-[280px] relative">
          <img
            src={IMMERSION_IMAGE}
            alt="InteractUp University Immersion Program New Delhi Edition"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#23262E]/50 via-transparent to-transparent" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {IMMERSION_SCHEDULE.map((day, idx) => (
          <div
            key={day.day}
            className="bg-white rounded-[24px] p-6 sm:p-8 sakura-border sakura-shadow space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-2xl bg-[#F1E6E9] text-xs font-semibold text-[#C86D84]">
              <Calendar className="w-3.5 h-3.5 text-[#6C91B0]" />
              <span>{day.day}</span>
            </div>
            <h2 className="font-display text-xl font-bold text-[#23262E]">
              {day.title}
            </h2>
            <ul className="space-y-3 pt-2">
              {day.sessions.map((session, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-[#23262E]"
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      idx === 0 ? 'text-[#C86D84]' : 'text-[#6C91B0]'
                    }`}
                  />
                  <span>{session}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-[#F1E6E9]/75 rounded-[24px] p-6 sm:p-8 sakura-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-2xl bg-white text-[#C86D84] flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-[#23262E]">
              Open to Official Partner Chapters & Individual Applicants
            </h3>
            <p className="text-sm text-[#6E7382]">
              Partner universities receive priority cohort seats and delegate recognition.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            onOpenRegister(
              'Partner Campus Delegation — New Delhi',
              'Reserve seats for your college chapter delegation.'
            )
          }
          className="px-5 py-3 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-xs sm:text-sm font-semibold shrink-0 cursor-pointer"
        >
          Request Delegation Pass
        </button>
      </div>
    </section>
  );
};

export const SpeakBoothView: React.FC = () => (
  <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
    <SpeakerBooth standalone />
  </section>
);

export const GalleryPageView: React.FC<{ onOpenReel: (item: GalleryItem) => void }> = ({
  onOpenReel,
}) => <GallerySection onOpenReel={onOpenReel} />;

export const LiveProjectsPageView: React.FC<{
  onOpenRegister: (title: string, subtitle: string) => void;
}> = ({ onOpenRegister }) => <LiveProjectsSection onOpenRegister={onOpenRegister} />;

export const EcosystemsPageView: React.FC<{
  onOpenRegister: (title: string, subtitle: string) => void;
}> = ({ onOpenRegister }) => <EcosystemsSection onOpenRegister={onOpenRegister} />;

export const PartnershipsPageView: React.FC<{
  onOpenRegister: (title: string, subtitle: string) => void;
}> = ({ onOpenRegister }) => <PartnershipsSection onOpenRegister={onOpenRegister} />;
