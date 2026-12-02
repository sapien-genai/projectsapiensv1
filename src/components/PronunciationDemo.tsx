import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, Volume2 } from 'lucide-react';

/**
 * Homepage demo for the pronunciation research: a speech engine first guesses
 * an athlete's name from its spelling, then says it from the verified mapping.
 * Audio is the visitor's own built-in browser voice (Web Speech API), which
 * accepts text only, so the verified take is spoken from syllables that follow
 * the phoneme mapping shown on screen. The waveform animates in each state.
 */

const BARS = [15, 24, 35, 38, 25, 31, 56, 65, 47, 22, 64, 87, 75, 30, 56, 96, 98, 58, 35, 90, 110, 83, 23, 70, 105, 96, 49, 42, 87, 94, 63, 16, 60, 77, 63, 29, 34, 51, 47, 30, 18, 25, 22];

const TAKES = {
  guess: { say: 'Joel Iyiegbuniwe', label: 'Guessed from the spelling', shown: 'Joel Iyiegbuniwe', detail: 'No reference. The engine improvises.' },
  verified: { say: 'Joel. ee yay boo nee way', label: 'From the verified mapping', shown: 'JOEL ee-YAY-boo-NEE-way', detail: 'dʒoʊl · i-jeɪ-bu-ni-weɪ' },
} as const;
type Take = keyof typeof TAKES;
type State = 'idle' | Take;

export default function PronunciationDemo() {
  const [state, setState] = useState<State>('idle');
  const [heard, setHeard] = useState<Take[]>([]);
  const [silent, setSilent] = useState(false);
  const run = useRef(0);

  useEffect(() => {
    setSilent(!('speechSynthesis' in window));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run is a counter, not a DOM node; bumping it cancels any sequence in flight
    return () => { run.current++; window.speechSynthesis?.cancel(); };
  }, []);

  const speak = useCallback((take: Take, id: number) => new Promise<void>(resolve => {
    setState(take);
    let finished = false;
    const finish = () => { if (finished) return; finished = true; window.clearTimeout(limit); if (run.current === id) setHeard(list => list.includes(take) ? list : [...list, take]); resolve(); };
    // Some browsers never report the end of speech; move on regardless.
    const limit = window.setTimeout(finish, 'speechSynthesis' in window ? 6000 : 1800);
    if (!('speechSynthesis' in window)) return;
    const utterance = new SpeechSynthesisUtterance(TAKES[take].say);
    utterance.lang = 'en-US';
    utterance.rate = take === 'verified' ? 0.85 : 0.95;
    utterance.onend = finish;
    utterance.onerror = finish;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }), []);

  const play = useCallback(async (takes: Take[]) => {
    const id = ++run.current;
    for (const take of takes) {
      if (run.current !== id) return;
      await speak(take, id);
      if (run.current === id && take !== takes[takes.length - 1]) await new Promise(resolve => window.setTimeout(resolve, 450));
    }
    if (run.current === id) setState('idle');
  }, [speak]);

  const busy = state !== 'idle';
  return <div>
    <p className="!text-xs uppercase tracking-[1.5px] text-[#555]">Joel Iyiegbuniwe · linebacker drafted by the Chicago Bears</p>
    <div className="wave" data-state={state} aria-hidden="true">{BARS.map((height, i) => <i key={i} style={{ height: `${height}px`, animationDelay: `${-i * 90}ms` }} />)}</div>
    <div className="grid gap-px border border-[#d4d9d1] bg-[#d4d9d1] sm:grid-cols-2">
      {(Object.keys(TAKES) as Take[]).map((take, i) => {
        const active = state === take;
        const revealed = take === 'guess' || heard.includes('verified') || state === 'verified';
        return <button key={take} type="button" onClick={() => play([take])} disabled={busy} aria-label={`Play: ${TAKES[take].label.toLowerCase()}`}
          className={`flex flex-col items-start gap-1 p-5 text-left transition-colors duration-300 motion-reduce:transition-none ${active ? (take === 'guess' ? 'bg-[#fdf1ec]' : 'bg-[#e9f4f0]') : 'bg-white hover:bg-[#f7f8f6]'} disabled:cursor-default`}>
          <small className={`flex items-center gap-2 text-[11px] uppercase tracking-[1.5px] ${take === 'guess' ? 'text-[#b4441f]' : 'text-[#16745e]'}`}>0{i + 1} / {TAKES[take].label}{active && <Volume2 size={13} aria-hidden="true" />}</small>
          <strong className="mt-2 text-lg font-semibold leading-snug tracking-[-0.01em]">{revealed ? TAKES[take].shown : 'Play to reveal'}</strong>
          <span className="text-sm text-[#555]">{revealed ? TAKES[take].detail : 'Verified pronunciation and phonemes'}</span>
        </button>;
      })}
    </div>
    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
      <button type="button" onClick={() => play(['guess', 'verified'])} disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-[#101110] px-5 py-3 text-sm font-semibold text-white transition-opacity disabled:opacity-60">
        <Play size={15} aria-hidden="true" />{busy ? 'Playing…' : heard.length === 2 ? 'Play again' : 'Hear the difference'}
      </button>
      <p className="text-xs text-[#555]" role="status">{silent ? 'This browser has no built-in voice, so the demo plays without sound.' : state === 'guess' ? 'A speech engine guessing…' : state === 'verified' ? 'The same voice, given the verified pronunciation.' : 'Sound on. Spoken by your device’s built-in voice.'}</p>
    </div>
  </div>;
}
