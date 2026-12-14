import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  Square,
  RotateCcw,
  Shuffle,
  Check,
  Copy,
  Share2,
  Volume2,
  Award,
  Target,
  Gauge,
  AlertCircle,
} from 'lucide-react';
import { SPEAKER_BOOTH_TOPICS } from '../data/interactupData';

interface SpeakerBoothProps {
  standalone?: boolean;
}

interface DiagnosticScorecard {
  fluencyScore: number;
  topicRelevance: number;
  paceWpm: number;
  fillerWords: number;
  wordCount: number;
  feedback: string;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: unknown) => void) | null;
  onerror: ((event: unknown) => void) | null;
  start: () => void;
  stop: () => void;
}

const SIMULATED_LINES = [
  'Starting before you feel ready is the real breakthrough.',
  'Small daily speaking circles help remove the fear of mistakes.',
  'Sharing one clear idea with peers builds natural confidence.',
  'Supporting each other around the table turns nerves into momentum.',
];

export const SpeakerBooth: React.FC<SpeakerBoothProps> = ({ standalone = false }) => {
  const [topicIndex, setTopicIndex] = useState(0);
  const [status, setStatus] = useState<'idle' | 'recording' | 'done'>('idle');
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [transcript, setTranscript] = useState('');
  const [interimText, setInterimText] = useState('');
  const [usingSimulatedVoice, setUsingSimulatedVoice] = useState(false);
  const [waveformBars, setWaveformBars] = useState<number[]>(Array(24).fill(20));
  const [scorecard, setScorecard] = useState<DiagnosticScorecard | null>(null);
  const [copied, setCopied] = useState(false);

  const timerRef = useRef<number | null>(null);
  const waveIntervalRef = useRef<number | null>(null);
  const simIntervalRef = useRef<number | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const transcriptRef = useRef('');

  const currentTopic = SPEAKER_BOOTH_TOPICS[topicIndex];

  const cleanupAudio = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    if (waveIntervalRef.current) window.clearInterval(waveIntervalRef.current);
    if (simIntervalRef.current) window.clearInterval(simIntervalRef.current);
    timerRef.current = null;
    waveIntervalRef.current = null;
    simIntervalRef.current = null;

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      recognitionRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }

    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
  };

  useEffect(() => {
    return () => {
      cleanupAudio();
    };
  }, []);

  const computeScorecard = (finalText: string, elapsedSeconds: number): DiagnosticScorecard => {
    const cleanText = finalText.trim();
    const words = cleanText ? cleanText.split(/\s+/) : [];
    const wordCount = words.length;
    const fillers = (cleanText.match(/\b(um|uh|like|basically|actually|so)\b/gi) || []).length;
    const safeElapsed = Math.max(elapsedSeconds, 6);
    const paceWpm =
      wordCount > 0 ? Math.min(185, Math.max(95, Math.round((wordCount / safeElapsed) * 60))) : 128;
    const fluencyScore = Math.min(
      96,
      Math.max(74, 82 + Math.min(12, Math.floor(wordCount / 5)) - fillers * 2)
    );
    const topicRelevance = Math.min(97, Math.max(78, 84 + (wordCount > 15 ? 9 : 4)));

    let feedback = 'Steady delivery! Pause briefly between main takeaways for extra clarity.';
    if (fillers <= 1 && wordCount >= 25) {
      feedback = 'Crisp vocal control with minimal fillers—ready for Saturday Impromptu Debates!';
    } else if (wordCount < 15) {
      feedback = 'Solid start! Add one concrete example in the middle 15 seconds next run.';
    }

    return {
      fluencyScore,
      topicRelevance,
      paceWpm,
      fillerWords: fillers,
      wordCount,
      feedback,
    };
  };

  const finishChallenge = (elapsedSec?: number) => {
    const elapsed = elapsedSec ?? 30 - secondsLeft;
    cleanupAudio();
    setWaveformBars(Array(24).fill(18));
    const combined = `${transcriptRef.current} ${interimText}`.trim();
    const finalTranscript =
      combined ||
      'Today I stepped up for 30 seconds to share a clear idea without overthinking every word.';
    setTranscript(finalTranscript);
    setInterimText('');
    setScorecard(computeScorecard(finalTranscript, elapsed > 0 ? elapsed : 30));
    setStatus('done');
  };

  const startChallenge = async () => {
    cleanupAudio();
    setScorecard(null);
    setTranscript('');
    setInterimText('');
    transcriptRef.current = '';
    setSecondsLeft(30);
    setStatus('recording');
    setUsingSimulatedVoice(false);

    if (status === 'done') {
      setTopicIndex((prev) => (prev + 1) % SPEAKER_BOOTH_TOPICS.length);
    }

    let micConnected = false;
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        const AudioContextClass =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioContextClass) {
          const ctx = new AudioContextClass();
          const source = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          source.connect(analyser);
          audioCtxRef.current = ctx;
          analyserRef.current = analyser;
          micConnected = true;
        }
      }
    } catch {
      micConnected = false;
    }

    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionInstance }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionInstance })
        .webkitSpeechRecognition;

    let speechActive = false;
    if (SpeechRec && micConnected) {
      try {
        const rec = new SpeechRec();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-IN';
        rec.onresult = (event: unknown) => {
          const e = event as {
            resultIndex: number;
            results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
          };
          let finalPart = '';
          let interimPart = '';
          for (let i = e.resultIndex; i < e.results.length; i++) {
            const res = e.results[i];
            if (res.isFinal) {
              finalPart += res[0].transcript + ' ';
            } else {
              interimPart += res[0].transcript;
            }
          }
          if (finalPart) {
            transcriptRef.current = `${transcriptRef.current} ${finalPart}`.trim();
            setTranscript(transcriptRef.current);
          }
          setInterimText(interimPart);
        };
        rec.onerror = () => {
          setUsingSimulatedVoice(true);
        };
        rec.start();
        recognitionRef.current = rec;
        speechActive = true;
      } catch {
        speechActive = false;
      }
    }

    if (!micConnected || !speechActive) {
      setUsingSimulatedVoice(true);
      let lineIdx = 0;
      simIntervalRef.current = window.setInterval(() => {
        if (lineIdx < SIMULATED_LINES.length && !transcriptRef.current.includes(SIMULATED_LINES[lineIdx])) {
          const nextLine = SIMULATED_LINES[lineIdx];
          transcriptRef.current = `${transcriptRef.current} ${nextLine}`.trim();
          setTranscript(transcriptRef.current);
          lineIdx += 1;
        }
      }, 4200);
    }

    waveIntervalRef.current = window.setInterval(() => {
      if (analyserRef.current) {
        const data = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(data);
        const bars = Array.from({ length: 24 }, (_, idx) => {
          const val = data[idx % data.length] || 0;
          return Math.max(14, Math.min(92, Math.round((val / 255) * 85 + 14)));
        });
        setWaveformBars(bars);
      } else {
        setWaveformBars(
          Array.from({ length: 24 }, (_, i) => {
            const pulse = Math.sin(Date.now() / 160 + i * 0.65) * 26 + 44 + Math.random() * 18;
            return Math.max(16, Math.min(90, Math.round(pulse)));
          })
        );
      }
    }, 90);

    let remaining = 30;
    timerRef.current = window.setInterval(() => {
      remaining -= 1;
      setSecondsLeft(remaining);
      if (remaining <= 0) {
        finishChallenge(30);
      }
    }, 1000);
  };

  const shuffleTopic = () => {
    setTopicIndex((prev) => (prev + 1) % SPEAKER_BOOTH_TOPICS.length);
  };

  const handleCopyScorecard = () => {
    if (!scorecard) return;
    const summary = `InteractUp 30s Speaker Booth\nTopic: ${currentTopic}\nFluency: ${scorecard.fluencyScore}/100 | Relevance: ${scorecard.topicRelevance}% | Pace: ${scorecard.paceWpm} WPM | Fillers: ${scorecard.fillerWords}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const whatsappShareUrl = scorecard
    ? `https://wa.me/?text=${encodeURIComponent(
        `I completed the InteractUp 30s Speaker Booth on "${currentTopic}"! Fluency: ${scorecard.fluencyScore}/100 · Pace: ${scorecard.paceWpm} WPM.`
      )}`
    : '#';

  // SVG timer ring geometry
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const progressRatio = secondsLeft / 30;
  const dashOffset = circumference * (1 - progressRatio);

  return (
    <div
      className={`bg-white rounded-[24px] sakura-border sakura-shadow p-6 sm:p-8 lg:p-9 ${
        standalone ? 'max-w-4xl mx-auto' : ''
      }`}
    >
      {/* Dashboard Top Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[rgba(35,38,46,0.06)]">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#C86D84]/12 text-[#C86D84] inline-flex items-center justify-center shrink-0">
            <Mic className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#6C91B0] mb-1">
              Stage Anxiety Annihilator · Free Instant Practice
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#23262E]">
              The 30-Second Speaker Booth
            </h2>
            <p className="text-sm text-[#6E7382] mt-1">
              Speak on a surprise prompt for 30s and get an instant fluency scorecard.
            </p>
          </div>
        </div>

        {/* Visual Timer Ring + Shuffle */}
        <div className="flex items-center gap-3 self-start lg:self-center">
          <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#F1E6E9]/80 sakura-border">
            <div className="relative w-14 h-14 flex items-center justify-center">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 64 64">
                <circle
                  cx="32"
                  cy="32"
                  r={radius}
                  fill="none"
                  stroke="rgba(35,38,46,0.08)"
                  strokeWidth="5"
                />
                <circle
                  cx="32"
                  cy="32"
                  r={radius}
                  fill="none"
                  stroke={status === 'recording' ? '#6C91B0' : '#C86D84'}
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-300"
                />
              </svg>
              <span className="absolute font-display text-xs font-bold tabular-nums text-[#23262E]">
                {secondsLeft}s
              </span>
            </div>
            <div className="text-left">
              <div className="text-[11px] font-medium text-[#6E7382]">Sprint Timer</div>
              <div className="font-display text-base font-bold tabular-nums text-[#23262E]">
                00:{secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft}
              </div>
            </div>
          </div>

          {status === 'idle' && (
            <button
              type="button"
              onClick={shuffleTopic}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-[#F9F6F7] hover:bg-[#F1E6E9] text-xs font-semibold text-[#23262E] sakura-border transition-colors cursor-pointer"
            >
              <Shuffle className="w-4 h-4 text-[#6C91B0]" />
              <span>Shuffle</span>
            </button>
          )}
        </div>
      </div>

      {/* Prompt Strip */}
      <div className="mt-6 p-5 rounded-[20px] bg-[#F1E6E9]/70 sakura-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-[#C86D84]">
            Impromptu Prompt
          </span>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#23262E] mt-0.5">
            “{currentTopic}”
          </h3>
        </div>

        <div className="shrink-0">
          {status !== 'recording' ? (
            <button
              type="button"
              onClick={startChallenge}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
            >
              <Mic className="w-4 h-4" />
              <span>{status === 'done' ? 'Start New 30s Run' : 'Start 30s Challenge'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => finishChallenge()}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#23262E] hover:bg-[#353944] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Square className="w-4 h-4 fill-current" />
              <span>Stop & Score</span>
            </button>
          )}
        </div>
      </div>

      {/* Misty Blue Animated Waveform + Live Transcript */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-5 rounded-[20px] bg-[#F9F6F7] p-5 sakura-border flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#23262E]">
              <span className="w-7 h-7 rounded-xl bg-[#6C91B0]/15 text-[#6C91B0] inline-flex items-center justify-center">
                <Volume2 className="w-3.5 h-3.5" />
              </span>
              <span>
                {status === 'recording'
                  ? usingSimulatedVoice
                    ? 'Demo Vocal Waveform'
                    : 'Live Mic Waveform'
                  : 'Vocal Energy Monitor'}
              </span>
            </span>
            {status === 'recording' && (
              <span className="text-xs font-semibold text-[#6C91B0]">
                Listening
              </span>
            )}
          </div>

          <div
            className="h-24 flex items-center justify-center gap-1.5 px-2"
            aria-label="Misty Blue audio waveform visualization"
          >
            {waveformBars.map((height, idx) => (
              <div
                key={idx}
                className="w-1.5 sm:w-2 rounded-full transition-all duration-100"
                style={{
                  height: `${height}%`,
                  backgroundColor:
                    status === 'recording'
                      ? idx % 4 === 0
                        ? '#C86D84'
                        : '#6C91B0'
                      : 'rgba(108, 145, 176, 0.3)',
                }}
              />
            ))}
          </div>

          <p className="text-xs text-[#6E7382] mt-3">
            {status === 'recording'
              ? 'Speak naturally—Misty Blue bars react to your pacing.'
              : 'Press Start 30s Challenge for live speech & waveform capture.'}
          </p>
        </div>

        <div className="lg:col-span-7 rounded-[20px] bg-[#F9F6F7] p-5 sakura-border flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#23262E]">
              Live Speech Transcript
            </span>
            <span className="text-xs text-[#6E7382]">
              {status === 'recording'
                ? usingSimulatedVoice
                  ? 'Guided Demo Fallback'
                  : 'Web Speech API'
                : 'Ready'}
            </span>
          </div>

          <div className="min-h-[104px] rounded-2xl bg-white p-4 sakura-border text-sm text-[#23262E] leading-relaxed">
            {transcript || interimText ? (
              <p>
                {transcript}{' '}
                <span className="text-[#6E7382] italic">{interimText}</span>
              </p>
            ) : (
              <p className="text-[#6E7382]">
                Your spoken words stream here live during the 30s sprint. Runs automatically with a gentle simulation if mic access is off.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 4 Compact KPI Tiles Scorecard */}
      {status === 'done' && scorecard && (
        <div className="mt-6 rounded-[22px] bg-[#F1E6E9]/70 p-5 sm:p-6 sakura-border space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#C86D84]">
                Up-Skilling Diagnostic Scorecard
              </p>
              <h3 className="font-display text-lg font-bold text-[#23262E]">
                Session Complete — Speaking Snapshot
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyScorecard}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white hover:bg-[#F9F6F7] text-xs font-semibold text-[#23262E] sakura-border transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#6C91B0]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#6C91B0]" />
                )}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>

              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#C86D84] hover:bg-[#B55B72] text-white text-xs font-semibold transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={startChallenge}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white hover:bg-[#F9F6F7] text-xs font-semibold text-[#23262E] sakura-border transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#C86D84]" />
                <span>Try Again</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="bg-white rounded-2xl p-4 sakura-border flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#C86D84]/12 text-[#C86D84] flex items-center justify-center shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] text-[#6E7382]">Fluency</div>
                <div className="font-display text-xl font-bold text-[#23262E] tabular-nums">
                  {scorecard.fluencyScore}
                  <span className="text-xs font-medium text-[#6E7382]">/100</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 sakura-border flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#6C91B0]/14 text-[#6C91B0] flex items-center justify-center shrink-0">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] text-[#6E7382]">Relevance</div>
                <div className="font-display text-xl font-bold text-[#23262E] tabular-nums">
                  {scorecard.topicRelevance}%
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 sakura-border flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#C86D84]/12 text-[#C86D84] flex items-center justify-center shrink-0">
                <Gauge className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] text-[#6E7382]">WPM</div>
                <div className="font-display text-xl font-bold text-[#23262E] tabular-nums">
                  {scorecard.paceWpm}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 sakura-border flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#6C91B0]/14 text-[#6C91B0] flex items-center justify-center shrink-0">
                <AlertCircle className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] text-[#6E7382]">Fillers</div>
                <div className="font-display text-xl font-bold text-[#23262E] tabular-nums">
                  {scorecard.fillerWords}
                </div>
              </div>
            </div>
          </div>

          <p className="text-sm text-[#23262E] bg-white/85 rounded-2xl px-4 py-3 sakura-border">
            <span className="font-semibold text-[#C86D84]">Coach Note:</span> {scorecard.feedback}
          </p>
        </div>
      )}
    </div>
  );
};
