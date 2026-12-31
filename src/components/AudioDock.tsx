import { useState, type RefObject } from 'react';
import { motion } from 'framer-motion';
import { Music2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';

type Props = {
  youtubeRef: RefObject<HTMLIFrameElement | null>;
  playing: boolean;
  enabled: boolean;
  muted: boolean;
  volume: number;
  onToggle: () => void;
  onMute: () => void;
  onVolume: (value: number) => void;
};

export default function AudioDock({ youtubeRef, playing, enabled, muted, volume, onToggle, onMute, onVolume }: Props) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside className={`audio-dock ${collapsed ? 'is-collapsed' : ''}`} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.6 }} aria-label="مشغل أغنية ميمي">
      <div className="youtube-player-frame">
        <iframe
          ref={youtubeRef}
          title="الأغنية التي اخترتها لميمي"
          src={`https://www.youtube.com/embed/MFHs9CoEmuk?autoplay=${enabled ? 1 : 0}&controls=1&enablejsapi=1&playsinline=1&loop=1&playlist=MFHs9CoEmuk&rel=0`}
          width="144"
          height="81"
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      {!collapsed && (
        <>
          <button className="audio-collapse-action" onClick={() => setCollapsed(true)} aria-label="إخفاء نافذة الأغنية" title="إخفاء نافذة الأغنية">
            <X size={15} />
          </button>
          <div className="audio-controls">
            <div className={'vinyl ' + (playing ? 'is-playing' : '')} aria-hidden="true"><div className="vinyl-groove"><div className="vinyl-label"><Music2 size={15} /></div></div></div>
            <button className="audio-action main-audio-action" onClick={onToggle} aria-label={playing ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'} title={playing ? 'إيقاف' : 'تشغيل'}>
              {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
            </button>
            <button className="audio-action" onClick={onMute} aria-label={muted ? 'إلغاء كتم الصوت' : 'كتم الصوت'} title={muted ? 'إلغاء الكتم' : 'كتم الصوت'}>
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <label className="volume-control">
              <span className="sr-only">مستوى الصوت</span>
              <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => onVolume(Number(event.target.value))} />
            </label>
          </div>
        </>
      )}
      {collapsed && (
        <button className="audio-restore-action" onClick={() => setCollapsed(false)} aria-label="إظهار مشغل الموسيقى" title="إظهار مشغل الموسيقى">
          <Music2 size={21} />
        </button>
      )}
    </motion.aside>
  );
}
