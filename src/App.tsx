/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { INITIAL_ROOMS } from './data/interactupData';
import {
  ConversationRoom,
  GalleryItem,
  ModalContext,
  MoodTag,
  NavView,
} from './types/interactup';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Modals } from './components/Modals';
import { HomeLounge } from './components/HomeLounge';
import { LobbyAndRoom } from './components/LobbyAndRoom';
import {
  EcosystemsPageView,
  GalleryPageView,
  ImmersionView,
  LiveProjectsPageView,
  PartnershipsPageView,
  SpeakBoothView,
} from './components/DedicatedViews';

export default function App() {
  const [activeView, setActiveView] = useState<NavView>('home');
  const [rooms, setRooms] = useState<ConversationRoom[]>(INITIAL_ROOMS);
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalContext>({ type: null });

  const handleNavigate = (view: NavView) => {
    if (view !== 'room') {
      setActiveRoomId(null);
    }
    setActiveView(view);
  };

  const handleJoinRoom = (roomId: string) => {
    setActiveRoomId(roomId);
    setActiveView('room');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLeaveRoom = () => {
    setActiveRoomId(null);
    setActiveView('lobby');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateRoom = (title: string, topic: string, mood: MoodTag) => {
    const newId = `room-${Date.now()}`;
    const created: ConversationRoom = {
      id: newId,
      title,
      topic,
      mood,
      category: 'Public Speaking',
      participants: [
        {
          id: 'host-peer',
          name: 'Shweta Shukla',
          role: 'Community Host',
          initials: 'SS',
          mood: 'Casual chat',
          isSpeaking: true,
          avatarBg: '#C86D84',
        },
        {
          id: 'peer-2',
          name: 'Aarav Mehta',
          role: 'Student Member',
          initials: 'AM',
          mood: 'Just listening',
          isSpeaking: false,
          avatarBg: '#6C91B0',
        },
      ],
      icebreakers: [
        'What inspired you to open or join this conversation circle today?',
        'Share one quick speaking goal you want to practice this week.',
        'Ask about everyone’s favorite way to unwind after classes or work.',
      ],
      messages: [
        {
          id: `welcome-${Date.now()}`,
          senderId: 'host-peer',
          senderName: 'Shweta Shukla',
          senderRole: 'Community Host',
          text: `Welcome to "${title}"! Take your time, pick a mood tag, and jump in whenever you feel comfortable.`,
          timestamp: 'Just now',
          isOwn: false,
        },
      ],
    };
    setRooms((prev) => [created, ...prev]);
    setActiveRoomId(newId);
    setActiveView('room');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openRegister = (title: string, subtitle: string) => {
    setModal({ type: 'register', title, subtitle });
  };

  const openLogin = () => {
    setModal({ type: 'login' });
  };

  const openReel = (galleryItem: GalleryItem) => {
    setModal({ type: 'reel', galleryItem });
  };

  const openImpact = () => {
    setModal({ type: 'impact' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F7] text-[#23262E]">
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenLogin={openLogin}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeLounge
            onNavigate={handleNavigate}
            onOpenRegister={openRegister}
            onOpenImpact={openImpact}
            onOpenReel={openReel}
          />
        )}

        {(activeView === 'lobby' || activeView === 'room') && (
          <LobbyAndRoom
            rooms={rooms}
            activeRoomId={activeRoomId}
            onJoinRoom={handleJoinRoom}
            onLeaveRoom={handleLeaveRoom}
            onCreateRoom={handleCreateRoom}
          />
        )}

        {activeView === 'speak-booth' && <SpeakBoothView />}

        {activeView === 'gallery' && <GalleryPageView onOpenReel={openReel} />}

        {activeView === 'immersion' && (
          <ImmersionView
            onOpenRegister={openRegister}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'live-projects' && (
          <LiveProjectsPageView onOpenRegister={openRegister} />
        )}

        {activeView === 'ecosystems' && (
          <EcosystemsPageView onOpenRegister={openRegister} />
        )}

        {activeView === 'partnerships' && (
          <PartnershipsPageView onOpenRegister={openRegister} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onOpenRegister={openRegister} />

      <Modals modal={modal} onClose={() => setModal({ type: null })} />
    </div>
  );
}
