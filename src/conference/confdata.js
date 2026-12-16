import { addDays, nextWeekday, hash } from './util.jsx';

export const DIETS = ['Standard', 'Vegetarian', 'Vegan', 'Halal', 'Gluten-free'];

// Pre-designated delegate logins issued by organisers (same demo logins work for every conference)
export const DELEGATES = [
  { u: 'demo', p: 'demo', name: 'Demo Delegate', org: 'Demo Organisation', role: 'Delegate', tier: 'Delegate' },
  { u: 'vip', p: 'vip', name: 'Vee Phiri', org: 'Phiri & Co', role: 'Founder', tier: 'VIP' },
];

const spk = (name, role, img) => ({ name, role, img: `assets/spk-${img}.jpg` });

const DEFS = [
  {
    id: 'smfest', code: 'SMFEST26', short: 'SMFest Abuja', title: 'SMFest Abuja', kicker: 'Social Media Festival', tagline: 'Africa Unlocked',
    format: 'in-person', city: 'Abuja', venue: 'Main Auditorium', startMin: 540, dayOffsets: [9, 10], tag: 'Business',
    about: 'SMFest is a global gathering that brings the best and brightest minds together to leverage social media for their businesses. Talks, workshops and connections under the Africa Unlocked banner.',
    tracks: ['Brand growth', 'Creators', 'Community', 'Commerce'],
    topics: ['Turning followers into customers', 'The creator economy in Africa', 'Short video that sells', 'Community-led brands', 'Measuring what matters', 'Social commerce playbook'],
    speakers: [spk('Mr. Felix Achibiri', 'Chairman, DFC Holdings', 'felix')],
    theme: { bg: '#08063a', bg2: '#1b0f7a', fg: '#ffffff', muted: 'rgba(226,232,255,.72)', acc: '#b6f23c', onAcc: '#0b0830', acc2: '#38bdf8', card: 'rgba(139,92,246,.2)', line: 'rgba(167,139,250,.35)', head: "'Sora','Poppins',sans-serif", body: "'Poppins',sans-serif", headWeight: 800, headTrack: '-.02em', radius: 20, pill: 999, band: ['#b6f23c', '#38bdf8', '#8b5cf6', '#ffffff'], glow: '#7c3aed' },
    vipGala: true,
  },
  {
    id: 'edtech', code: 'EDTECH26', short: 'EdTech Summit', title: "EdTech Summit '26", kicker: 'Summit', tagline: 'Rethinking the Context of Edtech',
    format: 'in-person', city: 'Dallas State University', venue: 'Wyatt Auditorium', startMin: 540, dayOffsets: [16], tag: 'Education', timeNote: '9 AM – 5 PM EAT',
    about: 'A one-day summit on how learning technology can serve learners in their own context: immersive classrooms, AI tutors and the founders building them.',
    tracks: ['Immersive learning', 'AI in class', 'Access', 'Teacher tools'],
    topics: ['Rethinking the context of edtech', 'VR classrooms that work offline', 'AI tutors and local languages', 'Teachers as product designers', 'Funding edtech in West Africa', 'Measuring learning outcomes'],
    speakers: [spk('Ellie Clark', 'Founder, Elimuplus', 'ellie'), spk('Dexter West', 'Edtech, West Africa', 'dexter'), spk('James Hunt', 'Founder & CEO', 'james'), spk('Kayla Wood', 'Author & Educator', 'kayla')],
    theme: { bg: '#0a2fb8', bg2: '#1d4ed8', fg: '#ffffff', muted: 'rgba(219,234,254,.8)', acc: '#ffffff', onAcc: '#1238b0', acc2: '#93c5fd', card: 'rgba(255,255,255,.13)', line: 'rgba(255,255,255,.3)', head: "'Poppins',sans-serif", body: "'Poppins',sans-serif", headWeight: 800, headTrack: '-.03em', radius: 16, pill: 999, band: ['#ffffff', '#93c5fd', '#2563eb', '#1e3a8a'], glow: '#60a5fa' },
  },
  {
    id: 'recon', code: 'RECON26', short: 'Reconnection', title: 'Reconnection', kicker: 'Women of Power and Influence', tagline: 'An evening to reconnect',
    format: 'virtual', city: 'Online', venue: 'Google Meet', startMin: 1020, dayOffsets: [nextWeekday(6)], tag: 'Leadership', timeNote: '5 PM',
    about: 'An evening for women of power and influence to reconnect, reflect and plan ahead together, live on Google Meet.',
    tracks: ['Leadership', 'Influence', 'Community'],
    topics: ['Power with purpose', 'Influence without noise', 'Reconnecting with your circle'],
    speakers: [],
    perks: [['Live session access', 'Your Google Meet link unlocks on the day'], ['Session replay', 'Watch again for 30 days'], ['Reflection workbook', 'Digital PDF'], ['Certificate of participation', 'Issued after the session']],
    theme: { bg: '#0b0b0c', bg2: '#1d1a12', fg: '#f7f1de', muted: 'rgba(247,241,222,.68)', acc: '#f2dc9b', onAcc: '#1b1608', acc2: '#c9a86a', card: 'rgba(242,220,155,.07)', line: 'rgba(242,220,155,.3)', head: "'Cormorant Garamond',Georgia,serif", body: "'Poppins',sans-serif", script: "'Pinyon Script','Cormorant Garamond',cursive", headWeight: 700, headTrack: '0', radius: 6, pill: 6, band: ['#f2dc9b', '#c9a86a', '#8a6d33'], glow: '#c9a86a' },
  },
  {
    id: 'smile', code: 'SMILE26', short: 'SMILE', title: 'SMILE', kicker: 'Wellbeing & beauty conference', tagline: 'Elevate your beauty. Others need it.',
    format: 'in-person', city: 'Lusaka', venue: 'Garden Pavilion', startMin: 540, dayOffsets: [19, 20], tag: 'Wellbeing',
    about: 'Smiling releases endorphins, makes you more approachable and spreads positivity. Two days on confidence, wellbeing and beauty, because others need your smile.',
    tracks: ['Confidence', 'Beauty', 'Wellbeing', 'Connection'],
    topics: ['The science of a smile', 'Confidence you can wear', 'Beauty and self-worth', 'Stress, sleep and skin', 'Building warm connections', 'Radiant routines'],
    speakers: [],
    theme: { bg: '#0a0a0a', bg2: '#1f1f1f', fg: '#f5f5f5', muted: 'rgba(245,245,245,.64)', acc: '#ffffff', onAcc: '#0a0a0a', acc2: '#9ca3af', card: 'rgba(255,255,255,.07)', line: 'rgba(255,255,255,.22)', head: "'Montserrat',sans-serif", body: "'Montserrat',sans-serif", headWeight: 900, headTrack: '.06em', headCase: 'uppercase', radius: 0, pill: 0, band: ['#0a0a0a', '#e5e7eb', '#1f4b3f', '#9ca3af'], glow: '#ffffff' },
  },
  {
    id: 'reinvent', code: 'REINVENT26', short: 'Reinvent Bootcamp', title: 'Reinvent Bootcamp', kicker: 'The Becoming Circle · 2026', tagline: 'Three weeks to reinvent how you live',
    format: 'virtual', city: 'Online', venue: 'The Becoming Circle Virtual Classroom', startMin: 1080, dayOffsets: [13, 20, 27], dayLabels: ['Week 1', 'Week 2', 'Week 3'], tag: 'Personal growth', timeNote: 'Registration is free',
    about: 'A three-week live online bootcamp from The Becoming Circle. Practical teaching and accountability to reinvent how you pray, work and use your time.',
    tracks: ['Prayer life', 'Execution', 'Time & attention', 'Purity'],
    topics: ['Building a daily prayer life', 'From procrastinator to executor', 'Taking control of your time', 'Pursuing purity'],
    speakers: [spk('Ajibare Faith', 'Speaker', 'faith'), spk('Billionaire Bukunmi', 'Speaker', 'bukunmi'), spk('Devine Wodo', 'Speaker', 'wodo'), spk('Caleb Kabod', 'Speaker', 'caleb'), spk('Akan Inyene', 'Speaker', 'akan')],
    perks: [['Live class access', 'Classroom link unlocks each week'], ['Weekly accountability group', 'Matched in week 1'], ['Class replays', 'Available for the full bootcamp'], ['Bootcamp workbook', 'Digital PDF'], ['Completion certificate', 'After week 3']],
    theme: { bg: '#0c0a09', bg2: '#1c1417', fg: '#ffffff', muted: 'rgba(255,255,255,.7)', acc: '#ffd21f', onAcc: '#1a1400', acc2: '#ff2d8a', card: 'rgba(255,255,255,.07)', line: 'rgba(255,255,255,.2)', head: "'Poppins',sans-serif", body: "'Poppins',sans-serif", headWeight: 800, headTrack: '-.03em', radius: 18, pill: 999, band: ['#1d4ed8', '#ec1aa8', '#e11d1d', '#ffd21f', '#16a34a'], glow: '#ec1aa8' },
  },
  {
    id: 'omowe', code: 'OMOWE26', short: 'Omowe Uprising', title: 'Omowe Uprising', kicker: 'Pomain Leadership Global', tagline: 'The rise of intellectual leaders',
    format: 'in-person', city: 'Ile-Ife, Osun State', venue: 'RCCG Region 3 Auditorium', startMin: 600, dayOffsets: [22], tag: 'Leadership', timeNote: '10 AM WAT · Entry is free',
    about: 'Meet the speakers shaping the next generation of intellectual leaders. Entry is free but registration is compulsory, and your delegate pass is your ticket in.',
    tracks: ['Leadership', 'Scholarship', 'Service', 'Faith'],
    topics: ['The rise of intellectual leaders', 'Leading with character', 'Scholarship and service', 'Faith in the public square', 'Mentorship that multiplies', 'Campus to career'],
    speakers: [spk('Success Ifeoluwa Erinle', 'Speaker', 'success'), spk('Chukwuemeka Divine Mmachukwu', 'Speaker', 'divine'), spk('Victoria Eegunranti', 'Speaker', 'victoria'), spk('Segun Emmanuel Amure', 'Speaker', 'segun'), spk('Pastor Ayo Ajisola', 'Speaker', 'ayo'), spk('Abiodun Olorunshola Mary', 'Speaker', 'mary')],
    theme: { bg: '#15121a', bg2: '#2a1740', fg: '#ffffff', muted: 'rgba(255,255,255,.7)', acc: '#ff2e93', onAcc: '#ffffff', acc2: '#f5b82e', card: 'rgba(255,255,255,.07)', line: 'rgba(255,255,255,.18)', head: "'Sora','Poppins',sans-serif", body: "'Poppins',sans-serif", headWeight: 800, headTrack: '-.02em', radius: 22, pill: 999, band: ['#f5b82e', '#6d28d9', '#ff2e93', '#6d28d9'], glow: '#ff2e93' },
  },
  {
    id: 'connect', code: 'CONNECT26', short: 'Connect · Creative Dojo', title: 'Connect', kicker: '2026 Creative Dojo', tagline: 'Brand · Social · Research',
    format: 'in-person', city: 'Madina', venue: 'UPSA Auditorium', startMin: 480, dayOffsets: [27], tag: 'Creative', timeNote: '8:00 AM GMT · Delegate fee ₵200',
    about: 'The 2026 Creative Dojo theme is Connect. A day on brand, social and research with creators, analysts and entrepreneurs from across Ghana.',
    tracks: ['Brand', 'Social', 'Research'],
    topics: ['Brand that connects', 'Social that converts', 'Research before creative', 'Building with code and design', 'Creative direction at scale', 'Entrepreneurship for creatives'],
    speakers: [spk('Thomas Forson', 'Digital Analyst', 'thomas'), spk('Micheal Awusi', 'Entrepreneur', 'micheal'), spk('Bryn .O. Kumi', 'Full Stack Developer', 'bryn'), spk('Charles Boateng', 'Creative Director, MTN Ghana', 'charles')],
    theme: { bg: '#0b4fd6', bg2: '#1668f5', fg: '#ffffff', muted: 'rgba(255,255,255,.82)', acc: '#ffffff', onAcc: '#0a3fb3', acc2: '#22d3ee', card: 'rgba(255,255,255,.15)', line: 'rgba(255,255,255,.32)', head: "'Poppins',sans-serif", body: "'Poppins',sans-serif", headWeight: 800, headTrack: '-.03em', radius: 14, pill: 999, band: ['#0a2a8a', '#22d3ee', '#ffffff', '#1e90ff'], glow: '#22d3ee' },
  },
];

// ---------- programme ----------
const hhmm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const nm = (s) => s.name.replace(/^(Mr\.|Pastor)\s/, '');

function inPersonDay(c, di) {
  const n = c.topics.length; const t = (k) => c.topics[(di * 3 + k) % n]; const S = c.speakers; const sp = (k) => (S.length ? S[(di * 2 + k) % S.length].name : null);
  const b = c.startMin; const room = 'Main hall';
  const rows = [
    [-60, 0, 'Registration & check-in', 'reg', 'Main foyer', null],
    [0, 30, 'Welcome & opening', 'talk', room, null],
    [30, 80, `Keynote: ${t(0)}`, 'keynote', room, sp(0)],
    [80, 105, 'Tea & coffee break', 'break', 'Exhibition area', null],
    [105, 175, `Panel: ${t(1)}`, 'panel', room, S.length > 1 ? S.slice(0, 3).map(nm).join(', ') : sp(1)],
    [175, 235, 'Lunch', 'meal', 'Dining area', null],
    [235, 325, `Workshop: ${t(2)}`, 'workshop', 'Breakout room B', null],
    [325, 385, 'Fireside chat', 'talk', room, sp(1)],
    [385, 455, 'Networking drinks', 'social', 'Exhibition area', null],
    [455, 480, 'Close & next steps', 'talk', room, null],
  ];
  return rows.map(([s, e, title, type, r, who], i) => ({ id: `d${di}s${i}`, time: hhmm(b + s), end: hhmm(b + e), title, type, room: r, who }));
}

function buildDays(c) {
  const days = c.dayOffsets.map((o, i) => ({ label: c.dayLabels ? c.dayLabels[i] : c.dayOffsets.length > 1 ? `Day ${i + 1}` : 'Conference day', date: typeof o === 'string' ? o : addDays(o) }));
  if (c.id === 'recon') {
    const b = c.startMin; const T = c.topics;
    days[0].sessions = [[-15, 0, 'Join & sound check', 'reg', null], [0, 10, 'Welcome', 'talk', null], [10, 55, `Keynote: ${T[0]}`, 'keynote', null], [55, 100, `Panel: ${T[1]}`, 'panel', null], [100, 130, 'Breakout circles', 'workshop', null], [130, 150, 'Closing & next steps', 'talk', null]]
      .map(([s, e, title, type, who], i) => ({ id: `d0s${i}`, time: hhmm(b + s), end: hhmm(b + e), title, type, room: 'Google Meet', who }));
  } else if (c.id === 'reinvent') {
    days.forEach((d, di) => {
      const S = c.speakers; const w = (k) => S[(di * 2 + k) % S.length].name; const b = c.startMin;
      d.sessions = [[0, 20, `Week ${di + 1} kick-off`, 'talk', null], [20, 80, `Live class: ${c.topics[di % c.topics.length]}`, 'keynote', w(0)], [80, 110, 'Accountability groups', 'workshop', null], [110, 140, 'Q&A with the speakers', 'panel', `${w(0)}, ${w(1)}`]]
        .map(([s, e, title, type, who], i) => ({ id: `d${di}s${i}`, time: hhmm(b + s), end: hhmm(b + e), title, type, room: 'Virtual classroom', who }));
    });
  } else {
    days.forEach((d, di) => { d.sessions = inPersonDay(c, di); });
  }
  return days;
}

export function makeVouchers(conf, tier, diet) {
  if (conf.format === 'virtual') return conf.perks.map((p, i) => ({ id: `perk${i}`, kind: 'perk', title: p[0], sub: p[1], day: 0 }));
  const out = [];
  conf.days.forEach((d, i) => {
    out.push({ id: `lunch${i}`, kind: 'meal', title: 'Lunch', sub: `${diet || 'Standard'} · ${d.label}`, day: i });
    out.push({ id: `tea${i}`, kind: 'drink', title: 'Tea & coffee', sub: d.label, day: i });
    out.push({ id: `dr${i}a`, kind: 'drink', title: 'Networking drink', sub: `${d.label} · token 1 of 2`, day: i });
    out.push({ id: `dr${i}b`, kind: 'drink', title: 'Networking drink', sub: `${d.label} · token 2 of 2`, day: i });
  });
  if (tier === 'VIP') {
    const last = conf.days.length - 1;
    out.push({ id: 'gala', kind: 'meal', title: 'VIP dinner', sub: `${diet || 'Standard'} · ${conf.days[last].label}`, day: last });
    out.push({ id: 'lounge', kind: 'drink', title: 'VIP lounge drink', sub: 'Any time in the lounge', day: 0 });
  }
  return out;
}

export const CONFS = DEFS.map((c) => {
  const days = buildDays(c);
  return { ...c, days, first: days[0].date, last: days[days.length - 1].date, poster: `assets/conf-${c.id}.jpg` };
});

export const delegateId = (conf, u) => `${conf.code.slice(0, 3)}-${1000 + (hash(conf.id + u) % 9000)}`;
