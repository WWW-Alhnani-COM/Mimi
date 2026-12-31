import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Lenis from 'lenis';
import { ArrowDown, Flower2, Heart, HeartHandshake, MoonStar, ShieldCheck, Sparkles, Sun, Mail, Stars } from 'lucide-react';
import AudioDock from './components/AudioDock';
import PetalField from './components/PetalField';

const letterLines = [
  'ميمي حبيبتي،',
  'مع بداية سنة جديدة، أردت أن أترك لكِ شيئاً يبقى معكِ، تقرئينه كلما احتجتِ أن تعرفي مكانكِ في قلبي.',
  'وجودكِ في حياتي جعل للأيام معنى أجمل، وللتفاصيل الصغيرة طعماً مختلفاً. صرتُ أرى الغد بصورة أهدأ، لأنني أتمنى أن تكوني جزءاً من كل ما هو قادم.',
  'أحب فيكِ قربكِ، وأمتن لكل لحظة جمعتني بكِ، ولكل حديث وضحكة ودعوة جعلتنا أقرب.',
  'لا أعدكِ أن تكون الحياة بلا تعب، لكنني أعدكِ أن أكون بجانبكِ، أسمعكِ، وأحترم قلبكِ، وأختارنا في الأيام السهلة والصعبة.',
  'كل عام وأنتِ حبيبتي، ورفيقة أيامي، وأجمل أمنياتي. أسأل الله أن يكتب لنا من القادم أجمله.',
  'من ميم، بكل الحب.'
];

const wishes = [
  { icon: Sun, title: 'صحتكِ أولاً', text: 'أتمنى أن يمنحكِ الله عافية لا تغيب، وقوة وراحة في كل يوم.' },
  { icon: MoonStar, title: 'قلب مطمئن', text: 'أتمنى أن تنامي هادئة البال، وأن لا يثقل قلبكِ همّ طويل.' },
  { icon: ShieldCheck, title: 'في حفظ الله', text: 'أسأل الله أن يحفظكِ من كل شر، ويحيطكِ بلطفه أينما كنتِ.' },
  { icon: Flower2, title: 'فرح يتجدد', text: 'أتمنى أن تجدين في أيامكِ أسباباً كثيرة للابتسام وتحقيق ما تحبين.' }
];

const moments = [
  'إذا اشتقتِ لي، تذكري أن قلبي يختاركِ في كل مرة.',
  'أنتِ دعوة جميلة أرجو أن تبقى في حياتي.',
  'مهما ازدحمت الأيام، لكِ في قلبي مكان لا يزاحمه أحد.',
  'سأظل أتعلم كيف أحبكِ بالطريقة التي تليق بقلبكِ.',
  'يا ميمي، أتمنى أن يكون عامنا الجديد بداية لأيام نعيشها معاً.'
];

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduce ? 0 : 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [entered, setEntered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.62);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [petalBurst, setPetalBurst] = useState(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, reduce ? 0 : 115]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0.3]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.85 });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    if (!reduce) frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [reduce]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0;
    audio.muted = false;
    const attempt = audio.play();
    if (attempt) {
      attempt.then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, []);

  const startExperience = async () => {
    setEntered(true);
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = false;
    audio.volume = 0;
    try {
      await audio.play();
      setPlaying(true);
      let step = 0;
      const fade = window.setInterval(() => {
        step += 1;
        if (!audioRef.current) {
          window.clearInterval(fade);
          return;
        }
        audioRef.current.volume = Math.min(volume, (volume * step) / 18);
        if (step >= 18) window.clearInterval(fade);
      }, 45);
    } catch {
      setAudioUnavailable(true);
      setPlaying(false);
    }
  };

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      audio.volume = muted ? 0 : volume;
      setPlaying(true);
      setAudioUnavailable(false);
    } catch {
      setAudioUnavailable(true);
    }
  };

  const updateVolume = (next: number) => {
    setVolume(next);
    if (audioRef.current) audioRef.current.volume = muted ? 0 : next;
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (audioRef.current) {\n      audioRef.current.muted = next;\n      audioRef.current.volume = next ? 0 : volume;\n    }
  };

  const shareMessage = async () => {
    const text = 'إلى ميمي، مع بداية عام جديد؛ كل عام وأنتِ أقرب أمنياتي.';
    if (navigator.share) {
      try { await navigator.share({ title: 'إلى ميمي', text, url: window.location.href }); } catch { /* dismissed by visitor */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    }
  };

  const showMoment = () => {
    setMessageIndex((current) => (current + 1) % moments.length);
    setPetalBurst((current) => current + 1);
  };

  return (
    <main>
      <audio ref={audioRef} src={`${import.meta.env.BASE_URL}audio/mimi-song.mp3`} preload="auto" loop onError={() => setAudioUnavailable(true)} />
      <PetalField burst={petalBurst} />
      <div className="ambient-glow" aria-hidden="true" />

      <AnimatePresence>
        {!entered && (
          <motion.div className="entry-gate" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.025 }} transition={{ duration: 0.85 }}>
            <div className="entry-grain" />
            <div className="entry-content">
              <span className="eyebrow"><Stars size={14} /> رسالة صغيرة لقلب كبير</span>
              <div className="envelope-wrap" aria-hidden="true">
                <div className="envelope"><div className="envelope-flap" /><div className="wax-seal"><Heart size={25} fill="currentColor" /></div></div>
              </div>
              <p className="entry-kicker">إلى ميمي وحدها</p>
              <h1>هناك كلامٌ<br /><em>لا يليق به إلا قلبكِ</em></h1>
              <p className="entry-copy">رسالة من ميم، مع أول أيام عام جديد.</p>
              <button className="primary-button entry-button" onClick={startExperience}>
                <Mail size={17} /> اضغطي لفتح رسالتي لكِ يا ميمي
              </button>
              <span className="entry-footnote">خذي نفساً هادئاً… هذه الكلمات لكِ.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="hero" id="top">
        <motion.div className="hero-content" style={{ y: heroY, opacity: heroOpacity }}>
          <span className="eyebrow"><span className="eyebrow-line" /> عامٌ جديد، وحبّي لكِ يتجدد</span>
          <p className="hero-overline">إلى حبيبتي</p>
          <h1>ميمي<span className="hero-period">.</span></h1>
          <p className="hero-subtitle">في كل بداية، أمنيتي الأولى أن تكوني بخير… وأن نبقى معاً.</p>
          <div className="hero-rule"><span /><Heart size={15} fill="currentColor" /><span /></div>
          <p className="hero-date">٣١ ديسمبر ٢٠٢٦ <b>·</b> أهلاً بعام ٢٠٢٧</p>
          <a className="scroll-cue" href="#letter" aria-label="انتقلي إلى رسالة الحب"><span>اقرئي رسالتي</span><ArrowDown size={16} /></a>
        </motion.div>
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-side-note" aria-hidden="true">MIMI · ALWAYS</div>
      </header>

      <section className="section letter-section" id="letter">
        <Reveal className="section-heading">
          <span className="section-index">01 / رسالة من القلب</span>
          <h2>رسالة اعتراف <em>وحب</em></h2>
          <p>بعض المشاعر لا تختصرها الكلمات، لكنها تستحق أن تُكتب.</p>
        </Reveal>
        <Reveal className="letter-shell">
          <div className="letter-topline"><span>إلى ميمي</span><span>بكل ما في القلب</span></div>
          <div className="letter-card">
            <div className="letter-watermark" aria-hidden="true">م</div>
            <div className="letter-lines">
              {letterLines.map((line, index) => (
                <motion.p key={line} initial={reduce ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.45 }} transition={{ duration: reduce ? 0 : 0.65, delay: index * 0.11 }}>
                  {line}
                </motion.p>
              ))}
            </div>
            <div className="letter-signature"><span>أحبكِ</span><Heart size={18} fill="currentColor" /></div>
          </div>
          <div className="letter-bottomline"><span>كتبتُها لكِ، لتبقى.</span><span>♥</span></div>
        </Reveal>
      </section>

      <section className="prayer-section">
        <Reveal className="prayer-card">
          <div className="prayer-ornament"><MoonStar size={22} /></div>
          <span className="section-index gold-index">02 / دعاء وأمنية</span>
          <h2>دعاء أن <em>ندوم لبعض</em></h2>
          <p className="prayer-text">اللهم احفظ ميمي بعينك التي لا تنام، وبارك لنا في خطوبتنا، واجعل ما بيننا مودةً ورحمةً وصدقاً. اللهم ألّف بين قلوبنا على الخير، ويسّر لنا طريقاً يجمعنا بالحلال، وبارك لنا في أيامنا القادمة. ارزقنا بيتاً عامراً بالسكينة والرضا والضحكات، واجعل كل واحدٍ منا عوناً للآخر، واحفظ حبّنا من كل ما يؤذيه، واكتب لنا دوام القرب وجمال العِشرة.</p>
          <div className="prayer-ending"><span /> آمين يا رب العالمين <span /></div>
        </Reveal>
      </section>

      <section className="section wishes-section">
        <Reveal className="section-heading">
          <span className="section-index">03 / أمنيات لكِ</span>
          <h2>أمنياتي أن تبقي <em>بخير دائماً</em></h2>
          <p>أمنيات بسيطة، لكنها من أصدق ما أتمناه لكِ.</p>
        </Reveal>
        <div className="wishes-grid">
          {wishes.map((wish, index) => {
            const Icon = wish.icon;
            return (
              <Reveal key={wish.title} delay={index * 0.08}>
                <article className="wish-card">
                  <div className="wish-icon"><Icon size={22} strokeWidth={1.5} /></div>
                  <span className="wish-number">0{index + 1}</span>
                  <h3>{wish.title}</h3>
                  <p>{wish.text}</p>
                  <div className="wish-bottom"><span>من قلبي لكِ</span><Heart size={14} /></div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="moments-section">
        <Reveal className="moments-inner">
          <span className="section-index">04 / لحظة بيننا</span>
          <div className="moment-flower"><Flower2 size={28} strokeWidth={1.2} /></div>
          <h2>كلما اشتقتِ <em>لي…</em></h2>
          <p className="moments-intro">هذه المساحة لكِ، افتحيها كلما أردتِ أن تصلكِ كلمة مني.</p>
          <div className="moment-message" aria-live="polite" key={messageIndex}>
            <span>“</span>
            <p>{moments[messageIndex]}</p>
            <span>”</span>
          </div>
          <button className="primary-button moment-button" onClick={showMoment}><Heart size={17} /> اضغطي هنا كلما اشتقتي لي</button>
          <p className="moment-count">رسالة {messageIndex + 1} من {moments.length}</p>
        </Reveal>
      </section>

      <footer className="footer">
        <div className="footer-mark"><HeartHandshake size={24} strokeWidth={1.4} /></div>
        <p>إلى الأبد، مع حبي لكِ يا ميمي</p>
        <div className="footer-heart"><Heart size={13} fill="currentColor" /></div>
        <span className="footer-year">ميم × ميمي · ٢٠٢٧</span>
        <button className="share-button" onClick={shareMessage} aria-label="مشاركة الرسالة">مشاركة هذه الرسالة <Sparkles size={14} /></button>
      </footer>

      <AudioDock playing={playing} muted={muted} volume={volume} unavailable={audioUnavailable} onToggle={togglePlayback} onMute={toggleMute} onVolume={updateVolume} />
    </main>
  );
}