import React, { useState } from 'react';
import { Menu, X, LogIn } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NavView } from '../types/interactup';

interface NavbarProps {
  activeView: NavView;
  onNavigate: (view: NavView) => void;
  onOpenLogin: () => void;
}

const NAV_ITEMS: { id: NavView; label: string }[] = [
  { id: 'home', label: 'Home Lounge' },
  { id: 'lobby', label: 'Lobby' },
  { id: 'speak-booth', label: 'Speak Booth' },
  { id: 'gallery', label: 'Event Gallery' },
  { id: 'immersion', label: 'Immersion' },
  { id: 'live-projects', label: 'Live Projects' },
  { id: 'ecosystems', label: 'Ecosystems' },
  { id: 'partnerships', label: 'Partnerships' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onNavigate,
  onOpenLogin,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: NavView) => {
    onNavigate(view);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F9F6F7]/90 backdrop-blur-md border-b border-[rgba(35,38,46,0.06)]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <BrandLogo
          heightClass="h-9 sm:h-10"
          onClick={() => handleSelect('home')}
        />

        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeView === item.id ||
              (activeView === 'room' && item.id === 'lobby');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`px-3 py-2 rounded-2xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#F1E6E9] text-[#23262E] font-semibold'
                    : 'text-[#6E7382] hover:text-[#23262E] hover:bg-[#F1E6E9]/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenLogin}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer shadow-sm"
          >
            <LogIn className="w-4 h-4" />
            <span>Team Login</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#F1E6E9] text-[#23262E] hover:bg-[#E8D8DD] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden px-4 pb-4 pt-2 border-t border-[rgba(35,38,46,0.06)] bg-[#F9F6F7]">
          <nav
            aria-label="Mobile Navigation"
            className="bg-white rounded-[20px] p-2 sakura-border sakura-shadow grid grid-cols-2 sm:grid-cols-4 gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                activeView === item.id ||
                (activeView === 'room' && item.id === 'lobby');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`px-3 py-2.5 rounded-2xl text-xs font-medium text-left whitespace-nowrap truncate transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#C86D84] text-white font-semibold'
                      : 'text-[#23262E] hover:bg-[#F1E6E9]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
