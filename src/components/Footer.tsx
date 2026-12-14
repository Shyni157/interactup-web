import React from 'react';
import {
  ArrowUpRight,
  MessageCircle,
  Linkedin,
  Instagram,
  MapPin,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NavView } from '../types/interactup';

interface FooterProps {
  onNavigate: (view: NavView) => void;
  onOpenRegister: (title: string, subtitle: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenRegister }) => {
  const go = (view: NavView) => {
    onNavigate(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-[rgba(35,38,46,0.06)] bg-white/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo heightClass="h-11" onClick={() => go('home')} />
            <p className="text-sm text-[#6E7382] leading-relaxed max-w-xs">
              100% free global & Pan-India speaking, debate, leadership, and live-project community for students, professionals & founders.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#23262E] mb-4">
              Explore InteractUp
            </h3>
            <ul className="space-y-2.5 text-sm text-[#6E7382]">
              <li>
                <button
                  type="button"
                  onClick={() => go('home')}
                  className="hover:text-[#C86D84] transition-colors cursor-pointer"
                >
                  Home Lounge
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('lobby')}
                  className="hover:text-[#C86D84] transition-colors cursor-pointer"
                >
                  Active Conversation Lobby
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('speak-booth')}
                  className="hover:text-[#C86D84] transition-colors cursor-pointer"
                >
                  30-Second Speaker Booth
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('live-projects')}
                  className="hover:text-[#C86D84] transition-colors cursor-pointer"
                >
                  Pan-India Live Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('ecosystems')}
                  className="hover:text-[#C86D84] transition-colors cursor-pointer"
                >
                  13 Specialized Ecosystems
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('partnerships')}
                  className="hover:text-[#C86D84] transition-colors cursor-pointer"
                >
                  College & Brand Partnerships
                </button>
              </li>
            </ul>
          </div>

          {/* Connect With InteractUp */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#23262E] mb-4">
              Connect With InteractUp
            </h3>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  onOpenRegister(
                    'Join Official InteractUp WhatsApp',
                    'Receive weekly fluency batch links, competition alerts, and live project briefs.'
                  )
                }
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#F1E6E9]/80 hover:bg-[#F1E6E9] text-sm font-medium text-[#23262E] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-xl bg-[#C86D84]/15 text-[#C86D84] inline-flex items-center justify-center">
                    <MessageCircle className="w-3.5 h-3.5" />
                  </span>
                  <span>Official WhatsApp Circle</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#6E7382]" />
              </button>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#F9F6F7] hover:bg-[#F1E6E9] text-sm font-medium text-[#23262E] transition-colors sakura-border"
              >
                <span className="inline-flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-xl bg-[#6C91B0]/15 text-[#6C91B0] inline-flex items-center justify-center">
                    <Linkedin className="w-3.5 h-3.5" />
                  </span>
                  <span>Follow on LinkedIn</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#6E7382]" />
              </a>

              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#F9F6F7] hover:bg-[#F1E6E9] text-sm font-medium text-[#23262E] transition-colors sakura-border"
              >
                <span className="inline-flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-xl bg-[#C86D84]/15 text-[#C86D84] inline-flex items-center justify-center">
                    <Instagram className="w-3.5 h-3.5" />
                  </span>
                  <span>Instagram Reels & Clips</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#6E7382]" />
              </a>
            </div>
          </div>

          {/* University Immersion Callout */}
          <div className="bg-[#F1E6E9]/85 rounded-[22px] p-5 sakura-border flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C86D84] mb-2">
                <span className="w-7 h-7 rounded-xl bg-white/80 text-[#6C91B0] inline-flex items-center justify-center">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <span>Flagship Campus Edition</span>
              </div>
              <h3 className="font-display text-base font-bold text-[#23262E] mb-1.5">
                University Immersion — New Delhi
              </h3>
              <p className="text-xs text-[#23262E]/80 leading-relaxed mb-4">
                2-day stage showcases, founder firesides & Pan-India student cohorts in New Delhi.
              </p>
            </div>
            <button
              type="button"
              onClick={() => go('immersion')}
              className="w-full py-2.5 px-4 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Explore New Delhi Edition
            </button>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[rgba(35,38,46,0.06)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E7382]">
          <p>
            © {new Date().getFullYear()} InteractUp — Accelerating Potential. 100% Free Global & Pan-India Community.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => go('gallery')}
              className="hover:text-[#23262E] transition-colors cursor-pointer"
            >
              Event Gallery
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => go('partnerships')}
              className="hover:text-[#23262E] transition-colors cursor-pointer"
            >
              Partner With Us
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
