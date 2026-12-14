import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Play,
  Pause,
  Users,
  Award,
  Globe2,
  Building2,
  Sparkles,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ModalContext } from '../types/interactup';

interface ModalsProps {
  modal: ModalContext;
  onClose: () => void;
  onLoggedIn?: (userName: string, role: string) => void;
}

export const Modals: React.FC<ModalsProps> = ({ modal, onClose, onLoggedIn }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [track, setTrack] = useState('Student — Speaking & Debates');
  const [submitted, setSubmitted] = useState(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginRole, setLoginRole] = useState('Chapter Lead');
  const [loginCode, setLoginCode] = useState('');
  const [loginSuccess, setLoginSuccess] = useState(false);

  const [isPlayingReel, setIsPlayingReel] = useState(true);

  if (!modal.type) return null;

  const resetAndClose = () => {
    setSubmitted(false);
    setLoginSuccess(false);
    setIsPlayingReel(true);
    onClose();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginCode.trim()) return;
    setLoginSuccess(true);
    if (onLoggedIn) {
      onLoggedIn(loginEmail.split('@')[0] || 'Team Member', loginRole);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#23262E]/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      {/* Registration / Collab Modal */}
      {modal.type === 'register' && (
        <div className="w-full max-w-lg bg-white rounded-[24px] p-6 sm:p-8 sakura-border sakura-shadow-lg relative max-h-[90vh] overflow-y-auto">
          <button
            type="button"
            onClick={resetAndClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F9F6F7] hover:bg-[#F1E6E9] flex items-center justify-center text-[#6E7382] hover:text-[#23262E] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex justify-center mb-5">
            <BrandLogo heightClass="h-10" centered />
          </div>

          {!submitted ? (
            <>
              <div className="text-center mb-6">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#23262E]">
                  {modal.title || 'Apply & Register'}
                </h2>
                <p className="text-sm text-[#6E7382] mt-1.5">
                  {modal.subtitle ||
                    '100% free participation across InteractUp clubs, sessions, and live cohorts.'}
                </p>
              </div>

              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#23262E] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Aarav Sharma"
                    className="w-full px-4 py-3 rounded-2xl bg-[#F9F6F7] sakura-border text-sm text-[#23262E] placeholder:text-[#6E7382]/70 focus:outline-none focus:ring-2 focus:ring-[#C86D84]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#23262E] mb-1.5">
                    Email or WhatsApp Contact
                  </label>
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@college.edu or +91 98XXX XXXXX"
                    className="w-full px-4 py-3 rounded-2xl bg-[#F9F6F7] sakura-border text-sm text-[#23262E] placeholder:text-[#6E7382]/70 focus:outline-none focus:ring-2 focus:ring-[#C86D84]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#23262E] mb-1.5">
                    Campus / Organization / City
                  </label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g., Delhi University · New Delhi"
                    className="w-full px-4 py-3 rounded-2xl bg-[#F9F6F7] sakura-border text-sm text-[#23262E] placeholder:text-[#6E7382]/70 focus:outline-none focus:ring-2 focus:ring-[#C86D84]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#23262E] mb-1.5">
                    Primary Interest
                  </label>
                  <select
                    value={track}
                    onChange={(e) => setTrack(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-[#F9F6F7] sakura-border text-sm text-[#23262E] focus:outline-none focus:ring-2 focus:ring-[#C86D84]"
                  >
                    <option>Student — Speaking & Debates</option>
                    <option>Working Professional — Domain Circles</option>
                    <option>Founder / Builder — Startup & Blueprint</option>
                    <option>College Chapter Partnership Lead</option>
                    <option>Corporate / Brand Live Project Collab</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Confirm Registration
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#C86D84]/12 flex items-center justify-center text-[#C86D84]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#23262E]">
                You’re Registered, {name}!
              </h3>
              <p className="text-sm text-[#6E7382] max-w-sm mx-auto leading-relaxed">
                Your spot for <span className="font-semibold text-[#23262E]">{modal.title}</span> is confirmed. Details are queued for <span className="font-medium text-[#23262E]">{email}</span>.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-6 py-3 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Back to InteractUp
              </button>
            </div>
          )}
        </div>
      )}

      {/* Team Login Modal */}
      {modal.type === 'login' && (
        <div className="w-full max-w-md bg-white rounded-[24px] p-6 sm:p-8 sakura-border sakura-shadow-lg relative">
          <button
            type="button"
            onClick={resetAndClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F9F6F7] hover:bg-[#F1E6E9] flex items-center justify-center text-[#6E7382] hover:text-[#23262E] transition-colors cursor-pointer"
            aria-label="Close team login modal"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex justify-center mb-5">
            <BrandLogo heightClass="h-10" centered />
          </div>

          {!loginSuccess ? (
            <>
              <div className="text-center mb-6">
                <h2 className="font-display text-xl font-bold text-[#23262E]">
                  InteractUp Team Portal
                </h2>
                <p className="text-xs sm:text-sm text-[#6E7382] mt-1">
                  Sign in for Chapter Leads, City Audit Coordinators & Moderators.
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#23262E] mb-1.5">
                    Team Email
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="lead@interactup.org"
                    className="w-full px-4 py-3 rounded-2xl bg-[#F9F6F7] sakura-border text-sm text-[#23262E] focus:outline-none focus:ring-2 focus:ring-[#C86D84]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#23262E] mb-1.5">
                    Ecosystem Role
                  </label>
                  <select
                    value={loginRole}
                    onChange={(e) => setLoginRole(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-[#F9F6F7] sakura-border text-sm text-[#23262E] focus:outline-none focus:ring-2 focus:ring-[#C86D84]"
                  >
                    <option>Chapter Lead</option>
                    <option>Fluency Session Moderator</option>
                    <option>Pan-India Live Project Coordinator</option>
                    <option>Core Community Team</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#23262E] mb-1.5">
                    Team Access Passcode
                  </label>
                  <input
                    type="password"
                    required
                    value={loginCode}
                    onChange={(e) => setLoginCode(e.target.value)}
                    placeholder="Enter team passcode"
                    className="w-full px-4 py-3 rounded-2xl bg-[#F9F6F7] sakura-border text-sm text-[#23262E] focus:outline-none focus:ring-2 focus:ring-[#C86D84]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Sign In to Workspace
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-5 space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#6C91B0]/14 flex items-center justify-center text-[#6C91B0]">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#23262E]">
                Welcome back, {loginRole}
              </h3>
              <p className="text-sm text-[#6E7382]">
                Signed in as <span className="font-medium text-[#23262E]">{loginEmail}</span>. Host controls are enabled.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-6 py-2.5 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Continue
              </button>
            </div>
          )}
        </div>
      )}

      {/* Gallery Reel Preview Modal */}
      {modal.type === 'reel' && modal.galleryItem && (
        <div className="w-full max-w-2xl bg-white rounded-[24px] overflow-hidden sakura-border sakura-shadow-lg relative max-h-[90vh] flex flex-col">
          <button
            type="button"
            onClick={resetAndClose}
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[#23262E] shadow-sm cursor-pointer"
            aria-label="Close preview"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="relative h-60 sm:h-72 bg-[#23262E] overflow-hidden">
            {modal.galleryItem.imageUrl ? (
              <img
                src={modal.galleryItem.imageUrl}
                alt={modal.galleryItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-85"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#C86D84] to-[#23262E]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#23262E] via-[#23262E]/35 to-transparent" />

            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-[#F1E6E9] mb-1">
                  {modal.galleryItem.category} · {modal.galleryItem.duration}
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                  {modal.galleryItem.title}
                </h3>
                <p className="text-xs text-white/80 mt-0.5">
                  {modal.galleryItem.speaker}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPlayingReel((p) => !p)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-xs font-semibold shrink-0 cursor-pointer"
              >
                {isPlayingReel ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Playing Reel</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Resume Reel</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="p-6 space-y-4 overflow-y-auto">
            {isPlayingReel && (
              <div className="p-3.5 rounded-2xl bg-[#F1E6E9]/80 flex items-center gap-3">
                <div className="flex items-end gap-1 h-5 shrink-0">
                  {[0.5, 0.9, 0.65, 1, 0.7].map((h, idx) => (
                    <span
                      key={idx}
                      className="w-1 rounded-full bg-[#6C91B0] animate-pulse"
                      style={{ height: `${h * 18}px` }}
                    />
                  ))}
                </div>
                <p className="text-xs text-[#23262E] font-medium">
                  Highlight stream active — "{modal.galleryItem.summary}"
                </p>
              </div>
            )}

            <div>
              <h4 className="font-display text-sm font-bold text-[#23262E] mb-2">
                Key Takeaways
              </h4>
              <ul className="space-y-2">
                {modal.galleryItem.takeaways.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-[#6E7382]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C86D84] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* National Impact Report Modal */}
      {modal.type === 'impact' && (
        <div className="w-full max-w-2xl bg-white rounded-[24px] p-6 sm:p-8 sakura-border sakura-shadow-lg relative max-h-[90vh] overflow-y-auto">
          <button
            type="button"
            onClick={resetAndClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F9F6F7] hover:bg-[#F1E6E9] flex items-center justify-center text-[#6E7382] hover:text-[#23262E] transition-colors cursor-pointer"
            aria-label="Close impact report"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="mb-6">
            <p className="text-xs font-semibold text-[#C86D84] mb-1">
              Pan-India & Global Impact Snapshot
            </p>
            <h2 className="font-display text-2xl font-bold text-[#23262E]">
              National Impact & Achievements Showcase
            </h2>
            <p className="text-sm text-[#6E7382] mt-1">
              Measurable public speaking confidence, live projects, and youth leadership across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-[20px] bg-[#F9F6F7] sakura-border flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#C86D84]/12 flex items-center justify-center text-[#C86D84] shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display text-xl font-bold text-[#23262E] tabular-nums">
                  6,000+
                </div>
                <div className="text-xs text-[#6E7382]">
                  Active students, pros & founders across 45+ campuses
                </div>
              </div>
            </div>

            <div className="p-4 rounded-[20px] bg-[#F9F6F7] sakura-border flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#6C91B0]/14 flex items-center justify-center text-[#6C91B0] shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display text-xl font-bold text-[#23262E] tabular-nums">
                  120+
                </div>
                <div className="text-xs text-[#6E7382]">
                  Speaking showcases, JAM battles & leadership talks
                </div>
              </div>
            </div>

            <div className="p-4 rounded-[20px] bg-[#F9F6F7] sakura-border flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#C86D84]/12 flex items-center justify-center text-[#C86D84] shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display text-xl font-bold text-[#23262E]">
                  45+ Cities
                </div>
                <div className="text-xs text-[#6E7382]">
                  Mystery, Fixed Asset & Stock Audits + Youth Research
                </div>
              </div>
            </div>

            <div className="p-4 rounded-[20px] bg-[#F9F6F7] sakura-border flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#6C91B0]/14 flex items-center justify-center text-[#6C91B0] shrink-0">
                <Globe2 className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display text-xl font-bold text-[#23262E]">
                  13 Ecosystems
                </div>
                <div className="text-xs text-[#6E7382]">
                  Theatre, Fluency & Valuations to Startup & Global Meets
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-[20px] bg-[#F1E6E9]/85 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#C86D84] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-[#23262E]">
                  100% Free Access Forever for Learners
                </div>
                <div className="text-xs text-[#6E7382]">
                  Engineering, Medical, Law, Management, Commerce, Arts & Sciences.
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="px-5 py-2.5 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-xs font-semibold shrink-0 cursor-pointer"
            >
              Close Report
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
