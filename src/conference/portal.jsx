import React, { useMemo, useRef, useState } from 'react';
import { LuBadgeCheck, LuUtensils, LuCalendarDays, LuUser, LuCamera, LuImage, LuCheck, LuChevronRight, LuChevronLeft, LuCoffee, LuWine, LuGift, LuMic, LuUsers, LuPresentation, LuStar, LuMapPin, LuVideo, LuRefreshCw, LuLogOut, LuRotateCcw, LuShieldCheck } from 'react-icons/lu';
import { useConf, confActions } from './stores.js';
import { makeVouchers, DIETS } from './confdata.js';
import { QR, Barcode, prettyDate, longDate, fmtTime } from './util.jsx';
import { useTh, Band, headStyle, cardStyle, primaryBtn, ghostBtn, ThemedSheet, Avatar, processPhoto } from './shared.jsx';

// ---------------- photo capture ----------------
export function PhotoCapture({ existing, onSave, onSkip }) {
  const th = useTh();
  const cam = useRef(null), gal = useRef(null);
  const [img, setImg] = useState(null);
  const [err, setErr] = useState('');
  const pick = async (e) => {
    const f = e.target.files && e.target.files[0]; e.target.value = '';
    if (!f) return;
    if (!f.type.startsWith('image/')) { setErr('Please choose a photo.'); return; }
    try { setImg(await processPhoto(f)); setErr(''); } catch (x) { setErr('That photo could not be read. Please try again.'); }
  };
  const shown = img || existing;
  return (
    <div className="flex flex-col items-center px-6 pb-7 pt-10 text-center">
      <h2 className="text-[24px] leading-tight" style={headStyle(th)}>Smile! Take your delegate photo</h2>
      <p className="mt-2 max-w-[300px] text-[13.5px] leading-relaxed" style={{ color: th.muted }}>Face the camera in good light. This photo goes on your pass so the team can check you in.</p>
      <div className="relative mt-5 w-[176px] overflow-hidden" style={{ aspectRatio: '4 / 5', borderRadius: Math.min(th.radius, 22), border: `2px solid ${th.acc}`, background: 'rgba(0,0,0,.3)' }}>
        {shown ? <img src={shown} alt="Your delegate photo" className="h-full w-full object-cover" /> : (
          <div className="grid h-full w-full place-items-center">
            <svg viewBox="0 0 100 125" className="h-[80%] w-[80%]" fill="none" stroke={th.acc} strokeWidth="2.5" strokeDasharray="5 5" opacity=".75"><ellipse cx="50" cy="48" rx="26" ry="32" /><path d="M10 122c2-26 18-34 40-34s38 8 40 34" /></svg>
          </div>
        )}
      </div>
      <input ref={cam} type="file" accept="image/*" capture="user" onChange={pick} className="hidden" aria-label="Take a photo with your camera" id="conf-photo-camera" />
      <input ref={gal} type="file" accept="image/*" onChange={pick} className="hidden" aria-label="Choose a photo from your gallery" id="conf-photo-gallery" />
      {err && <p role="alert" className="mt-3 text-[13px] font-semibold text-red-300">{err}</p>}
      <div className="mt-6 flex w-full max-w-[320px] flex-col gap-2.5">
        {shown ? (
          <>
            <button onClick={() => onSave(shown)} className="flex items-center justify-center gap-2 py-3.5 text-[15px] font-extrabold transition active:scale-[.98]" style={primaryBtn(th)}><LuCheck className="h-5 w-5" />Use this photo</button>
            <button onClick={() => cam.current && cam.current.click()} className="flex items-center justify-center gap-2 py-3 text-[14px] font-bold" style={ghostBtn(th)}><LuCamera className="h-4 w-4" />{img ? 'Retake' : 'Take a new photo'}</button>
          </>
        ) : (
          <>
            <button onClick={() => cam.current && cam.current.click()} className="flex items-center justify-center gap-2 py-3.5 text-[15px] font-extrabold transition active:scale-[.98]" style={primaryBtn(th)}><LuCamera className="h-5 w-5" />Open camera</button>
            <button onClick={() => gal.current && gal.current.click()} className="flex items-center justify-center gap-2 py-3 text-[14px] font-bold" style={ghostBtn(th)}><LuImage className="h-4 w-4" />Choose from gallery</button>
          </>
        )}
        {onSkip && <button onClick={onSkip} className="py-2 text-[13px] font-semibold underline underline-offset-4" style={{ color: th.muted }}>Skip for now</button>}
      </div>
    </div>
  );
}

// ---------------- delegate pass ----------------
const STUB = 150;
const notch = (() => { const r = 13; const m = `radial-gradient(circle ${r}px at 0 calc(100% - ${STUB}px), #0000 97%, #000) left / 51% 100% no-repeat, radial-gradient(circle ${r}px at 100% calc(100% - ${STUB}px), #0000 97%, #000) right / 51% 100% no-repeat`; return { WebkitMask: m, mask: m }; })();

export function DelegatePass({ conf, rec, photo }) {
  const th = conf.theme;
  const code = `${conf.code}-${rec.did}`;
  const dates = conf.days.length > 1 ? `${prettyDate(conf.first)} – ${prettyDate(conf.last)}` : prettyDate(conf.first);
  const Info = ({ label, value, span }) => (
    <div className={'px-2.5 py-1.5 ' + (span ? 'col-span-2' : '')} style={cardStyle(th, { borderRadius: Math.min(th.radius, 10) })}>
      <div className="text-[9px] font-bold uppercase tracking-[.18em]" style={{ color: th.muted }}>{label}</div>
      <div className="mt-0.5 text-[12.5px] font-semibold leading-tight" style={{ fontFamily: th.body }}>{value}</div>
    </div>
  );
  return (
    <div className="mx-auto w-full max-w-[350px]" style={{ filter: 'drop-shadow(0 18px 26px rgba(0,0,0,.55))' }}>
      <div className="relative overflow-hidden" style={{ background: `linear-gradient(165deg, ${th.bg2}, ${th.bg})`, color: th.fg, borderRadius: th.radius + 8, border: `1px solid ${th.line}`, ...notch }}>
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full" style={{ background: `radial-gradient(${th.glow}66, transparent 65%)` }} />
        <Band colors={th.band} h={8} />
        <div className="relative p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[9.5px] font-bold uppercase tracking-[.2em]" style={{ color: th.acc2 }}>{conf.kicker}</div>
              {th.script
                ? <div className="mt-0.5 text-[34px] leading-none" style={{ fontFamily: th.script, color: th.acc }}>{conf.title}</div>
                : <div className="mt-1 text-[22px] leading-[1.05]" style={headStyle(th)}>{conf.title}</div>}
            </div>
            <span className="shrink-0 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest" style={{ background: th.acc, color: th.onAcc, borderRadius: Math.min(th.pill, 999) }}>{rec.tier || 'Delegate'}</span>
          </div>
          <div className="mt-4 flex gap-3">
            <div className="h-[140px] w-[112px] shrink-0 overflow-hidden" style={{ borderRadius: Math.min(th.radius, 16), border: `2px solid ${th.acc}`, background: 'rgba(0,0,0,.3)' }}>
              {photo ? <img src={photo} alt={`Photo of ${rec.name}`} className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center px-2 text-center text-[11px] font-semibold" style={{ color: th.muted }}><span><LuCamera className="mx-auto mb-1 h-5 w-5" />Photo needed</span></div>}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[9px] font-bold uppercase tracking-[.2em]" style={{ color: th.muted }}>Delegate</div>
              <div className="mt-0.5 break-words text-[20px] leading-[1.1]" style={headStyle(th)}>{rec.name}</div>
              <div className="mt-1.5 text-[12.5px] font-semibold" style={{ color: th.fg }}>{rec.org || '—'}</div>
              <div className="text-[12px]" style={{ color: th.muted }}>{rec.role || 'Delegate'}</div>
              <div className="mt-2 inline-flex items-center gap-1 text-[10.5px] font-bold" style={{ color: th.acc }}><LuShieldCheck className="h-3.5 w-3.5" />Registered</div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            <Info label={conf.days.length > 1 ? 'Dates' : 'Date'} value={dates} />
            <Info label="Format" value={conf.format === 'virtual' ? 'Virtual' : 'In person'} />
            <Info label={conf.format === 'virtual' ? 'Join via' : 'Venue'} value={conf.format === 'virtual' ? conf.venue : `${conf.venue}, ${conf.city}`} span />
          </div>
        </div>
        <div className="relative px-3"><div className="border-t-2 border-dashed" style={{ borderColor: th.acc, opacity: 0.7 }} /></div>
        <div className="relative flex items-center gap-3 px-4" style={{ height: STUB - 2, background: 'rgba(0,0,0,.3)' }}>
          <div className="shrink-0 overflow-hidden p-1.5" style={{ background: '#fff', borderRadius: Math.min(th.radius, 12) }}><QR value={code} size={96} fg="#0a0a0a" bg="#fff" /></div>
          <div className="min-w-0 flex-1">
            <div className="text-[9px] font-bold uppercase tracking-[.2em]" style={{ color: th.muted }}>Delegate ID</div>
            <div className="mt-0.5 break-all text-[15px] font-bold tracking-wider" style={{ fontFamily: "'Space Grotesk', monospace" }}>{rec.did}</div>
            <div className="mt-2 p-1" style={{ background: '#fff', borderRadius: 3 }}><Barcode value={code} fg="#0a0a0a" /></div>
            <div className="mt-1.5 text-[9.5px] leading-snug" style={{ color: th.muted }}>{conf.format === 'virtual' ? 'Perks and sessions unlock with this pass' : 'Scan at the door · meals and drinks included'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- vouchers ----------------
const voucherIcon = (v) => (v.kind === 'perk' ? LuGift : v.kind === 'meal' ? LuUtensils : /tea/i.test(v.title) ? LuCoffee : LuWine);

function VoucherSheet({ conf, rec, v, onClose }) {
  const th = conf.theme;
  const [just, setJust] = useState(false);
  if (!v) return null;
  const ts = rec.redeemed && rec.redeemed[v.id];
  const Ic = voucherIcon(v);
  const perk = v.kind === 'perk';
  return (
    <ThemedSheet open onClose={onClose} label={v.title}>
      <div className="flex flex-col items-center px-6 pb-8 pt-9 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full" style={{ background: v.kind === 'meal' ? th.acc : th.acc2, color: th.onAcc }}><Ic className="h-7 w-7" /></span>
        <div className="mt-3 text-[11px] font-bold uppercase tracking-[.2em]" style={{ color: th.muted }}>{perk ? 'Delegate perk' : v.kind === 'meal' ? 'Meal voucher' : 'Drink voucher'}</div>
        <h2 className="mt-1 text-[26px] leading-tight" style={headStyle(th)}>{v.title}</h2>
        <p className="mt-1 text-[13.5px]" style={{ color: th.muted }}>{v.sub}</p>
        <div className="mt-5 p-3" style={{ background: '#fff', borderRadius: Math.min(th.radius, 18), opacity: ts ? 0.35 : 1 }}><QR value={`${conf.code}-${rec.did}-${v.id}`} size={170} fg="#0a0a0a" bg="#fff" /></div>
        <div className="mt-2 text-[12px] font-bold tracking-widest" style={{ fontFamily: "'Space Grotesk', monospace", color: th.muted }}>{`${rec.did}-${v.id.toUpperCase()}`}</div>
        {ts ? (
          <div className="mt-5 flex items-center gap-2 px-5 py-3 text-[14px] font-bold" role="status" style={{ background: 'rgba(34,197,94,.18)', color: '#86efac', borderRadius: th.pill }}><LuCheck className="h-5 w-5" />{just ? 'Redeemed' : 'Used'} at {fmtTime(ts)}</div>
        ) : (
          <>
            <p className="mt-4 max-w-[280px] text-[13px] leading-relaxed" style={{ color: th.muted }}>{perk ? 'Tap to claim this perk.' : 'Show this code to the vendor. They scan it and your voucher is used.'}</p>
            <button onClick={() => { confActions.redeem(conf.id, rec.u, v.id); setJust(true); }} className="mt-4 flex w-full max-w-[300px] items-center justify-center gap-2 py-3.5 text-[15px] font-extrabold transition active:scale-[.98]" style={primaryBtn(th)}>{perk ? 'Claim perk' : 'Simulate vendor scan'}</button>
            {!perk && <p className="mt-2 text-[11px]" style={{ color: th.muted }}>Demo only: on the day the vendor scans your code.</p>}
          </>
        )}
      </div>
    </ThemedSheet>
  );
}

function VouchersTab({ conf, rec }) {
  const th = conf.theme; const [open, setOpen] = useState(null);
  const list = useMemo(() => makeVouchers(conf, rec.tier, rec.diet), [conf, rec.tier, rec.diet]);
  const used = list.filter((v) => rec.redeemed && rec.redeemed[v.id]).length;
  const perk = conf.format === 'virtual';
  const groups = conf.days.map((d, i) => ({ d, items: list.filter((v) => v.day === i) })).filter((g) => g.items.length);
  const cur = list.find((v) => v.id === open);
  return (
    <div className="px-5 pb-6 pt-4">
      <h2 className="text-[24px]" style={headStyle(th)}>{perk ? 'Your perks' : 'Meals & drinks'}</h2>
      <div className="mt-3 p-3.5" style={cardStyle(th)}>
        <div className="flex items-center justify-between text-[13px] font-semibold"><span>{list.length - used} of {list.length} {perk ? 'perks' : 'vouchers'} left</span>{!perk && <span style={{ color: th.muted }}>{rec.diet || 'Standard'} meals</span>}</div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,.15)' }}><div className="h-full rounded-full transition-all" style={{ width: `${(used / Math.max(1, list.length)) * 100}%`, background: th.acc }} /></div>
      </div>
      {groups.map(({ d, items }) => (
        <div key={d.label} className="mt-5">
          {conf.days.length > 1 && <div className="mb-2 flex items-baseline gap-2"><span className="text-[13px] font-extrabold uppercase tracking-widest" style={{ color: th.acc }}>{d.label}</span><span className="text-[12px]" style={{ color: th.muted }}>{prettyDate(d.date)}</span></div>}
          <div className="space-y-2.5">
            {items.map((v) => {
              const ts = rec.redeemed && rec.redeemed[v.id]; const Ic = voucherIcon(v);
              return (
                <button key={v.id} onClick={() => setOpen(v.id)} className="flex w-full items-center gap-3 p-3 text-left transition active:scale-[.985]" style={cardStyle(th, { opacity: ts ? 0.6 : 1, borderLeft: `4px solid ${v.kind === 'meal' ? th.acc : th.acc2}` })}>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full" style={{ background: v.kind === 'meal' ? th.acc : th.acc2, color: th.onAcc }}><Ic className="h-5 w-5" /></span>
                  <span className="min-w-0 flex-1"><span className="block truncate text-[15px] font-bold">{v.title}</span><span className="block truncate text-[12px]" style={{ color: th.muted }}>{v.sub}</span></span>
                  {ts ? <span className="flex items-center gap-1 text-[11.5px] font-bold" style={{ color: '#86efac' }}><LuCheck className="h-4 w-4" />{fmtTime(ts)}</span> : <span className="flex items-center gap-0.5 text-[12px] font-bold" style={{ color: th.acc }}>{perk ? 'Claim' : 'Redeem'}<LuChevronRight className="h-4 w-4" /></span>}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {open && cur && <VoucherSheet conf={conf} rec={rec} v={cur} onClose={() => setOpen(null)} />}
    </div>
  );
}

// ---------------- itinerary ----------------
const TYPE = { reg: [LuBadgeCheck, 'Check-in'], talk: [LuMic, 'Session'], keynote: [LuMic, 'Keynote'], panel: [LuUsers, 'Panel'], break: [LuCoffee, 'Break'], meal: [LuUtensils, 'Meal'], workshop: [LuPresentation, 'Workshop'], social: [LuWine, 'Social'] };

function ItineraryTab({ conf, rec, goVouchers }) {
  const th = conf.theme; const [di, setDi] = useState(0); const [mine, setMine] = useState(false);
  const day = conf.days[di]; const agenda = rec.agenda || [];
  const rows = day.sessions.filter((s) => !mine || agenda.includes(s.id));
  const virtual = conf.format === 'virtual';
  return (
    <div className="px-5 pb-6 pt-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[24px]" style={headStyle(th)}>Itinerary</h2>
        <button onClick={() => setMine(!mine)} aria-pressed={mine} className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-bold" style={mine ? primaryBtn(th) : ghostBtn(th)}><LuStar className="h-3.5 w-3.5" />My agenda{agenda.length ? ` (${agenda.length})` : ''}</button>
      </div>
      {conf.days.length > 1 && (
        <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5">
          {conf.days.map((d, i) => (
            <button key={d.label} onClick={() => setDi(i)} aria-pressed={di === i} className="shrink-0 px-4 py-2 text-left text-[12px] font-bold" style={di === i ? primaryBtn(th, { borderRadius: Math.min(th.pill, 16) }) : ghostBtn(th, { borderRadius: Math.min(th.pill, 16) })}>
              <span className="block text-[13px] font-extrabold">{d.label}</span><span className="block opacity-80">{prettyDate(d.date)}</span>
            </button>
          ))}
        </div>
      )}
      <div className="mt-3 flex items-center gap-2 text-[12.5px]" style={{ color: th.muted }}>
        {virtual ? <LuVideo className="h-4 w-4" /> : <LuMapPin className="h-4 w-4" />}<span>{longDate(day.date)} · {virtual ? conf.venue : `${conf.venue}, ${conf.city}`}</span>
      </div>
      {virtual && <div className="mt-3 flex items-center justify-between gap-3 p-3 text-[12.5px]" style={cardStyle(th)}><span>The join link appears here 15 minutes before the first session.</span><span className="shrink-0 px-3 py-1.5 text-[11px] font-bold opacity-60" style={ghostBtn(th)}>Join</span></div>}
      <ol className="mt-4 space-y-2.5">
        {rows.map((s) => {
          const [Ic, label] = TYPE[s.type] || TYPE.talk; const on = agenda.includes(s.id);
          const feat = s.type === 'keynote' || s.type === 'panel' || s.type === 'workshop';
          const vch = !virtual && (s.type === 'meal' || s.type === 'break' || s.type === 'social');
          return (
            <li key={s.id} className="flex gap-3">
              <div className="w-[46px] shrink-0 pt-3 text-right"><div className="text-[13px] font-extrabold tabular-nums">{s.time}</div><div className="text-[10.5px] tabular-nums" style={{ color: th.muted }}>{s.end}</div></div>
              <div className="min-w-0 flex-1 p-3" style={cardStyle(th, { borderLeft: `4px solid ${feat ? th.acc : th.line}`, background: on ? `${th.acc}22` : th.card })}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="mb-0.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest" style={{ color: feat ? th.acc : th.muted }}><Ic className="h-3.5 w-3.5" />{label}</div>
                    <div className="text-[14.5px] font-bold leading-snug">{s.title}</div>
                    {s.who && <div className="mt-0.5 text-[12.5px]" style={{ color: th.muted }}>{s.who}</div>}
                    <div className="mt-1 flex items-center gap-1 text-[11.5px]" style={{ color: th.muted }}><LuMapPin className="h-3 w-3" />{s.room}</div>
                  </div>
                  <button onClick={() => confActions.toggleAgenda(conf.id, rec.u, s.id)} aria-pressed={on} aria-label={on ? 'Remove from my agenda' : 'Add to my agenda'} className="grid h-8 w-8 shrink-0 place-items-center rounded-full transition active:scale-90" style={on ? { background: th.acc, color: th.onAcc } : { border: `1px solid ${th.line}` }}><LuStar className={'h-4 w-4 ' + (on ? 'fill-current' : '')} /></button>
                </div>
                {vch && <button onClick={goVouchers} className="mt-2 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold" style={ghostBtn(th)}>{s.type === 'meal' ? <LuUtensils className="h-3 w-3" /> : <LuWine className="h-3 w-3" />}Use your voucher</button>}
              </div>
            </li>
          );
        })}
      </ol>
      {rows.length === 0 && <p className="mt-8 text-center text-[13.5px]" style={{ color: th.muted }}>Star sessions to build your own agenda.</p>}
    </div>
  );
}

// ---------------- profile ----------------
function ProfileTab({ conf, rec, photo, onRetake, onSignOut }) {
  const th = conf.theme;
  return (
    <div className="px-5 pb-6 pt-4">
      <h2 className="text-[24px]" style={headStyle(th)}>My profile</h2>
      <div className="mt-3 flex items-center gap-3 p-3.5" style={cardStyle(th)}>
        <Avatar photo={photo} name={rec.name} size={64} rounded={Math.min(th.radius, 14)} />
        <div className="min-w-0"><div className="truncate text-[17px] font-bold">{rec.name}</div><div className="truncate text-[13px]" style={{ color: th.muted }}>{rec.role} · {rec.org}</div><div className="text-[12px] font-bold" style={{ color: th.acc }}>{rec.tier} · {rec.did}</div></div>
      </div>
      <button onClick={onRetake} className="mt-3 flex w-full items-center justify-center gap-2 py-3 text-[14px] font-bold" style={ghostBtn(th)}><LuRefreshCw className="h-4 w-4" />{photo ? 'Retake delegate photo' : 'Add delegate photo'}</button>
      {conf.format !== 'virtual' && (
        <div className="mt-5">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-widest" style={{ color: th.muted }}>Meal preference</div>
          <div className="flex flex-wrap gap-2">
            {DIETS.map((d) => <button key={d} onClick={() => confActions.update(conf.id, rec.u, { diet: d })} aria-pressed={(rec.diet || 'Standard') === d} className="px-3.5 py-2 text-[12.5px] font-bold" style={(rec.diet || 'Standard') === d ? primaryBtn(th) : ghostBtn(th)}>{d}</button>)}
          </div>
        </div>
      )}
      <div className="mt-5 space-y-2 p-3.5 text-[13px]" style={cardStyle(th)}>
        <div className="flex justify-between"><span style={{ color: th.muted }}>Email</span><span>{rec.email || '—'}</span></div>
        <div className="flex justify-between"><span style={{ color: th.muted }}>Conference</span><span className="text-right">{conf.title}</span></div>
        <div className="flex justify-between"><span style={{ color: th.muted }}>Code</span><span style={{ fontFamily: "'Space Grotesk', monospace" }}>{conf.code}</span></div>
      </div>
      <div className="mt-5 flex gap-2.5">
        <button onClick={() => confActions.resetVouchers(conf.id, rec.u)} className="flex flex-1 items-center justify-center gap-1.5 py-3 text-[12.5px] font-bold" style={ghostBtn(th)}><LuRotateCcw className="h-4 w-4" />Reset demo vouchers</button>
        <button onClick={onSignOut} className="flex flex-1 items-center justify-center gap-1.5 py-3 text-[12.5px] font-bold" style={ghostBtn(th)}><LuLogOut className="h-4 w-4" />Sign out</button>
      </div>
    </div>
  );
}

// ---------------- portal ----------------
export function Portal({ conf, rec, onBack }) {
  const th = conf.theme; const st = useConf();
  const photo = st.photos[rec.u];
  const [tab, setTab] = useState('pass');
  const [retake, setRetake] = useState(false);
  const perk = conf.format === 'virtual';
  const tabs = [['pass', 'Pass', LuBadgeCheck], ['vouchers', perk ? 'Perks' : 'Vouchers', perk ? LuGift : LuUtensils], ['itinerary', 'Itinerary', LuCalendarDays], ['profile', 'Profile', LuUser]];
  return (
    <div className="flex h-full flex-col">
      <header className="relative z-10 shrink-0" style={{ background: th.bg }}>
        <Band colors={th.band} h={5} />
        <div className="flex items-center gap-3 px-4 py-3">
          <button onClick={onBack} aria-label="Back to conference page" className="grid h-9 w-9 shrink-0 place-items-center rounded-full" style={{ border: `1px solid ${th.line}` }}><LuChevronLeft className="h-5 w-5" /></button>
          <div className="min-w-0 flex-1"><div className="truncate text-[10px] font-bold uppercase tracking-[.18em]" style={{ color: th.acc2 }}>Delegate portal</div><div className="truncate text-[17px] leading-tight" style={th.script ? { fontFamily: th.script, fontSize: 22, color: th.acc } : headStyle(th)}>{conf.title}</div></div>
          <Avatar photo={photo} name={rec.name} size={38} rounded={999} />
        </div>
      </header>
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto pb-24">
        {tab === 'pass' && (
          <div className="px-4 pb-4 pt-5">
            {!photo && (
              <button onClick={() => setRetake(true)} className="mb-4 flex w-full items-center gap-3 p-3 text-left" style={cardStyle(th, { borderColor: th.acc })}>
                <span className="grid h-10 w-10 place-items-center rounded-full" style={{ background: th.acc, color: th.onAcc }}><LuCamera className="h-5 w-5" /></span>
                <span className="flex-1 text-[13px]"><b className="block text-[14px]">Add your photo</b>Your pass needs a photo for check-in.</span><LuChevronRight className="h-5 w-5" />
              </button>
            )}
            <DelegatePass conf={conf} rec={rec} photo={photo} />
            <p className="mx-auto mt-4 max-w-[300px] text-center text-[12.5px] leading-relaxed" style={{ color: th.muted }}>Show this pass at registration. Keep your brightness up so the code scans.</p>
          </div>
        )}
        {tab === 'vouchers' && <VouchersTab conf={conf} rec={rec} />}
        {tab === 'itinerary' && <ItineraryTab conf={conf} rec={rec} goVouchers={() => setTab('vouchers')} />}
        {tab === 'profile' && <ProfileTab conf={conf} rec={rec} photo={photo} onRetake={() => setRetake(true)} onSignOut={() => { confActions.signOut(conf.id); onBack(); }} />}
      </div>
      <nav aria-label="Delegate portal" className="absolute inset-x-0 bottom-0 z-20 px-4 pb-4 pt-2">
        <div className="grid grid-cols-4 p-1.5 backdrop-blur-xl" style={{ background: `${th.bg}ee`, border: `1px solid ${th.line}`, borderRadius: Math.min(th.pill, 28) }}>
          {tabs.map(([id, label, I]) => (
            <button key={id} onClick={() => setTab(id)} aria-current={tab === id ? 'page' : undefined} className="flex flex-col items-center gap-0.5 py-2 text-[11px] font-bold transition" style={tab === id ? { background: th.acc, color: th.onAcc, borderRadius: Math.min(th.pill, 22) } : { color: th.muted }}><I className="h-5 w-5" />{label}</button>
          ))}
        </div>
      </nav>
      <ThemedSheet open={retake} onClose={() => setRetake(false)} label="Delegate photo">
        <PhotoCapture existing={null} onSave={(p) => { confActions.setPhoto(rec.u, p); setRetake(false); }} />
      </ThemedSheet>
    </div>
  );
}
