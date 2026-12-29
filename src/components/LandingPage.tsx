import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { soundFx } from '../utils/soundEffects';
import { CURRICULUM_UNITS } from '../data/lessonsData';
import { Brand } from './Brand';
import { ArrowRight, ArrowUpRight, BookOpen, CircleCheck, Clock3, Gamepad2, GraduationCap, Keyboard, LockKeyhole, Medal, Pause, Play, ShieldCheck, Volume2, VolumeX } from 'lucide-react';

interface LandingPageProps {
  onStartLesson: () => void;
  onExploreGames: () => void;
  onTakeSpeedTest: () => void;
  onViewCurriculum: () => void;
}

const IFA_TOOLS = [
  { name: 'ColoriFa', url: 'https://colorifa.vercel.app/' },
  { name: 'TypiFa', url: 'https://typifa.vercel.app/' },
  { name: 'QRForge Ai', url: 'https://qrcod-pied-three.vercel.app/' },
  { name: 'Capital Case', url: 'https://capital-case-seven.vercel.app/' },
  { name: 'Typing-iFa', url: 'https://typingifa.vercel.app/' },
  { name: 'KanVarter', url: 'https://kanvarter.vercel.app/' },
  { name: 'iFa Sports Studio', url: 'https://ifasports.web.app/app/' },
  { name: 'DropiFa', url: 'https://dropifa.vercel.app/' },
  { name: 'MousiFa', url: 'https://mousifa.vercel.app/' },
];

const PRACTICE_SENTENCE = 'f j f j happy kid';
const DEMO_SENTENCES = ['iFa Design', 'Typing-iFa'];
const rows = ['QWERTYUIOP-','ASDFGHJKL','ZXCVBNM'];

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartLesson, onExploreGames, onTakeSpeedTest, onViewCurriculum,
}) => {
  const [demoTyped, setDemoTyped] = useState('');
  const [demoStreak, setDemoStreak] = useState(0);
  const [isDemoMistake, setIsDemoMistake] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [isMuted, setIsMuted] = useState(soundFx.getIsMuted());
  const [focused,setFocused] = useState(false);
  const demoInputRef = useRef<HTMLInputElement>(null);
  const totalLessons = CURRICULUM_UNITS.reduce((sum, unit) => sum + unit.lessons.length, 0);
  const sentence = focused ? PRACTICE_SENTENCE : DEMO_SENTENCES[phraseIndex];
  const next = sentence[demoTyped.length];
  const progress = Math.round(demoTyped.length / sentence.length * 100);
  const highlightedKey = pressedKey ?? (focused ? next : null);
  const isShift = !!pressedKey && /[A-Z]/.test(pressedKey);

  // Only automatic typing is silent. Manual practice and actual lessons
  // retain their existing recorded keyboard audio and sound settings.
  useEffect(() => {
    if (focused || paused) return;
    const timer = window.setTimeout(() => {
      if (pressedKey !== null) {
        setPressedKey(null);
      } else if (demoTyped.length >= sentence.length) {
        setPhraseIndex(i => (i + 1) % DEMO_SENTENCES.length);
        setDemoTyped('');
        setDemoStreak(0);
      } else {
        setPressedKey(sentence[demoTyped.length]);
        setDemoTyped(sentence.slice(0, demoTyped.length + 1));
        setDemoStreak(demoTyped.length + 1);
      }
    }, pressedKey !== null ? 115 : demoTyped.length === sentence.length ? 1250 : demoTyped.length === 0 ? 380 : 105);
    return () => window.clearTimeout(timer);
  }, [focused, paused, pressedKey, demoTyped, sentence]);

  const pressStyle = (key: string): React.CSSProperties =>
    pressedKey?.toUpperCase() === key || (key === 'SHIFT' && isShift)
      ? { transform: 'translateY(3px) scale(0.96)', boxShadow: '0 0 0 #6c9e50', transition: 'transform 70ms, box-shadow 70ms' }
      : { transition: 'transform 100ms, background 90ms, box-shadow 100ms' };

  const applyDemoKey = (key: string, code?: string) => {
    if (key === 'Backspace') {
      soundFx.playCorrectKey(0, false, 'Backspace');
      setIsDemoMistake(false);
      setDemoTyped(prev => prev.slice(0, -1));
      return;
    }
    if (key.length !== 1) return;
    const index = demoTyped.length;
    if (index >= sentence.length) {
      setDemoTyped('');
      setDemoStreak(0);
      return;
    }
    if (key === sentence[index]) {
      soundFx.playCorrectKey(demoStreak + 1, key === ' ', code);
      setDemoStreak(s => s + 1);
      setIsDemoMistake(false);
      setDemoTyped(prev => prev + key);
      if (index + 1 === sentence.length) {
        soundFx.playVictoryFanfare();
        confetti({ particleCount: 55, spread: 65, colors: ['#b9f377','#1c8b70','#ffffff'] });
      }
    } else {
      soundFx.playErrorKey();
      setIsDemoMistake(true);
      setDemoStreak(0);
      setTimeout(() => setIsDemoMistake(false), 300);
    }
  };

  const handleDemoKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key !== 'Backspace' && e.key.length !== 1) return;
    e.preventDefault();
    applyDemoKey(e.key, e.code);
  };

  const resetDemo = () => {
    setPressedKey(null);
    setDemoTyped('');
    setDemoStreak(0);
    setIsDemoMistake(false);
  };

  const pathways = [
    { id: '01', title: 'Guided lessons', desc: 'Build muscle memory one key at a time, with interactive hand placement and a structured curriculum.', meta: totalLessons + ' progressive lessons', icon: BookOpen, action: onViewCurriculum, color: 'sage' },
    { id: '02', title: 'Speed test', desc: 'Measure your typing speed and accuracy using timed passages. Print your results when you finish.', meta: '1 or 2 minute tests', icon: Clock3, action: onTakeSpeedTest, color: 'sky' },
    { id: '03', title: 'Typing games', desc: 'Turn practice into play with Balloon Pop and Space Word Defender. Improve your reaction time as you go.', meta: '2 interactive games', icon: Gamepad2, action: onExploreGames, color: 'lilac' },
  ];
  return (
    <div className="academy-home">
      <section className="home-hero">
        <div className="home-grid">
          <div className="hero-intro">
            <span className="home-kicker"><span className="live-dot" /> THE FREE TYPING ACADEMY</span>
            <h1>Type better.<br/>Go <span>further.</span></h1>
            <p className="hero-lead">A better way to learn typing. Build confidence with guided practice, real keyboard sounds, engaging games and speed tests for every elementary grade.</p>
            <div className="hero-buttons">
              <button onClick={onStartLesson} className="primary-action">Start learning <ArrowRight size={20} /></button>
              <button onClick={onTakeSpeedTest} className="secondary-action"><Clock3 size={18} /> Speed test</button>
            </div>
            <div className="hero-trust">
              <span><CircleCheck size={17} /> Completely free</span>
              <span><ShieldCheck size={17} /> No account needed</span>
              <span><LockKeyhole size={16} /> Progress saved locally</span>
            </div>
          </div>

          <div className={'practice-studio' + (focused ? ' is-focused' : '')} aria-label="Live typing practice">
            <div className="studio-header">
              <div className="studio-label"><span className="studio-icon"><Keyboard size={21}/></span><span><b>Practice studio</b><small>{focused ? 'INTERACTIVE DEMO' : 'SILENT AUTO DEMO'}</small></span></div>
              <button className="studio-sound" onMouseDown={e=>{if(focused) e.preventDefault();}} onClick={() => {
                if (focused) { setIsMuted(soundFx.toggleMute()); demoInputRef.current?.focus(); }
                else { setPressedKey(null); setPaused(p => !p); }
              }} aria-label={focused ? (isMuted ? 'Enable typing sounds' : 'Mute typing sounds') : paused ? 'Play demo animation' : 'Pause demo animation'}
                aria-pressed={focused ? !isMuted : paused}>
                {focused ? (isMuted ? <VolumeX size={15}/> : <Volume2 size={15}/>) : paused ? <Play size={14}/> : <Pause size={14}/>}
                {focused ? (isMuted ? 'Sound off' : 'Sound on') : paused ? 'Play demo' : 'Pause demo'}
              </button>
            </div>
            <div className="studio-display" onClick={() => demoInputRef.current?.focus()} role="group" aria-label="Click to type the practice sentence">
              <div className="studio-display-top"><span><span className="live-dot"/> {demoTyped.length === sentence.length ? 'COMPLETED' : focused ? 'HOME ROW • WARM UP' : 'AUTO TYPE • SILENT'}</span><span>{demoTyped.length}/{sentence.length}</span></div>
              <div className="studio-phrase" aria-hidden="true">
                {sentence.split('').map((ch, i) => (
                  <span key={i} className={'studio-char' + (i < demoTyped.length ? ' typed' : i === demoTyped.length && focused ? (isDemoMistake ? ' current wrong' : ' current') : '')}
                    style={!focused && i >= demoTyped.length ? {color: 'transparent', position: 'relative'} : undefined}>
                    {ch === ' ' ? (i === demoTyped.length && focused ? '␣' : '\u00A0') : ch}
                    {!focused && i === demoTyped.length && <i style={{position: 'absolute', left: 2, width: 2, height: '80%', borderRadius: 2, background: '#b9f377'}} />}
                  </span>
                ))}
              </div>
              <div className={'studio-hint' + (isDemoMistake ? ' wrong' : '')}>{focused ? (demoTyped.length === sentence.length ? 'Great work! Press any key to try again.' : isDemoMistake ? 'Try the highlighted key again.' : 'Keep going. Follow the highlighted key.') : <span style={{display:'inline-flex', gap:6, alignItems:'center'}}><VolumeX size={13}/> Silent animation · Click here to try typing</span>}</div>
              <input ref={demoInputRef} type="text" value="" onChange={e=>{const key=e.target.value.slice(-1); if(key) applyDemoKey(key);}} onKeyDown={handleDemoKey} onFocus={()=>{resetDemo();setFocused(true);}} onBlur={()=>{resetDemo();setPhraseIndex(0);setFocused(false);}} className="studio-input" aria-label="Interactive demo typing input" autoComplete="off" autoCapitalize="off" spellCheck={false}/>
            </div>
            <div className="studio-keyboard" aria-hidden="true">
              {rows.map((r,i)=><div className={'key-row row-'+i} key={i}>{r.split('').map(k=><span className={'studio-key'+(highlightedKey?.toUpperCase()===k?' active':'')+(k==='F'||k==='J'?' home-key':'')} key={k} style={pressStyle(k)}>{k}</span>)}</div>)}
              <div className="key-row key-space"><span className={'studio-key function-key'+(isShift?' active':'')} style={pressStyle('SHIFT')}>⇧</span><span className={'studio-key space-key'+(highlightedKey===' '?' active':'')} style={pressStyle(' ')}>SPACE</span><span className="studio-key function-key">↵</span></div>
            </div>
            <div className="studio-stats"><div><small>STREAK</small><strong>{demoStreak}<span> keys</span></strong></div><div className="studio-progress"><div><small>PROGRESS</small><b>{progress}%</b></div><div className="studio-track"><i style={{width:progress+'%'}}/></div></div><button className="studio-next" onClick={onStartLesson} aria-label="Open first lesson"><ArrowUpRight size={20}/></button></div>
          </div>
        </div>
        <div className="hero-bottom"><span>LEARN AT YOUR OWN PACE</span><span className="hero-rule"/><span>01 / START HERE</span></div>
      </section>

      <section className="home-section learn-section">
        <div className="section-title"><div><div className="home-kicker"><span className="section-index">01</span> YOUR LEARNING PATH</div><h2>Choose how you practice.</h2></div><p>From your first key press to your fastest paragraph, a tool for every step.</p></div>
        <div className="path-grid">
          {pathways.map(({id,title,desc,meta,icon:Icon,action,color})=><button className={'path-card '+color} key={id} onClick={action}><div className="path-card-top"><span className="path-icon"><Icon size={27}/></span><span className="path-number">{id} / 03</span></div><h3>{title}</h3><p>{desc}</p><div className="path-bottom"><span>{meta}</span><span className="path-arrow"><ArrowUpRight size={19}/></span></div></button>)}
        </div>
      </section>

      <section className="home-section learning-levels">
        <div className="level-intro"><div className="home-kicker"><span className="section-index">02</span> GROW WITH CONFIDENCE</div><h2>Small steps.<br/>Real progress.</h2><p>Follow a grade-based curriculum, earn achievement badges, and celebrate your progress with printable certificates.</p><button onClick={onViewCurriculum} className="secondary-action">Explore curriculum <ArrowRight size={17}/></button></div>
        <div className="level-list">
          {[{n:'01',title:'Foundations',grade:'Kindergarten – Grade 1',desc:'Home-row keys, finger placement and simple letter combinations.'},{n:'02',title:'Build fluency',grade:'Grades 2–3',desc:'Top and bottom rows, words, rhythm and accuracy.'},{n:'03',title:'Find your flow',grade:'Grades 4–5',desc:'Punctuation, paragraphs, speed and full typing assessments.'}].map(row=><div className="level-row" key={row.n}><span>{row.n}</span><div><small>{row.grade}</small><h3>{row.title}</h3><p>{row.desc}</p></div><GraduationCap size={22}/></div>)}
        </div>
      </section>

      <section className="home-section benefits-row">
        <div><Keyboard size={22}/><span><b>Real keyboard audio</b><small>Authentic recordings and optional quiet mode.</small></span></div>
        <div><Medal size={22}/><span><b>Meaningful milestones</b><small>Track accuracy, speed, stars and achievements.</small></span></div>
        <div><ShieldCheck size={22}/><span><b>Made for learning</b><small>Free practice with locally saved progress.</small></span></div>
      </section>
      <section className="home-final"><div><span className="home-kicker">YOUR NEXT KEY IS HERE</span><h2>Ready when you are.</h2><p>Take the first step towards confident typing.</p></div><button onClick={onStartLesson} className="primary-action">Start learning <Play fill="currentColor" size={17}/></button></section>
      <footer className="home-footer" style={{flexWrap:'wrap'}}>
        <Brand/>
        <span>© {new Date().getFullYear()} Typing-iFa · Made by i-Fa Design</span>
        <div><button onClick={onViewCurriculum}>Lessons</button><button onClick={onExploreGames}>Games</button><button onClick={onTakeSpeedTest}>Speed test</button></div>
        <nav aria-label="Explore iFa tools" className="flex w-full flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#dce5de] pt-3 text-xs">
          <span className="font-bold text-[#345649] whitespace-nowrap">Explore iFa tools</span>
          {IFA_TOOLS.map(({name,url}) => (
            <a key={name} href={url} target={name === 'Typing-iFa' ? undefined : '_blank'} rel="noopener noreferrer"
              aria-current={name === 'Typing-iFa' ? 'page' : undefined}
              className="whitespace-nowrap rounded-sm py-1 font-medium text-[#537063] hover:text-[#1d5948] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36745d]">{name}</a>
          ))}
        </nav>
      </footer>
    </div>
  );
};
