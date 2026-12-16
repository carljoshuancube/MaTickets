import React, { useEffect, useState } from 'react';
import { LuChevronLeft, LuKeyRound, LuArrowRight, LuCheck, LuLock, LuMapPin, LuCalendarDays, LuVideo, LuUsers, LuBadgeCheck, LuUtensils, LuGift, LuWine, LuMic, LuPresentation, LuSparkles, LuLoader, LuSearch, LuUser, LuHourglass } from 'react-icons/lu';
import { useConf, confActions, useNav, navActions } from './stores.js';
import { CONFS, DELEGATES, DIETS, delegateId } from './confdata.js';
import { prettyDate, daysUntil } from './util.jsx';
import { ThemeCtx, useTh, Band, headStyle, cardStyle, primaryBtn, ghostBtn, ThemedSheet, Field, inputStyle, inputCls, Avatar } from './shared.jsx';
import { Portal, PhotoCapture, DelegatePass } from './portal.jsx';

const dateLine = (c) => (c.days.length > 1 ? `${prettyDate(c.first)} – ${prettyDate(c.last)}` : prettyDate(c.first));
const where = (c) => (c.format === 'virtual' ? c.venue : `${c.venue}, ${c.city}`);
const norm = (s) => s.toUpperCase().replace(/[^A-Z0-9]/g, '');

export function ConfApp() {
  const nav = useNav();
  const conf = CONFS.find((c) => c.id === nav.conf);
  return (
    <>
      {nav.open && <ConferencesScreen />}
      {conf && <ConferencePage key={conf.id} conf={conf} onClose={() => navActions.closeConf()} />}
    </>
  );
}

// ---------------- list of conferences ----------------
function ConferencesScreen() {
  const st = useConf();
  const [f, setF] = useState('All');
  const [code, setCode] = useState('');
  const [err, setErr] = useState('');
  const regd = (c) => { const u = st.sessions[c.id]; return !!(u && st.delegates[c.id] && st.delegates[c.id][u] && st.delegates[c.id][u].registered); };
  const list = CONFS.filter((c) => f === 'All' || (f === 'In person' && c.format === 'in-person') || (f === 'Virtual' && c.format === 'virtual') || (f === 'Registered' && regd(c))).sort((a, b) => a.first.localeCompare(b.first));
  const tryCode = (e) => {
    e.preventDefault();
    const c = CONFS.find((x) => norm(x.code) === norm(code));
    if (!c) { setErr('That code did not match a conference. Check it and try again.'); return; }
    confActions.unlock(c.id); setCode(''); setErr(''); navActions.openConf(c.id);
  };
  return (
    <div className="fixed inset-y-0 left-1/2 z-[35] w-full max-w-[430px] -translate-x-1/2 overflow-y-auto bg-black px-5 pb-36 pt-5 text-white" style={{ overscrollBehavior: 'contain' }}>
      <header className="flex items-center gap-2.5">
        <img src="assets/logo-icon.png" alt="" className="h-8 w-8 object-contain" />
        <h1 className="text-[17px] font-semibold tracking-tight">Conferences <span className="font-light text-white/40">|</span> <span className="text-white/60">Delegate portals</span></h1>
      </header>

      <form onSubmit={tryCode} className="mt-4 rounded-3xl border border-white/12 bg-white/[.05] p-3.5">
        <label htmlFor="conf-code" className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-white/60"><LuKeyRound className="h-4 w-4" />Have a delegate code?</label>
        <div className="mt-2 flex gap-2">
          <input id="conf-code" value={code} onChange={(e) => { setCode(e.target.value); setErr(''); }} placeholder="e.g. SMFEST26" autoCapitalize="characters" autoComplete="off" className="min-w-0 flex-1 rounded-full border border-white/15 bg-black/40 px-4 py-3 text-[14px] font-semibold uppercase tracking-wider outline-none placeholder:normal-case placeholder:tracking-normal placeholder:text-white/30 focus:border-[#ffd21f]/70" />
          <button type="submit" aria-label="Go" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#ffd21f] text-black transition active:scale-90"><LuArrowRight className="h-5 w-5" /></button>
        </div>
        {err && <p role="alert" className="mt-2 px-1 text-[12.5px] font-medium text-red-400">{err}</p>}
      </form>

      <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5">
        {['All', 'In person', 'Virtual', 'Registered'].map((c) => (
          <button key={c} onClick={() => setF(c)} className={'shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-semibold transition active:scale-95 ' + (f === c ? 'border-white bg-white text-black' : 'border-white/30 text-white/90')}>{c}</button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3.5">
        {list.map((c) => {
          const th = c.theme; const done = regd(c);
          return (
            <button key={c.id} onClick={() => navActions.openConf(c.id)} aria-label={`Open ${c.title}`} className="relative flex flex-col overflow-hidden text-left transition active:scale-[.98]" style={{ borderRadius: Math.min(th.radius, 22), background: th.bg, border: `1px solid ${th.line}` }}>
              <div className="relative">
                <img src={c.poster} alt="" className="aspect-[4/5] w-full object-cover" loading="lazy" />
                <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/65 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">{c.format === 'virtual' ? <LuVideo className="h-3 w-3" /> : <LuMapPin className="h-3 w-3" />}{c.format === 'virtual' ? 'Virtual' : 'In person'}</span>
                {done && <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full" style={{ background: th.acc, color: th.onAcc }} aria-label="Registered"><LuCheck className="h-4 w-4" strokeWidth={3} /></span>}
              </div>
              <Band colors={th.band} h={5} />
              <div className="p-3" style={{ background: `linear-gradient(180deg, ${th.bg}, ${th.bg2})`, color: th.fg }}>
                <div className="truncate text-[15px] leading-tight" style={headStyle(th, th.script ? { fontFamily: th.head } : undefined)}>{c.title}</div>
                <div className="mt-0.5 truncate text-[11.5px]" style={{ color: th.muted }}>{dateLine(c)}</div>
                <div className="mt-2 flex items-center gap-1 text-[11px] font-bold" style={{ color: th.acc }}>{done ? <><LuBadgeCheck className="h-3.5 w-3.5" />Open my pass</> : <><LuLock className="h-3.5 w-3.5" />Delegate access</>}</div>
              </div>
            </button>
          );
        })}
      </div>
      {list.length === 0 && <p className="mt-16 text-center text-white/55">{f === 'Registered' ? 'You have not registered for a conference yet.' : 'No conferences here.'}</p>}
    </div>
  );
}

// ---------------- conference page ----------------
function ConferencePage({ conf, onClose }) {
  const st = useConf(); const th = conf.theme;
  const u = st.sessions[conf.id]; const rec = u && st.delegates[conf.id] ? st.delegates[conf.id][u] : null;
  const [view, setView] = useState('landing');
  const [access, setAccess] = useState(false);
  useEffect(() => { const k = (e) => { if (e.key === 'Escape' && !access) onClose(); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [access, onClose]);
  const portal = view === 'portal' && rec && rec.registered;
  return (
    <ThemeCtx.Provider value={th}>
      <div className="conf-in fixed inset-0 z-[60] flex justify-center bg-black" role="region" aria-label={conf.title}>
        <div className="relative h-dvh w-full max-w-[430px] overflow-hidden" style={{ background: `linear-gradient(180deg, ${th.bg}, ${th.bg2})`, color: th.fg, fontFamily: th.body }}>
          {portal
            ? <Portal conf={conf} rec={rec} onBack={() => setView('landing')} />
            : <Landing conf={conf} rec={rec} onClose={onClose} onAccess={() => setAccess(true)} onPortal={() => setView('portal')} />}
          <AccessFlow conf={conf} open={access} onClose={() => setAccess(false)} onDone={() => { setAccess(false); setView('portal'); }} />
        </div>
      </div>
    </ThemeCtx.Provider>
  );
}

function Landing({ conf, rec, onClose, onAccess, onPortal }) {
  const th = conf.theme; const registered = !!(rec && rec.registered);
  const n = daysUntil(conf.first);
  const when = n > 1 ? `Starts in ${n} days` : n === 1 ? 'Starts tomorrow' : n === 0 ? 'Starts today' : 'In progress';
  const feat = (d) => d.sessions.filter((s) => s.type === 'keynote' || s.type === 'panel' || s.type === 'workshop').slice(0, 3);
  const perk = conf.format === 'virtual';
  const Sec = ({ title, children }) => (<section className="px-5 pt-7"><h2 className="mb-3 text-[12px] font-extrabold uppercase tracking-[.2em]" style={{ color: th.acc }}>{title}</h2>{children}</section>);
  const bens = [[LuBadgeCheck, 'Delegate pass', 'Your photo, QR code and ID, branded for the event'], [perk ? LuGift : LuUtensils, perk ? 'Digital perks' : 'Meal & drink vouchers', perk ? 'Replays, workbook and certificate' : 'Lunch, tea breaks and networking drinks'], [LuCalendarDays, 'Your itinerary', 'Every session, with your own agenda']];
  return (
    <>
      <div className="no-scrollbar h-full overflow-y-auto pb-32">
        <div className="relative overflow-hidden px-5 pb-8 pt-16">
          <img src={conf.poster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-40 blur-2xl" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${th.bg}66, ${th.bg} 92%)` }} />
          <div className="pointer-events-none absolute left-1/2 top-24 h-64 w-64 -translate-x-1/2 rounded-full" style={{ background: `radial-gradient(${th.glow}88, transparent 68%)` }} />
          <img src={conf.poster} alt={`${conf.title} poster`} className="relative mx-auto w-[66%] object-cover shadow-2xl" style={{ aspectRatio: '4 / 5', borderRadius: Math.min(th.radius, 22), border: `1px solid ${th.line}`, boxShadow: `0 28px 60px -18px ${th.glow}99` }} />
          <div className="relative mt-6 text-center">
            <div className="text-[11px] font-extrabold uppercase tracking-[.22em]" style={{ color: th.acc2 }}>{conf.kicker}</div>
            {th.script
              ? <h1 className="mt-1 text-[56px] leading-[.95]" style={{ fontFamily: th.script, color: th.acc, fontWeight: 400 }}>{conf.title}</h1>
              : <h1 className="mt-1 text-[34px] leading-[1.02]" style={headStyle(th)}>{conf.title}</h1>}
            <p className="mx-auto mt-2 max-w-[300px] text-[14px]" style={{ color: th.muted }}>{conf.tagline}</p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[12px] font-bold">
              <span className="flex items-center gap-1.5 px-3 py-1.5" style={ghostBtn(th)}><LuCalendarDays className="h-3.5 w-3.5" />{dateLine(conf)}</span>
              <span className="flex items-center gap-1.5 px-3 py-1.5" style={ghostBtn(th)}>{perk ? <LuVideo className="h-3.5 w-3.5" /> : <LuMapPin className="h-3.5 w-3.5" />}{perk ? 'Virtual' : conf.city}</span>
            </div>
            <div className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] font-extrabold" style={{ background: th.acc, color: th.onAcc, borderRadius: th.pill }}><LuHourglass className="h-3.5 w-3.5" />{when}</div>
          </div>
        </div>
        <Band colors={th.band} h={8} />

        <Sec title="About"><p className="text-[14.5px] leading-relaxed" style={{ color: th.fg, opacity: 0.92 }}>{conf.about}</p>
          <div className="mt-3 flex flex-wrap gap-2">{conf.tracks.map((t) => <span key={t} className="px-3 py-1.5 text-[12px] font-bold" style={ghostBtn(th)}>{t}</span>)}</div>
        </Sec>

        {conf.speakers.length > 0 && (
          <Sec title="Speakers">
            <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5">
              {conf.speakers.map((s) => (
                <div key={s.name} className="w-[112px] shrink-0">
                  <img src={s.img} alt={s.name} className="w-full object-cover" style={{ aspectRatio: '3 / 4', borderRadius: Math.min(th.radius, 16), border: `1px solid ${th.line}` }} loading="lazy" />
                  <div className="mt-2 text-[13px] font-bold leading-tight">{s.name}</div>
                  <div className="text-[11.5px] leading-tight" style={{ color: th.muted }}>{s.role}</div>
                </div>
              ))}
            </div>
          </Sec>
        )}

        <Sec title="Programme at a glance">
          <div className="space-y-3">
            {conf.days.slice(0, 3).map((d) => (
              <div key={d.label} className="p-3.5" style={cardStyle(th)}>
                <div className="flex items-baseline justify-between"><span className="text-[14px] font-extrabold">{d.label}</span><span className="text-[12px]" style={{ color: th.muted }}>{prettyDate(d.date)}</span></div>
                <ul className="mt-2 space-y-1.5">{feat(d).map((s) => <li key={s.id} className="flex gap-3 text-[13px]"><span className="w-[42px] shrink-0 font-bold tabular-nums" style={{ color: th.acc }}>{s.time}</span><span className="min-w-0">{s.title}</span></li>)}</ul>
              </div>
            ))}
          </div>
          <p className="mt-2.5 flex items-center gap-1.5 text-[12px]" style={{ color: th.muted }}><LuLock className="h-3.5 w-3.5" />Full itinerary opens for registered delegates.</p>
        </Sec>

        <Sec title={perk ? 'Format' : 'Venue'}>
          <div className="flex items-center gap-3 p-3.5" style={cardStyle(th)}>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full" style={{ background: th.acc, color: th.onAcc }}>{perk ? <LuVideo className="h-5 w-5" /> : <LuMapPin className="h-5 w-5" />}</span>
            <div className="min-w-0"><div className="text-[15px] font-bold">{conf.venue}</div><div className="text-[12.5px]" style={{ color: th.muted }}>{perk ? 'Join from any device' : conf.city}{conf.timeNote ? ` · ${conf.timeNote}` : ''}</div></div>
          </div>
        </Sec>

        <Sec title="What delegates get">
          <div className="space-y-2.5">{bens.map(([I, t, s]) => (
            <div key={t} className="flex items-center gap-3 p-3.5" style={cardStyle(th)}><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full" style={{ background: th.acc2, color: th.onAcc === '#ffffff' ? '#fff' : th.bg }}><I className="h-5 w-5" /></span><div><div className="text-[14.5px] font-bold">{t}</div><div className="text-[12.5px]" style={{ color: th.muted }}>{s}</div></div></div>
          ))}</div>
        </Sec>
        <p className="mt-8 px-5 text-center text-[11px] uppercase tracking-[.2em]" style={{ color: th.muted }}>Delegate registration by MaTix</p>
      </div>

      <button onClick={onClose} aria-label="Back to conferences" className="absolute left-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full backdrop-blur" style={{ background: 'rgba(0,0,0,.45)', border: `1px solid ${th.line}`, color: '#fff' }}><LuChevronLeft className="h-5 w-5" /></button>

      <div className="absolute inset-x-0 bottom-0 z-20 px-4 pb-5 pt-10" style={{ background: `linear-gradient(transparent, ${th.bg} 55%)` }}>
        {registered
          ? <button onClick={onPortal} className="flex w-full items-center justify-between py-1.5 pl-5 pr-1.5 transition active:scale-[.98]" style={primaryBtn(th)}><span className="flex items-center gap-2 text-[16px] font-extrabold"><Avatar photo={undefined} name={rec.name} size={0} />Open my delegate pass</span><span className="grid h-11 w-11 place-items-center rounded-full" style={{ background: th.bg, color: th.acc }}><LuArrowRight className="h-5 w-5" /></span></button>
          : <button onClick={onAccess} className="flex w-full items-center justify-between py-1.5 pl-5 pr-1.5 transition active:scale-[.98]" style={primaryBtn(th)}><span className="flex items-center gap-2 text-[16px] font-extrabold"><LuKeyRound className="h-5 w-5" />Delegate access</span><span className="grid h-11 w-11 place-items-center rounded-full" style={{ background: th.bg, color: th.acc }}><LuArrowRight className="h-5 w-5" /></span></button>}
      </div>
    </>
  );
}

// ---------------- access: code -> login -> details -> photo ----------------
function AccessFlow({ conf, open, onClose, onDone }) {
  const th = useTh(); const st = useConf();
  const u = st.sessions[conf.id]; const rec = u && st.delegates[conf.id] ? st.delegates[conf.id][u] : null;
  const first = () => (u ? (rec && rec.registered ? 'done' : 'details') : st.unlocked[conf.id] ? 'login' : 'code');
  const [step, setStep] = useState(first);
  const [code, setCode] = useState(''); const [user, setUser] = useState(''); const [pw, setPw] = useState('');
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ name: '', org: '', role: '', email: '', diet: 'Standard' });
  useEffect(() => { if (open) { setStep(first()); setErr(''); } }, [open]); // eslint-disable-line
  useEffect(() => { if (step === 'details' && rec) setForm((f) => ({ ...f, name: f.name || rec.name || '', org: f.org || rec.org || '', role: f.role || rec.role || '', email: f.email || rec.email || '', diet: rec.diet || f.diet })); }, [step]); // eslint-disable-line
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));

  const checkCode = async (e) => {
    e.preventDefault();
    const hit = CONFS.find((c) => norm(c.code) === norm(code));
    if (!hit) { setErr('That code is not recognised. Check your invitation email.'); return; }
    if (hit.id !== conf.id) { setErr(`That code is for ${hit.title}. Open that conference to use it.`); return; }
    setBusy(true); await pause(450); setBusy(false);
    confActions.unlock(conf.id); setErr(''); setStep('login');
  };
  const signIn = async (e) => {
    e.preventDefault();
    const d = DELEGATES.find((x) => x.u === user.trim().toLowerCase() && x.p === pw);
    if (!d) { setErr('Wrong username or password. Use the login your organiser sent you.'); return; }
    setBusy(true); await pause(500); setBusy(false);
    confActions.signIn(conf.id, d); setErr('');
    const r = (st.delegates[conf.id] || {})[d.u];
    if (r && r.registered) onDone(); else { setForm({ name: (r && r.name) || d.name, org: (r && r.org) || d.org, role: (r && r.role) || d.role, email: (r && r.email) || '', diet: (r && r.diet) || 'Standard' }); setStep('details'); }
  };
  const submitDetails = (e) => {
    e.preventDefault();
    if (!form.name.trim()) { setErr('Please enter your name as it should appear on your pass.'); return; }
    setErr(''); setStep('photo');
  };
  const finish = (photo) => {
    if (photo) confActions.setPhoto(u, photo);
    confActions.register(conf.id, u, { name: form.name.trim(), org: form.org.trim(), role: form.role.trim(), email: form.email.trim(), diet: form.diet, did: delegateId(conf, u) });
    setStep('done');
  };
  const live = u ? st.delegates[conf.id] && st.delegates[conf.id][u] : null;
  const photo = u ? st.photos[u] : null;
  const Head = ({ icon: I, title, sub }) => (<div className="px-6 pb-1 pt-9 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-full" style={{ background: th.acc, color: th.onAcc }}><I className="h-6 w-6" /></span><h2 className="mt-3 text-[24px] leading-tight" style={headStyle(th)}>{title}</h2><p className="mx-auto mt-1.5 max-w-[300px] text-[13.5px] leading-relaxed" style={{ color: th.muted }}>{sub}</p></div>);
  const Hint = ({ children, onUse, use }) => (<div className="mt-4 p-3 text-[12.5px]" style={cardStyle(th, { borderStyle: 'dashed' })}><div style={{ color: th.muted }}>{children}</div><button type="button" onClick={onUse} className="mt-2 px-3.5 py-1.5 text-[12px] font-bold" style={ghostBtn(th)}><LuSparkles className="mr-1 inline h-3.5 w-3.5" />{use}</button></div>);
  const Go = ({ children }) => (<button type="submit" disabled={busy} className="mt-5 flex w-full items-center justify-center gap-2 py-3.5 text-[15px] font-extrabold transition active:scale-[.98] disabled:opacity-60" style={primaryBtn(th)}>{busy ? <LuLoader className="h-5 w-5 animate-spin" /> : children}</button>);
  const dots = ['code', 'login', 'details', 'photo'];

  return (
    <ThemedSheet open={open} onClose={onClose} tall label="Delegate access">
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
        {step !== 'done' && <div className="flex justify-center gap-1.5 pt-4" aria-hidden="true">{dots.map((d, i) => <span key={d} className="h-1.5 rounded-full transition-all" style={{ width: step === d ? 22 : 8, background: i <= dots.indexOf(step) ? th.acc : th.line }} />)}</div>}

        {step === 'code' && (
          <form onSubmit={checkCode} className="px-6 pb-8">
            <Head icon={LuKeyRound} title="Enter your delegate code" sub={`Your organiser sent a code for ${conf.title}. It unlocks registration.`} />
            <div className="mt-5"><Field label="Delegate code"><input id="access-code" value={code} onChange={(e) => { setCode(e.target.value); setErr(''); }} placeholder="Delegate code" autoCapitalize="characters" autoComplete="off" className={inputCls + ' text-center text-[20px] font-extrabold uppercase tracking-[.2em]'} style={inputStyle(th)} /></Field></div>
            {err && <p role="alert" className="mt-2 text-[13px] font-semibold text-red-300">{err}</p>}
            <Go>Continue<LuArrowRight className="h-5 w-5" /></Go>
            <Hint onUse={() => { setCode(conf.code); setErr(''); }} use="Use demo code">Demo code for this conference: <b style={{ color: th.fg, fontFamily: "'Space Grotesk', monospace" }}>{conf.code}</b></Hint>
          </form>
        )}

        {step === 'login' && (
          <form onSubmit={signIn} className="px-6 pb-8">
            <Head icon={LuUser} title="Sign in as a delegate" sub="Use the username and password your organiser issued to you." />
            <div className="mt-5 space-y-3.5">
              <Field label="Username"><input id="access-user" value={user} onChange={(e) => { setUser(e.target.value); setErr(''); }} autoCapitalize="none" autoComplete="username" className={inputCls} style={inputStyle(th)} /></Field>
              <Field label="Password"><input id="access-pass" type="password" value={pw} onChange={(e) => { setPw(e.target.value); setErr(''); }} autoComplete="current-password" className={inputCls} style={inputStyle(th)} /></Field>
            </div>
            {err && <p role="alert" className="mt-2 text-[13px] font-semibold text-red-300">{err}</p>}
            <Go>Sign in<LuArrowRight className="h-5 w-5" /></Go>
            <Hint onUse={() => { setUser('demo'); setPw('demo'); setErr(''); }} use="Use demo login">Demo login: username <b style={{ color: th.fg }}>demo</b> · password <b style={{ color: th.fg }}>demo</b></Hint>
          </form>
        )}

        {step === 'details' && (
          <form onSubmit={submitDetails} className="px-6 pb-8">
            <Head icon={LuBadgeCheck} title="Confirm your details" sub="Check how your name appears on your delegate pass." />
            <div className="mt-5 space-y-3.5">
              <Field label="Full name"><input id="reg-name" value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); setErr(''); }} autoComplete="name" className={inputCls} style={inputStyle(th)} /></Field>
              <Field label="Organisation"><input id="reg-org" value={form.org} onChange={(e) => setForm({ ...form, org: e.target.value })} className={inputCls} style={inputStyle(th)} /></Field>
              <Field label="Role"><input id="reg-role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className={inputCls} style={inputStyle(th)} /></Field>
              <Field label="Email"><input id="reg-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" placeholder="So we can send reminders" className={inputCls} style={inputStyle(th)} /></Field>
              {conf.format !== 'virtual' && (
                <div><span className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest" style={{ color: th.muted }}>Meal preference</span>
                  <div className="flex flex-wrap gap-2">{DIETS.map((d) => <button type="button" key={d} onClick={() => setForm({ ...form, diet: d })} aria-pressed={form.diet === d} className="px-3.5 py-2 text-[12.5px] font-bold" style={form.diet === d ? primaryBtn(th) : ghostBtn(th)}>{d}</button>)}</div></div>
              )}
            </div>
            {err && <p role="alert" className="mt-2 text-[13px] font-semibold text-red-300">{err}</p>}
            <Go>Continue to photo<LuArrowRight className="h-5 w-5" /></Go>
          </form>
        )}

        {step === 'photo' && <PhotoCapture existing={photo} onSave={finish} onSkip={() => finish(null)} />}

        {step === 'done' && live && (
          <div className="px-5 pb-8 pt-9 text-center">
            <span className="conf-pop mx-auto grid h-16 w-16 place-items-center rounded-full" style={{ background: th.acc, color: th.onAcc }}><LuCheck className="h-9 w-9" strokeWidth={3} /></span>
            <h2 className="mt-4 text-[26px] leading-tight" style={headStyle(th)}>You are registered</h2>
            <p className="mt-1.5 text-[13.5px]" style={{ color: th.muted }}>Welcome to {conf.title}, {live.name.split(' ')[0]}. Your pass, {conf.format === 'virtual' ? 'perks' : 'vouchers'} and itinerary are ready.</p>
            <div className="mt-6"><DelegatePass conf={conf} rec={live} photo={photo} /></div>
            <button onClick={onDone} className="mt-6 flex w-full items-center justify-center gap-2 py-3.5 text-[15px] font-extrabold transition active:scale-[.98]" style={primaryBtn(th)}>Open my delegate pass<LuArrowRight className="h-5 w-5" /></button>
          </div>
        )}
      </div>
    </ThemedSheet>
  );
}
