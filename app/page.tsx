'use client';

import { FormEvent, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { interpretCommand, type AgentAction, type AgentActionType } from '@/lib/agent';

const starterSuggestions = [
  'Navigate to the nearest coffee shop',
  'Play a chill lo-fi playlist on YouTube',
  'Find productivity articles about deep work',
  'Set a reminder to stretch in 20 minutes'
];

const gradients = {
  map: 'from-emerald-500/20 via-emerald-400/10 to-teal-500/10',
  youtube: 'from-rose-500/20 via-rose-400/10 to-amber-500/10',
  music: 'from-indigo-500/20 via-violet-400/10 to-sky-500/10',
  web: 'from-amber-500/20 via-amber-400/10 to-orange-500/10',
  reminder: 'from-cyan-500/20 via-cyan-400/10 to-blue-500/10',
  response: 'from-slate-500/20 via-slate-400/10 to-slate-500/10'
} satisfies Record<AgentActionType, string>;

const typeLabels: Record<AgentActionType, string> = {
  map: 'Navigation',
  youtube: 'Video',
  music: 'Audio',
  web: 'Web',
  reminder: 'Reminder',
  response: 'Assistant'
};

const badgeColors: Record<AgentActionType, string> = {
  map: 'border-emerald-500 text-emerald-300',
  youtube: 'border-rose-500 text-rose-300',
  music: 'border-indigo-500 text-indigo-300',
  web: 'border-amber-500 text-amber-300',
  reminder: 'border-cyan-500 text-cyan-300',
  response: 'border-slate-500 text-slate-300'
};

const Panel = ({
  title,
  description,
  children
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) => (
  <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg p-6 shadow-xl shadow-black/40 flex flex-col gap-4">
    <div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="text-sm text-slate-300">{description}</p>
    </div>
    <div className="flex-1 min-h-[260px] rounded-2xl border border-white/10 overflow-hidden bg-black/40">
      {children}
    </div>
  </div>
);

const ActionBadge = ({ type }: { type: AgentActionType }) => (
  <span
    className={clsx(
      'inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide uppercase',
      badgeColors[type]
    )}
  >
    {typeLabels[type]}
  </span>
);

const lastOfType = (items: AgentAction[], type: AgentActionType) => {
  for (let i = items.length - 1; i >= 0; i -= 1) {
    if (items[i].type === type) return items[i];
  }
  return undefined;
};

export default function HomePage() {
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState<AgentAction[]>([]);
  const [isThinking, setIsThinking] = useState(false);

  const mapAction = useMemo(() => lastOfType(history, 'map'), [history]);
  const videoAction = useMemo(() => lastOfType(history, 'youtube'), [history]);
  const musicAction = useMemo(() => lastOfType(history, 'music'), [history]);
  const webAction = useMemo(() => lastOfType(history, 'web'), [history]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsThinking(true);

    setTimeout(() => {
      const actions = interpretCommand(command);
      setHistory((prev) => [...prev, ...actions]);
      setCommand('');
      setIsThinking(false);
    }, 320);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-10 flex flex-col gap-10">
      <section className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-black p-8 shadow-2xl shadow-black/60">
        <div className="flex flex-col gap-3">
          <span className="text-sm text-ink-200 tracking-[0.4em] uppercase">Agentic kernel</span>
          <h1 className="text-4xl md:text-5xl font-semibold text-white tracking-tight">
            Your autonomous command center
          </h1>
          <p className="text-base text-slate-300 max-w-2xl">
            Orchestrate navigation, audiovisual experiences, and productivity flows with natural language.
            Drop a command and the agent will spin up the right tools instantly.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="relative flex flex-col gap-4">
          <div className="flex flex-col md:flex-row gap-3">
            <input
              value={command}
              onChange={(event) => setCommand(event.target.value)}
              placeholder="Try: Navigate to 221B Baker Street"
              className="flex-1 rounded-2xl border border-white/10 bg-black/60 px-6 py-4 text-base text-white placeholder:text-slate-500 focus:border-ink-400"
            />
            <button
              type="submit"
              disabled={!command.trim() || isThinking}
              className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-ink-600 to-ink-400 px-6 py-3 font-semibold text-white shadow-lg shadow-ink-900/50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isThinking ? 'Processing…' : 'Deploy'}
            </button>
          </div>
          <div className="flex flex-wrap gap-2 text-sm text-slate-400">
            {starterSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => setCommand(suggestion)}
                className="rounded-full border border-white/5 bg-white/5 px-4 py-1 transition hover:border-ink-400 hover:text-ink-200"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </form>
      </section>

      <section className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="flex flex-col gap-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg p-6 shadow-xl shadow-black/40">
            <header className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-white">Action timeline</h2>
                <p className="text-sm text-slate-400">
                  Every decision the agent takes is logged with transparent context.
                </p>
              </div>
              <span className="rounded-full bg-ink-400/20 px-4 py-1 text-xs text-ink-100">
                {history.length || 'Idle'}
              </span>
            </header>
            <div className="mt-6 flex flex-col gap-4 max-h-[460px] overflow-y-auto pr-2">
              <AnimatePresence initial={false}>
                {history.map((entry) => (
                  <motion.article
                    key={entry.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className={clsx(
                      'relative rounded-2xl border border-white/10 bg-gradient-to-br p-5 text-sm text-slate-200 shadow-lg shadow-black/30',
                      gradients[entry.type]
                    )}
                  >
                    <div className="mb-3 flex items-center justify-between text-xs">
                      <ActionBadge type={entry.type} />
                      <span className="text-slate-400">
                        {new Date(entry.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-white mb-1">{entry.title}</h3>
                    <p className="text-slate-200/90 leading-relaxed">{entry.description}</p>
                    {entry.metadata && (
                      <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300">
                        {Object.entries(entry.metadata).map(([key, value]) => (
                          <span
                            key={key}
                            className="rounded-full border border-white/10 bg-black/30 px-3 py-1 capitalize"
                          >
                            {key.replace(/([A-Z])/g, ' $1').trim()}: <span className="text-white/90">{value}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.article>
                ))}
              </AnimatePresence>
              {!history.length && (
                <div className="rounded-2xl border border-dashed border-slate-700/80 bg-black/20 p-6 text-sm text-slate-400">
                  Your timeline is clear. Launch a command to see the agent activate multiple domains in parallel.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg p-6 shadow-xl shadow-black/40">
            <h2 className="text-xl font-semibold text-white mb-4">Operational intelligence</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                <h3 className="text-sm font-semibold text-white">Context memory</h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  The agent remembers your last {Math.min(history.length, 6)} directives and cross-links them for
                  nuanced follow-through.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                <h3 className="text-sm font-semibold text-white">Parallel tooling</h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  Navigation, media, and productivity modules activate autonomously without manual switching.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                <h3 className="text-sm font-semibold text-white">Adaptive heuristics</h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  Linguistic patterns drive intent mapping so even casual phrasing hits the right stack.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                <h3 className="text-sm font-semibold text-white">Hands-free follow-up</h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  Voice assist hooks and automation endpoints can plug in for fully ambient interactions.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <Panel
            title="Live navigation"
            description={
              mapAction
                ? 'Rendering live Google Maps guidance based on your latest travel intent.'
                : 'Drop a destination and I will open the route instantly.'
            }
          >
            {mapAction ? (
              <iframe
                key={mapAction.id}
                src={`https://www.google.com/maps?q=${mapAction.metadata?.mapQuery ?? ''}&output=embed`}
                className="h-full w-full"
                allow="fullscreen"
                loading="lazy"
              />
            ) : (
              <EmptyPanel message="Awaiting your navigation directive" />
            )}
          </Panel>

          <Panel
            title="YouTube control"
            description={
              videoAction
                ? 'Streaming a dynamic video search aligned with your latest request.'
                : 'Cue up any topic and I will spin the best video feed.'
            }
          >
            {videoAction ? (
              <iframe
                key={videoAction.id}
                src={`https://www.youtube.com/embed?autoplay=1&mute=1&enablejsapi=1&origin=https://agentic-3e186e31.vercel.app&listType=search&list=${videoAction.metadata?.youtubeQuery ?? ''}`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <EmptyPanel message="No video playing yet" />
            )}
          </Panel>

          <Panel
            title="Soundscape"
            description={
              musicAction
                ? 'Autoplaying an adaptive ambient track based on your vibe request.'
                : 'Summon a song, genre, or mood — the agent handles the mix.'
            }
          >
            {musicAction ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-indigo-900/60 to-slate-900/80 p-6 text-center">
                <div className="flex items-center gap-3 text-indigo-200">
                  <span className="h-2 w-2 animate-ping rounded-full bg-indigo-300" />
                  <span className="text-xs uppercase tracking-widest">Now playing</span>
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {decodeURIComponent(musicAction.metadata?.musicQuery ?? '').replace(/\+/g, ' ')}
                </h3>
                <audio
                  key={musicAction.id}
                  className="w-full"
                  controls
                  autoPlay
                  loop
                  src="https://cdn.pixabay.com/download/audio/2023/09/14/audio_87fe52b7d6.mp3?filename=midnight-journey-161930.mp3"
                >
                  Your browser does not support the audio element.
                </audio>
                <p className="text-xs text-indigo-200/80">
                  Streaming royalty-free ambient layers while the agent scouts better matching tracks.
                </p>
              </div>
            ) : (
              <EmptyPanel message="Music deck standing by" />
            )}
          </Panel>

          <Panel
            title="Web briefing"
            description={
              webAction
                ? 'Quick access to search results sparked by your latest research prompt.'
                : 'Ask for a topic and I will surface curated intel instantly.'
            }
          >
            {webAction ? (
              <div className="flex h-full flex-col gap-4 bg-gradient-to-br from-amber-900/40 to-slate-900/70 p-6 text-slate-100">
                <div className="text-xs uppercase tracking-wide text-amber-200">Focused query</div>
                <h3 className="text-xl font-semibold text-white">
                  {decodeURIComponent(webAction.metadata?.webQuery ?? '').replace(/\+/g, ' ')}
                </h3>
                <p className="text-sm text-amber-100/80 leading-relaxed">
                  I drafted a web reconnaissance packet aligned with your prompt. Launch the curated search in a new
                  tab to continue the investigation.
                </p>
                <a
                  href={`https://duckduckgo.com/?q=${webAction.metadata?.webQuery ?? ''}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-5 py-2 text-sm font-semibold text-amber-100 transition hover:bg-amber-500/20"
                >
                  Open results
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                    <path d="M12.293 3.293a1 1 0 0 1 1.414 0l4.999 5a1 1 0 0 1-1.414 1.414L13 6.414V17a1 1 0 1 1-2 0V6.414L7.707 9.707a1 1 0 0 1-1.414-1.414l5-5z" />
                    <path d="M5 17a1 1 0 0 1-1 1H2a1 1 0 1 1 0-2h2V3a2 2 0 0 1 2-2h3a1 1 0 0 1 0 2H6v14z" />
                  </svg>
                </a>
              </div>
            ) : (
              <EmptyPanel message="Intel board idle" />
            )}
          </Panel>
        </div>
      </section>
    </main>
  );
}

function EmptyPanel({ message }: { message: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-black/50 text-sm text-slate-400">
      {message}
    </div>
  );
}
