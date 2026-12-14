import React, { useEffect, useState } from 'react';
import {
  Mic,
  MicOff,
  PhoneOff,
  Send,
  Shuffle,
  Sparkles,
  Users,
  Plus,
  MessageSquare,
  Volume2,
  Briefcase,
  Heart,
  Rocket,
} from 'lucide-react';
import {
  ChatMessage,
  ConversationRoom,
  MoodTag,
} from '../types/interactup';

interface LobbyAndRoomProps {
  rooms: ConversationRoom[];
  activeRoomId: string | null;
  onJoinRoom: (roomId: string) => void;
  onLeaveRoom: () => void;
  onCreateRoom: (title: string, topic: string, mood: MoodTag) => void;
}

const MOOD_OPTIONS: MoodTag[] = [
  'Just listening',
  'Practice interview',
  'Casual chat',
  'Impromptu practice',
];

const MOOD_COLORS: Record<MoodTag, string> = {
  'Just listening': 'bg-[#6C91B0]/14 text-[#23262E]',
  'Practice interview': 'bg-[#C86D84]/14 text-[#C86D84]',
  'Casual chat': 'bg-[#F1E6E9] text-[#23262E]',
  'Impromptu practice': 'bg-[#6C91B0]/18 text-[#23262E]',
};

const CATEGORY_ICON = (category: ConversationRoom['category']) => {
  switch (category) {
    case 'Public Speaking':
      return <Mic className="w-4 h-4" />;
    case 'Interview Prep':
      return <Briefcase className="w-4 h-4" />;
    case 'Wellness Mixer':
      return <Heart className="w-4 h-4" />;
    case 'Startup & Debate':
      return <Rocket className="w-4 h-4" />;
  }
};

const AUTO_REPLIES = [
  'Such a clear point! Love how naturally you shared that.',
  'Great framing—anyone else want a quick 30-second turn?',
  'Hearing honest stories makes speaking feel calm and effortless.',
  'Tip: pausing for half a beat before your takeaway adds clarity!',
];

export const LobbyAndRoom: React.FC<LobbyAndRoomProps> = ({
  rooms,
  activeRoomId,
  onJoinRoom,
  onLeaveRoom,
  onCreateRoom,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('All Circles');
  const [showCreateBox, setShowCreateBox] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTopic, setNewTopic] = useState('');
  const [newMood, setNewMood] = useState<MoodTag>('Casual chat');

  const [userMood, setUserMood] = useState<MoodTag>('Casual chat');
  const [isMicOn, setIsMicOn] = useState(false);
  const [icebreakerIdx, setIcebreakerIdx] = useState(0);
  const [draftMessage, setDraftMessage] = useState('');
  const [roomMessages, setRoomMessages] = useState<Record<string, ChatMessage[]>>({});
  const [activeSpeakerIndex, setActiveSpeakerIndex] = useState(0);

  const activeRoom = rooms.find((r) => r.id === activeRoomId) || null;

  useEffect(() => {
    if (!activeRoom) return;
    const interval = window.setInterval(() => {
      setActiveSpeakerIndex((prev) => (prev + 1) % activeRoom.participants.length);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [activeRoom]);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newTopic.trim()) return;
    onCreateRoom(newTitle.trim(), newTopic.trim(), newMood);
    setNewTitle('');
    setNewTopic('');
    setShowCreateBox(false);
  };

  // LIVE CONVERSATION ROOM VIEW
  if (activeRoom) {
    const messages = roomMessages[activeRoom.id] ?? activeRoom.messages;
    const currentIcebreaker =
      activeRoom.icebreakers[icebreakerIdx % activeRoom.icebreakers.length];

    const handleSendMessage = (e: React.FormEvent) => {
      e.preventDefault();
      if (!draftMessage.trim()) return;
      const ownMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        senderId: 'you',
        senderName: 'You',
        senderRole: userMood,
        text: draftMessage.trim(),
        timestamp: 'Just now',
        isOwn: true,
      };
      const updated = [...messages, ownMsg];
      setRoomMessages((prev) => ({ ...prev, [activeRoom.id]: updated }));
      setDraftMessage('');

      window.setTimeout(() => {
        const peer = activeRoom.participants[0];
        const reply: ChatMessage = {
          id: `msg-reply-${Date.now()}`,
          senderId: peer.id,
          senderName: peer.name,
          senderRole: peer.role,
          text: AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)],
          timestamp: 'Just now',
          isOwn: false,
        };
        setRoomMessages((prev) => ({
          ...prev,
          [activeRoom.id]: [...(prev[activeRoom.id] ?? updated), reply],
        }));
      }, 900);
    };

    return (
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 relative">
        {/* Room Header */}
        <div className="bg-white rounded-[24px] p-5 sm:p-6 sakura-border sakura-shadow mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#C86D84]/12 text-[#C86D84] flex items-center justify-center shrink-0">
              {CATEGORY_ICON(activeRoom.category)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E7382] mb-0.5">
                <span className="font-semibold text-[#C86D84]">{activeRoom.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeRoom.participants.length + 1} Active in Circle</span>
              </div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-[#23262E]">
                {activeRoom.title}
              </h1>
              <p className="text-sm text-[#6E7382] mt-0.5">{activeRoom.topic}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className={`px-3.5 py-2 rounded-2xl text-xs font-semibold ${MOOD_COLORS[userMood]}`}>
              {userMood}
            </span>
            <button
              type="button"
              onClick={onLeaveRoom}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F1E6E9] hover:bg-[#E7D4DA] text-[#23262E] text-xs font-semibold transition-colors cursor-pointer"
            >
              <PhoneOff className="w-3.5 h-3.5 text-[#C86D84]" />
              <span>Leave Room</span>
            </button>
          </div>
        </div>

        {/* Main Room Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Voice Circle Avatars with Misty Blue Audio-Reactive Rings */}
          <div className="lg:col-span-5 bg-white rounded-[24px] p-6 sakura-border sakura-shadow space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[#23262E]">
                Live Voice Circle
              </h2>
              <span className="text-xs text-[#6E7382] inline-flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-[#6C91B0]" />
                <span>Misty Blue ring = speaking</span>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-4">
              {/* Current User Avatar */}
              <div className="p-4 rounded-[20px] bg-[#F9F6F7] sakura-border flex flex-col items-center text-center">
                <div className="relative mb-3">
                  {isMicOn && (
                    <>
                      <span
                        className="absolute inset-0 rounded-full border-2 border-[#6C91B0] animate-speaking-ring"
                        aria-hidden="true"
                      />
                      <span
                        className="absolute inset-0 rounded-full border-2 border-[#6C91B0] animate-speaking-ring-outer"
                        aria-hidden="true"
                      />
                    </>
                  )}
                  <div
                    className={`relative w-14 h-14 rounded-full flex items-center justify-center font-display font-bold text-white text-base transition-transform ${
                      isMicOn
                        ? 'bg-[#C86D84] ring-4 ring-[#6C91B0]/45 scale-105'
                        : 'bg-[#C86D84]'
                    }`}
                  >
                    YOU
                  </div>
                </div>
                <div className="text-sm font-bold text-[#23262E]">You</div>
                <div className="text-[11px] text-[#6E7382] mb-2">
                  {isMicOn ? 'Speaking' : 'Mic Muted'}
                </div>
                <span
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold ${MOOD_COLORS[userMood]}`}
                >
                  {userMood}
                </span>
              </div>

              {/* Other Participants */}
              {activeRoom.participants.map((person, idx) => {
                const speakingNow = !isMicOn ? idx === activeSpeakerIndex : person.isSpeaking;
                return (
                  <div
                    key={person.id}
                    className="p-4 rounded-[20px] bg-[#F9F6F7] sakura-border flex flex-col items-center text-center"
                  >
                    <div className="relative mb-3">
                      {speakingNow && (
                        <>
                          <span
                            className="absolute inset-0 rounded-full border-2 border-[#6C91B0] animate-speaking-ring"
                            aria-hidden="true"
                          />
                          <span
                            className="absolute inset-0 rounded-full border-2 border-[#6C91B0] animate-speaking-ring-outer"
                            aria-hidden="true"
                          />
                        </>
                      )}
                      <div
                        className={`relative w-14 h-14 rounded-full flex items-center justify-center font-display font-bold text-white text-base transition-transform ${
                          speakingNow ? 'ring-4 ring-[#6C91B0]/45 scale-105' : ''
                        }`}
                        style={{ backgroundColor: person.avatarBg }}
                      >
                        {person.initials}
                      </div>
                    </div>
                    <div className="text-sm font-bold text-[#23262E] truncate max-w-full">
                      {person.name}
                    </div>
                    <div className="text-[11px] text-[#6E7382] truncate max-w-full mb-2">
                      {speakingNow ? 'Speaking now' : person.role}
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold ${MOOD_COLORS[person.mood]}`}
                    >
                      {person.mood}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Subtle Floating Icebreaker Card */}
            <div className="rounded-[20px] bg-[#F1E6E9]/85 p-4 sakura-border">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C86D84]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Icebreaker Prompt</span>
                </span>
                <button
                  type="button"
                  onClick={() => setIcebreakerIdx((i) => i + 1)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white hover:bg-[#F9F6F7] text-[11px] font-semibold text-[#23262E] transition-colors cursor-pointer"
                >
                  <Shuffle className="w-3 h-3 text-[#6C91B0]" />
                  <span>Shuffle</span>
                </button>
              </div>
              <p className="text-sm font-medium text-[#23262E] leading-relaxed">
                “{currentIcebreaker}”
              </p>
            </div>
          </div>

          {/* Right: Chat Feed (Blush Fog outgoing, Pure White incoming) + Controls */}
          <div className="lg:col-span-7 bg-white rounded-[24px] sakura-border sakura-shadow flex flex-col min-h-[540px] max-h-[680px]">
            <div className="px-6 py-4 border-b border-[rgba(35,38,46,0.06)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-xl bg-[#6C91B0]/14 text-[#6C91B0] flex items-center justify-center">
                  <MessageSquare className="w-3.5 h-3.5" />
                </span>
                <h2 className="font-display text-base font-bold text-[#23262E]">
                  Circle Chat Feed
                </h2>
              </div>
              <span className="text-xs text-[#6E7382]">
                Blush Fog = You · White = Peers
              </span>
            </div>

            {/* Message List */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 bg-[#F9F6F7]/70">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.isOwn ? 'items-end' : 'items-start'
                  }`}
                >
                  <div className="flex items-center gap-2 text-[11px] text-[#6E7382] mb-1 px-1">
                    <span className="font-semibold text-[#23262E]">
                      {msg.senderName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{msg.senderRole}</span>
                    <span aria-hidden="true">·</span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <div
                    className={`max-w-[85%] sm:max-w-[78%] rounded-[20px] px-4 py-3 text-sm leading-relaxed sakura-border ${
                      msg.isOwn
                        ? 'bg-[#F1E6E9] text-[#23262E]'
                        : 'bg-white text-[#23262E]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Controls */}
            <div className="p-4 sm:p-5 border-t border-[rgba(35,38,46,0.06)] bg-white rounded-b-[24px] space-y-3.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-medium text-[#6E7382] mr-1">
                  Mood:
                </span>
                {MOOD_OPTIONS.map((tag) => {
                  const selected = userMood === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setUserMood(tag)}
                      className={`px-3 py-1.5 rounded-2xl text-xs font-medium transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#6C91B0] text-white font-semibold'
                          : 'bg-[#F9F6F7] hover:bg-[#F1E6E9] text-[#6E7382] hover:text-[#23262E]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSendMessage} className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsMicOn((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-xs font-semibold shrink-0 transition-colors cursor-pointer ${
                    isMicOn
                      ? 'bg-[#C86D84] text-white'
                      : 'bg-[#F1E6E9] text-[#23262E] hover:bg-[#E7D4DA]'
                  }`}
                >
                  {isMicOn ? (
                    <>
                      <Mic className="w-4 h-4 text-white" />
                      <span>Mic On</span>
                    </>
                  ) : (
                    <>
                      <MicOff className="w-4 h-4 text-[#6E7382]" />
                      <span>Mic Off</span>
                    </>
                  )}
                </button>

                <input
                  type="text"
                  value={draftMessage}
                  onChange={(e) => setDraftMessage(e.target.value)}
                  placeholder="Share a friendly thought or say hello..."
                  className="flex-1 min-w-0 px-4 py-3 rounded-2xl bg-[#F9F6F7] sakura-border text-sm text-[#23262E] placeholder:text-[#6E7382]/70 focus:outline-none focus:ring-2 focus:ring-[#C86D84]"
                />

                <button
                  type="submit"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white shrink-0 transition-colors cursor-pointer"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // LOBBY / DISCOVERY VIEW
  const categories = [
    'All Circles',
    'Public Speaking',
    'Interview Prep',
    'Wellness Mixer',
    'Startup & Debate',
  ];

  const visibleRooms =
    categoryFilter === 'All Circles'
      ? rooms
      : rooms.filter((r) => r.category === categoryFilter);

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-semibold text-[#C86D84] mb-1.5">
            Live Community Circles · 100% Free & Anxiety-Friendly
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#23262E]">
            Discover Your Conversation Circle
          </h1>
          <p className="text-sm sm:text-base text-[#6E7382] mt-2 max-w-xl">
            Pick a mood-tagged room—start in “Just listening” anytime or step up to the mic.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateBox((p) => !p)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#F1E6E9] hover:bg-[#E7D4DA] text-[#23262E] text-sm font-semibold self-start md:self-auto transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4 text-[#C86D84]" />
          <span>Start Open Circle</span>
        </button>
      </div>

      {showCreateBox && (
        <form
          onSubmit={handleCreateSubmit}
          className="mb-8 bg-white rounded-[24px] p-6 sakura-border sakura-shadow grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
        >
          <div className="md:col-span-4">
            <label className="block text-xs font-semibold text-[#23262E] mb-1.5">
              Circle Title
            </label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g., Late-Night Fluency Practice"
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F9F6F7] sakura-border text-sm text-[#23262E] focus:outline-none focus:ring-2 focus:ring-[#C86D84]"
            />
          </div>
          <div className="md:col-span-4">
            <label className="block text-xs font-semibold text-[#23262E] mb-1.5">
              Conversation Topic
            </label>
            <input
              type="text"
              required
              value={newTopic}
              onChange={(e) => setNewTopic(e.target.value)}
              placeholder="e.g., 60-second intros"
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F9F6F7] sakura-border text-sm text-[#23262E] focus:outline-none focus:ring-2 focus:ring-[#C86D84]"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-[#23262E] mb-1.5">
              Room Mood
            </label>
            <select
              value={newMood}
              onChange={(e) => setNewMood(e.target.value as MoodTag)}
              className="w-full px-3 py-2.5 rounded-2xl bg-[#F9F6F7] sakura-border text-sm text-[#23262E] focus:outline-none focus:ring-2 focus:ring-[#C86D84]"
            >
              {MOOD_OPTIONS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Open Room
            </button>
          </div>
        </form>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {categories.map((cat) => {
          const active = categoryFilter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 rounded-2xl text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#C86D84] text-white'
                  : 'bg-white hover:bg-[#F1E6E9] text-[#6E7382] hover:text-[#23262E] sakura-border'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Room Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleRooms.map((room, idx) => {
          const isSakura = idx % 2 === 0;
          return (
            <div
              key={room.id}
              className="bg-white rounded-[24px] p-6 sakura-border sakura-shadow flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="inline-flex items-center gap-2.5">
                    <span
                      className={`w-9 h-9 rounded-2xl inline-flex items-center justify-center ${
                        isSakura
                          ? 'bg-[#C86D84]/12 text-[#C86D84]'
                          : 'bg-[#6C91B0]/14 text-[#6C91B0]'
                      }`}
                    >
                      {CATEGORY_ICON(room.category)}
                    </span>
                    <span className="text-xs font-semibold text-[#23262E]">
                      {room.category}
                    </span>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-2xl text-xs font-semibold ${MOOD_COLORS[room.mood]}`}
                  >
                    {room.mood}
                  </span>
                </div>

                <h2 className="font-display text-xl font-bold text-[#23262E]">
                  {room.title}
                </h2>
                <p className="text-sm text-[#6E7382] mt-1">
                  {room.topic}
                </p>
              </div>

              <div className="pt-4 border-t border-[rgba(35,38,46,0.06)] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {room.participants.slice(0, 3).map((p) => (
                      <div
                        key={p.id}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-white ring-2 ring-white"
                        style={{ backgroundColor: p.avatarBg }}
                        title={p.name}
                      >
                        {p.initials}
                      </div>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E7382]">
                    <Users className="w-3.5 h-3.5 text-[#6C91B0]" />
                    <span>{room.participants.length} active</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onJoinRoom(room.id)}
                  className="px-5 py-2.5 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  Join Room
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
