import React, { useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { soundFx } from '../utils/soundEffects';
import { CURRICULUM_UNITS } from '../data/lessonsData';
import { Brand } from './Brand';
import { ArrowRight, ArrowUpRight, BookOpen, CircleCheck, Clock3, Gamepad2, GraduationCap, Keyboard, LockKeyhole, Medal, Play, ShieldCheck, Volume2, VolumeX } from 'lucide-react';

interface LandingPageProps {
  onStartLesson: () => void;
  onExploreGames: () => void;
  onTakeSpeedTest: () => void;
  onViewCurriculum: () => void;
}

const DEMO_SENTENCE = 'f j f j happy kid';
const rows = ['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartLesson, onExploreGames, onTakeSpeedTest, onViewCurriculum,
}) => {
  const [demoTyped, setDemoTyped] = useState('');
  const [demoStreak, setDemoStreak] = useState(0);
  const [isDemoMistake, setIsDemoMistake] = useState(false);
  const [isMuted, setIsMuted] = useState(soundFx.getIsMuted());
  const [focused,setFocused] = useState(false);
  const demoInputRef = useRef<HTMLInputElement>(null);
  const totalLessons = CURRICULUM_UNITS.reduce((sum, unit) => sum + unit.lessons.length, 0);
  const next = DEMO_SENTENCE[demoTyped.length];
  const progress = Math.round(demoTyped.length / DEMO_SENTENCE.length * 100);

  const applyDemoKey = (key: string, code?: string) => {
    if (key === 'Backspace') {
      soundFx.playCorrectKey(0, false, 'Backspace');
      setIsDemoMistake(false);
      setDemoTyped(prev => prev.slice(0, -1));
      return;
    }
    if (key.length !== 1) return;
    const index = demoTyped.length;
    if (index >= DEMO_SENTENCE.length) {
      setDemoTyped('');
      setDemoStreak(0);
      return;
    }
    if (key === DEMO_SENTENCE[index]) {
      soundFx.playCorrectKey(demoStreak + 1, key === ' ', code);
      setDemoStreak(s => s + 1);
      setIsDemoMistake(false);
      setDemoTyped(prev => prev + key);
      if (index + 1 === DEMO_SENTENCE.length) {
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
    applyDemoKey(e.key,e.code);
  };
  const toggleSound = () => setIsMuted(soundFx.toggleMute());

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
              <div className="studio-label"><span className="studio-icon"><Keyboard size={21}/></span><span><b>Practice studio</b><small>LIVE INTERACTIVE DEMO</small></span></div>
              <button className="studio-sound" onClick={toggleSound} aria-pressed={!isMuted}>{isMuted ? <VolumeX size={15}/> : <Volume2 size={15}/>} {isMuted ? 'Sound off' : 'Sound on'}</button>
            </div>
            <div className="studio-display" onClick={() => demoInputRef.current?.focus()} role="group" aria-label="Click to type the practice sentence">
              <div className="studio-display-top"><span><span className="live-dot"/> {demoTyped.length === DEMO_SENTENCE.length ? 'COMPLETED' : 'HOME ROW • WARM UP'}</span><span>{demoTyped.length}/{DEMO_SENTENCE.length}</span></div>
              <div className="studio-phrase" aria-hidden="true">
                {DEMO_SENTENCE.split('').map((ch, i) => (
                  <span key={i} className={'studio-char' + (i < demoTyped.length ? ' typed' : i === demoTyped.length ? (isDemoMistake ? ' current wrong' : ' current') : '')}>{ch === ' ' ? (i === demoTyped.length ? '␣' : '\u00A0') : ch}</span>
                ))}
              </div>
              <div className={'studio-hint' + (isDemoMistake ? ' wrong' : '')}>{demoTyped.length === DEMO_SENTENCE.length ? 'Great work! Press any key to try again.' : isDemoMistake ? 'Try the highlighted key again.' : focused ? 'Keep going. Follow the highlighted key.' : 'Click here and start typing.'}</div>
              <input ref={demoInputRef} type="text" value="" onChange={e=>{const key=e.target.value.slice(-1); if(key) applyDemoKey(key);}} onKeyDown={handleDemoKey} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} className="studio-input" aria-label="Interactive demo typing input" autoComplete="off" autoCapitalize="off" spellCheck={false}/>
            </div>
            <div className="studio-keyboard" aria-hidden="true">
              {rows.map((r,i)=><div className={'key-row row-'+i} key={i}>{r.split('').map(k=><span className={'studio-key'+(next?.toUpperCase()===k?' active':'')+(k==='F'||k==='J'?' home-key':'')} key={k}>{k}</span>)}</div>)}
              <div className="key-row key-space"><span className="studio-key function-key">⌘</span><span className={'studio-key space-key'+(next===' '?' active':'')}>SPACE</span><span className="studio-key function-key">↵</span></div>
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
      <footer className="home-footer"><Brand/><span>© {new Date().getFullYear()} Typing-iFa · Made by i-Fa Design</span><div><button onClick={onViewCurriculum}>Lessons</button><button onClick={onExploreGames}>Games</button><button onClick={onTakeSpeedTest}>Speed test</button></div></footer>
    </div>
  );
};
