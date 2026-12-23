import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'

const glyphs = {
  building: 'M3 21h18M5 21V8l7-5 7 5v13M9 21v-5h6v5M9 9h.01M15 9h.01M9 12h.01M15 12h.01',
  student: 'm2 10 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v6',
  admin: 'M4 7h16M4 12h16M4 17h16M8 5v4m8 1v4m-6 1v4',
  shield: 'M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Zm-3-10 2 2 4-4',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  lock: 'M5 10h14v11H5zm3 0V7a4 4 0 0 1 8 0v3m-4 5v2',
  eye: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  hidden: 'm3 3 18 18M10 6a12 12 0 0 1 2 0c6 0 10 6 10 6a17 17 0 0 1-3 3M6 7c-2 2-4 5-4 5s4 6 10 6a11 11 0 0 0 4-1',
  arrow: 'M4 12h15m-6-6 6 6-6 6', back: 'M20 12H5m6 6-6-6 6-6', right: 'm9 6 6 6-6 6', left: 'm15 6-6 6 6 6',
  grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  plus: 'M12 5v14M5 12h14', calendar: 'M4 5h16v16H4zm0 5h16M8 3v4m8-4v4', track: 'M5 5h14v16H5zm4 5h6m-6 5h6M9 3h6v4H9z',
  bell: 'M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7m4 11a2 2 0 0 0 4 0',
  chat: 'M4 4h16v13H9l-5 4zM8 9h8m-8 4h5', exit: 'M10 17l5-5-5-5m5 5H3m10-9h7v18h-7',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-5v5l3 2',
  check: 'm5 12 4 4L19 6', close: 'm6 6 12 12m0-12L6 18', search: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-2 4 6 6',
  warning: 'M12 3 2 20h20L12 3Zm0 6v4m0 3h.01', upload: 'M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4',
  star: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z', pin: 'M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-1v6m0-10h.01', menu: 'M4 6h16M4 12h16M4 18h16',
} as const
type IconName = keyof typeof glyphs
function Icon({ name, size = 20, fill = 'none' }: { name: IconName; size?: number; fill?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={glyphs[name]} /></svg>
}

function CampusArt() {
  const id = useId()
  return <svg viewBox="0 0 620 356" role="img" aria-label="Architectural line illustration of the PSG iTech hostel" className="w-full overflow-visible">
    <defs>
      <pattern id={`${id}-grid`} width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0v26" fill="none" stroke="#83d3b8" strokeOpacity=".14" /></pattern>
      <linearGradient id={`${id}-fade`} x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".25" /><stop offset=".52" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity=".28" /></linearGradient>
      <mask id={`${id}-mask`}><rect width="620" height="352" fill={`url(#${id}-fade)`} /></mask>
    </defs>
    <rect x="7" y="5" width="606" height="336" fill={`url(#${id}-grid)`} mask={`url(#${id}-mask)`} />
    <g fill="none" stroke="#79c8ae" strokeWidth="1" opacity=".55">
      <path strokeDasharray="4 6" d="M24 299H596M310 13v326M93 52v242m440-241v241" />
      <path d="M24 59h24m-12-12v24m538 1h22m-11-11v22M24 272h22m-11-11v22m540 29h22m-11-11v22M63 319h492m-481 9h470" />
      <circle cx="35" cy="59" r="6" /><circle cx="585" cy="72" r="6" />
      <path d="M102 95h26l8-7h21m321 8h19l7 7h19M72 139h16m450 9h23M119 65h69m-69 0v14m304-14h69v14" />
      <path d="M104 303v-98m-5 4 5-5 5 5m-10 88 5 5 5-5m429-1V180m-5 5 5-5 5 5m-10 106 5 5 5-5" />
    </g>
    <g stroke="#96ddc2" strokeWidth="1.25" strokeLinejoin="round">
      <path fill="#104d45" d="M122 193 157 174h306l36 19v97H122Z" />
      <path fill="#16584e" d="M122 193h376v97H122z" />
      <path fill="#1b6356" d="M147 151h326v139H147z" />
      <path fill="#104c43" d="m147 151 26-16h274l26 16Z" />
      <path fill="#1b6256" d="M260 110h100v180H260z" />
      <path fill="#104c43" d="m253 110 25-17h64l25 17Z" />
      <path fill="#1e6a5b" d="M253 110h114v10H253zM141 151h119v9H141zM360 151h119v9H360zM116 193h31v8h-31zM473 193h31v8h-31z" />
      <path fill="none" d="M147 201h113m100 0h113m-326 42h113m100 0h113M260 162h100m-100 42h100m-100 41h100M122 250h25m326 0h26M130 285h360" />
      {[158, 191, 224, 371, 404, 437].flatMap(x => [171, 213, 255].map(y => <g key={`${x}-${y}`}><rect x={x} y={y} width="24" height="22" rx="1" fill={(x+y)%3===0 ? '#408a73' : '#104d44'} /><path d={`M${x+12} ${y}v22m-12-11h24m-27 14h30`} fill="none" strokeOpacity=".7" /></g>))}
      {[274, 303, 332].flatMap(x => [172, 214].map(y => <g key={`${x}-${y}`}><rect x={x} y={y} width="14" height="22" fill="#104d44" /><path d={`M${x} ${y+11}h14`} fill="none" /></g>))}
      {[127, 479].flatMap(x => [213, 255].map(y => <rect key={`${x}-${y}`} x={x} y={y} width="14" height="22" fill="#104d44" />))}
      <path fill="#104d44" d="M281 289v-38h58v38m-50 0v-30h42v30m-21-30v30m-36-38h72v-6h-72zM274 290h72v5h-72zm-9 5h90v5h-90z" />
      <path fill="#236e5e" d="M278 132h64v19h-64z" />
      <text x="310" y="145" textAnchor="middle" fill="#c3efda" stroke="none" fontSize="8.5" letterSpacing="2" fontWeight="700">PSG iTECH</text>
      <path fill="none" d="M111 300h398m-408 5h418m-80-170v-20h-11v20m-235 0v-20h-11v20" />
      {[77, 545].map((x, i) => <g key={x} transform={`translate(${x} ${i ? 8 : 0})`}><path fill="#16584d" d="M0 246c-18 3-25-8-19-17-8-10-1-20 8-20 2-14 21-15 26 0 11 0 17 11 10 20 5 12-6 21-25 17Z" /><path fill="none" d="M2 227v67m0-41-11-11m11 19 11-13m-28 47h30" /></g>)}
      <path fill="none" d="M46 298h54m425 0h54M62 304h23m453 0h24" />
    </g>
    <text x="35" y="88" fill="#9cdbc4" fontSize="8" letterSpacing="2">01</text>
    <text x="585" y="99" textAnchor="middle" fill="#9cdbc4" fontSize="8" letterSpacing="2">02</text>
    <text x="310" y="344" textAnchor="middle" fill="#a5dfc9" fontSize="9" letterSpacing="3">PSG iTECH  /  HOSTEL CAMPUS</text>
  </svg>
}

const roles = ['Student', 'Admin', 'Trusted Warden'] as const
type Role = typeof roles[number]
const roleIcon: Record<Role, IconName> = { Student: 'student', Admin: 'admin', 'Trusted Warden': 'shield' }
const identity: Record<Role, { name: string; detail: string; initials: string; id: string }> = {
  Student: { name: 'Jaya Surya', detail: 'Boys Hostel · Block B · Room 302', initials: 'JS', id: '24CS032' },
  Admin: { name: 'Maintenance Office', detail: 'Hostel Administration', initials: 'MO', id: 'ADMIN01' },
  'Trusted Warden': { name: 'Dr. V. Meenakshi', detail: 'Trusted Warden', initials: 'VM', id: 'WARDEN01' },
}
const categories = ['Water', 'Electricity', 'Wi-Fi', 'Plumbing', 'Cleaning', 'Furniture', 'Mess']
const stages = ['Submitted', 'Accepted', 'In Progress', 'Resolved'] as const
type Status = typeof stages[number] | 'Rejected'
type Step = { status: Status; at: number; note: string }
type Ticket = { id: string; category: string; title: string; detail: string; room: string; own: boolean; priority: string; status: Status; created: number; staff?: string; history: Step[]; image?: { src: string; name: string } }
type EventKind = 'Cleaning' | 'Maintenance' | 'Announcement'
type CampusEvent = { id: number; title: string; detail: string; at: number; kind: EventKind }
type Review = { id: number; kind: string; rating: number; comment: string; at: number; ticket?: string }
type Concern = { id: string; category: string; detail: string; at: number; status: string; progress: { status: string; at: number }[]; replies: { text: string; at: number }[] }
const hour = 3600000
const dateText = (n: number) => new Date(n).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
const timeText = (n: number) => new Date(n).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })
const stamp = (n: number) => `${dateText(n)} · ${timeText(n)}`
const sameDay = (a: number, b: number) => new Date(a).toDateString() === new Date(b).toDateString()
const isEscalated = (t: Ticket, now: number) => t.priority === 'Urgent' && !['Resolved', 'Rejected'].includes(t.status) && now - t.created >= 24 * hour
function seedTickets(): Ticket[] {
  const now = Date.now()
  return [
    { id: 'HMS-1042', title: 'Intermittent Wi-Fi in Room 302', category: 'Wi-Fi', detail: 'The hostel network keeps disconnecting in the evenings, especially while attending online classes.', room: 'Block B · Room 302', own: true, priority: 'Normal', status: 'In Progress', created: now-6*hour, staff: 'Arun Kumar · IT Support', history: [{ status: 'Submitted', at: now-6*hour, note: 'Complaint received.' }, { status: 'Accepted', at: now-5*hour, note: 'The network team will check the access point.' }, { status: 'In Progress', at: now-2*hour, note: 'IT support is testing the third-floor access point.' }] },
    { id: 'HMS-1038', title: 'Loose study desk drawer', category: 'Furniture', detail: 'The drawer sticks and the handle is loose.', room: 'Block B · Room 302', own: true, priority: 'Normal', status: 'Resolved', created: now-34*hour, staff: 'Ravi · Facilities', history: [{ status: 'Submitted', at: now-34*hour, note: 'Complaint received.' }, { status: 'Accepted', at: now-31*hour, note: 'Assigned to facilities.' }, { status: 'In Progress', at: now-27*hour, note: 'Replacement fittings installed.' }, { status: 'Resolved', at: now-23*hour, note: 'Drawer slides and handle were replaced.' }] },
    { id: 'HMS-1041', title: 'No water on the second floor', category: 'Water', detail: 'The taps and showers on the second floor have no water supply.', room: 'Block A · Floor 2', own: false, priority: 'Urgent', status: 'Accepted', created: now-27*hour, staff: 'Selvam · Plumbing', history: [{ status: 'Submitted', at: now-27*hour, note: 'Automatic urgent priority: water outage.' }, { status: 'Accepted', at: now-25*hour, note: 'Plumbing team checking the overhead tank.' }] },
    { id: 'HMS-1043', title: 'Corridor light not working', category: 'Electricity', detail: 'The light near the staircase is not turning on.', room: 'Block C · Floor 1', own: false, priority: 'High', status: 'Submitted', created: now-2*hour, history: [{ status: 'Submitted', at: now-2*hour, note: 'Complaint received.' }] },
  ]
}
function seedEvents(): CampusEvent[] {
  const future = (day: number, h: number) => { const d = new Date(); d.setDate(d.getDate()+day); d.setHours(h, 0, 0, 0); return +d }
  return [
    { id: 1, title: 'Block B room cleaning', detail: 'Third-floor rooms · Keep the floor area clear.', at: Date.now()+25*60000, kind: 'Cleaning' },
    { id: 2, title: 'Wi-Fi maintenance window', detail: 'Brief network interruptions may occur in Block B.', at: future(2, 16), kind: 'Maintenance' },
    { id: 3, title: 'Hostel committee meeting', detail: 'The student committee will meet in the common room.', at: future(3, 18), kind: 'Announcement' },
    { id: 4, title: 'Block B common-area cleaning', detail: 'Corridors and common rooms on all floors.', at: future(5, 10), kind: 'Cleaning' },
  ]
}
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-tealbrand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0a463d] disabled:cursor-not-allowed disabled:bg-[#587e75]'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-sm font-semibold text-tealbrand transition hover:border-tealbrand hover:bg-mint'
const field = 'min-h-11 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted hover:border-[#a4bcb5]'
const panel = 'rounded-2xl border border-line bg-white shadow-[0_2px_8px_#183e3010]'
const label = 'grid gap-2 text-sm font-semibold'
function Brand({ light = false }: { light?: boolean }) {
  return <div className="flex items-center gap-3">
    <div className={`grid size-11 shrink-0 place-items-center rounded-xl border ${light ? 'border-[#6f9f91] bg-[#226659] text-[#c3efda]' : 'border-[#c9e7da] bg-mint text-tealbrand'}`}><Icon name="building" size={24} /></div>
    <div><p className={`text-lg font-bold leading-tight tracking-[-.025em] ${light ? 'text-white' : 'text-ink'}`}>PSG iTech</p><p className={`mt-0.5 text-sm ${light ? 'text-[#c5e5db]' : 'text-muted'}`}>Coimbatore, Tamil Nadu</p></div>
  </div>
}
function Login({ onLogin }: { onLogin: (role: Role) => void }) {
  const [role, setRole] = useState<Role>('Student')
  const [show, setShow] = useState(false)
  const [id, setId] = useState('')
  const [password, setPassword] = useState('')
  const loginLabel = role === 'Admin' ? 'Sign in as admin' : role === 'Trusted Warden' ? 'Sign in as trusted warden' : 'Sign in as student'
  const loginField = `${field} min-h-12 border-[#8fa8a2] pl-10 transition-[border-color,box-shadow] duration-200 hover:border-tealbrand focus:border-tealbrand focus:ring-2 focus:ring-[#c3e6da] focus-visible:outline-tealbrand desktop-compact:min-h-11`
  return <main className="min-h-dvh lg:grid lg:grid-cols-[53%_47%]">
    <section className="relative isolate flex flex-col overflow-hidden bg-[#104d44] px-6 py-6 text-white sm:px-10 lg:h-dvh lg:min-h-[30rem] lg:px-[clamp(42px,4.45vw,84px)] lg:py-10 desktop-compact:py-6 desktop-short:py-4">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-24 -z-10 w-[410px] opacity-25 lg:hidden"><CampusArt /></div>
      <Brand light />
      <div className="relative z-10 mt-8 lg:mt-0 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:justify-center lg:pt-8 desktop-compact:pt-4">
        <div className="mb-4 inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#578f80] bg-[#1b5d51] px-3 py-1.5 text-xs font-semibold tracking-[.12em] text-[#d1f3e4] lg:mb-5 desktop-compact:mb-3"><span className="size-1.5 rounded-full bg-[#a1ebcb]" /> CAMPUS SERVICES PORTAL</div>
        <h1 className="max-w-xl shrink-0 text-[clamp(2.2rem,4.1vw,4.25rem)] font-bold leading-[1.04] tracking-[-.057em]">Hostel Maintenance<br className="hidden sm:block" /> <span className="text-[#acf0d1]">System</span></h1>
        <p className="mt-4 max-w-[445px] shrink-0 text-sm leading-relaxed text-[#d0e9e2] sm:text-base lg:mt-5 lg:leading-7 desktop-compact:mt-3">A single place to report issues, track repairs, and stay informed about life at the hostel.</p>
        <div className="hidden lg:mt-4 lg:block lg:aspect-[620/356] lg:min-h-0 lg:w-full lg:[&>svg]:h-full desktop-compact:mt-2"><CampusArt /></div>
      </div>
      <footer className="mt-8 hidden shrink-0 items-center justify-between gap-4 border-t border-[#467f72] pt-5 text-sm text-[#d0e9e2] lg:flex desktop-compact:mt-4 desktop-compact:pt-3"><span>PSG Institute of Technology and Applied Research</span><span className="shrink-0">Design Thinking Project</span></footer>
    </section>
    <section className="flex min-w-0 flex-col bg-[#FFFFFF] px-6 py-8 text-ink sm:px-12 lg:px-[clamp(38px,5.8vw,112px)] desktop-compact:py-5 desktop-short:px-[clamp(28px,4.5vw,72px)] desktop-short:py-3">
      <div className="mx-auto my-auto w-full max-w-[456px]">
        <div className="mb-5 grid size-12 place-items-center rounded-xl border border-[#cee6db] bg-mint text-tealbrand desktop-compact:mb-3 desktop-compact:size-11 desktop-short:hidden"><Icon name="lock" size={22} /></div>
        <p className="mb-2 text-sm font-semibold tracking-[.08em] text-tealbrand desktop-compact:mb-1">HOSTEL SERVICES</p>
        <h2 className="text-[clamp(2rem,3.35vw,3.15rem)] font-bold leading-tight tracking-[-.055em]">Welcome back</h2>
        <p className="mt-2.5 text-sm leading-6 text-[#435752] sm:text-base desktop-compact:mt-1.5 desktop-short:text-sm/5">Sign in to access your hostel maintenance portal.</p>
        <div className="mt-7 desktop-compact:mt-4 desktop-short:mt-3">
          <p id="role-label" className="mb-2.5 text-sm font-semibold desktop-compact:mb-1.5">Select your role</p>
          <div className="grid grid-cols-3 gap-2.5" role="group" aria-labelledby="role-label">
            {roles.map(r => <button key={r} type="button" aria-pressed={r === role} onClick={() => { setRole(r); setId(''); setPassword(''); setShow(false) }} className={`flex min-h-[74px] flex-col items-center justify-center gap-1.5 rounded-xl border px-1 py-2.5 text-center text-sm font-semibold leading-tight transition-[background-color,border-color,color,box-shadow] duration-200 active:bg-[#d8eee5] desktop-compact:min-h-15 desktop-compact:py-1.5 ${r === role ? 'border-tealbrand bg-mint text-tealbrand ring-1 ring-inset ring-tealbrand hover:bg-[#def1e9]' : 'border-[#8fa8a2] bg-white text-[#435752] hover:border-tealbrand hover:bg-[#f0f8f4] hover:text-tealbrand'}`}><Icon name={roleIcon[r]} size={21} />{r}</button>)}
          </div>
        </div>
        <form className="mt-5 grid gap-4 desktop-compact:mt-3 desktop-compact:gap-2.5 desktop-short:mt-2 desktop-short:gap-2" onSubmit={e => { e.preventDefault(); onLogin(role) }}>
          <label className={`${label} desktop-compact:gap-1`}>College ID<span className="group relative block"><span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted transition-colors group-focus-within:text-tealbrand"><Icon name="user" size={18} /></span><input className={loginField} value={id} onChange={e => setId(e.target.value)} placeholder="Enter your college ID" autoComplete="username" required /></span></label>
          <label className={`${label} desktop-compact:gap-1`}>Password<span className="group relative block"><span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted transition-colors group-focus-within:text-tealbrand"><Icon name="lock" size={18} /></span><input value={password} onChange={e => setPassword(e.target.value)} type={show ? 'text' : 'password'} autoComplete="current-password" className={`${loginField} pr-12`} placeholder="Enter your password" required /><button type="button" aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show} onClick={() => setShow(!show)} className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-lg text-muted transition-colors hover:bg-mint hover:text-tealbrand"><Icon name={show ? 'hidden' : 'eye'} size={18} /></button></span></label>
          <button className={`${primary} mt-1 min-h-12 w-full hover:shadow-[0_3px_10px_#0f5c5033] active:bg-[#083c34] focus-visible:outline-tealbrand desktop-compact:mt-0 desktop-compact:min-h-11`}>{loginLabel} <Icon name="arrow" size={18} /></button>
        </form>
        <div className="my-4 flex items-center gap-3 text-sm text-[#435752] desktop-compact:my-2.5 desktop-short:my-2"><span className="h-px flex-1 bg-line" />or explore the prototype<span className="h-px flex-1 bg-line" /></div>
        <button onClick={() => onLogin(role)} className={`${secondary} min-h-12 w-full border-[#8fa8a2] active:bg-[#d8eee5] desktop-compact:min-h-11`}><Icon name={roleIcon[role]} size={18} /> Continue as demo {role === 'Trusted Warden' ? 'warden' : role.toLowerCase()}</button>
        <p className="mt-5 flex items-start justify-center gap-2 text-center text-sm leading-5 text-[#435752] desktop-compact:mt-2.5"><Icon name="info" size={16} /> Simulated sign-in. No real credentials needed.</p>
      </div>
      <p className="mx-auto mt-7 w-full max-w-[456px] border-t border-line pt-4 text-center text-sm text-[#435752] desktop-compact:mt-4 desktop-compact:pt-3 desktop-short:mt-2.5 desktop-short:pt-2">PSG iTech · Hostel Maintenance System</p>
    </section>
  </main>
}

function Pill({ text }: { text: string }) {
  const color = ['Urgent', 'Rejected', '24h+'].includes(text) ? 'bg-[#fce9e7] text-[#962e27]' : ['High', 'In Progress', 'Under review', 'Maintenance'].includes(text) ? 'bg-[#fff1d8] text-[#79470d]' : ['Resolved', 'Accepted', 'Cleaning', 'Responded'].includes(text) ? 'bg-mint text-tealbrand' : 'bg-[#edf2f7] text-[#3f566d]'
  return <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${color}`}>{text}</span>
}
function Heading({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div className="min-w-0"><h1 className="text-3xl font-bold tracking-[-.045em] sm:text-4xl">{title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">{description}</p></div>{action}</div>
}
function Box({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return <section className={`${panel} min-w-0 p-4 sm:p-5`}><div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className="text-lg font-bold tracking-tight">{title}</h2>{action}</div>{children}</section>
}
function Empty({ children }: { children: ReactNode }) { return <p className="rounded-xl border border-dashed border-line bg-[#f7faf9] p-5 text-sm text-muted">{children}</p> }
function EventRow({ event, now, reminders = true }: { event: CampusEvent; now: number; reminders?: boolean }) {
  return <div className="flex min-w-0 items-start gap-3 border-b border-line py-3 last:border-0"><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-mint text-tealbrand"><Icon name={event.kind === 'Announcement' ? 'bell' : 'calendar'} size={18} /></span><div className="min-w-0 flex-1 break-words"><p className="text-sm font-semibold">{event.title}</p><p className="mt-1 text-sm text-muted">{stamp(event.at)} · {event.detail}</p><div className="mt-2 flex flex-wrap gap-2"><Pill text={event.kind} />{reminders && event.kind === 'Cleaning' && event.at > now && event.at-now <= 1800000 && <Pill text="Starts within 30 min" />}</div></div></div>
}
function Attachment({ image }: { image: NonNullable<Ticket['image']> }) {
  const [failed, setFailed] = useState(false)
  return failed ? <Empty>Attachment unavailable: {image.name}</Empty> : <img className="max-h-44 max-w-full rounded-lg border border-line object-contain" src={image.src} alt={`Complaint attachment: ${image.name}`} onError={() => setFailed(true)} />
}
function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const dialog = ref.current; const active = document.activeElement as HTMLElement | null; dialog?.showModal(); return () => { dialog?.close(); active?.focus() } }, [])
  return <dialog ref={ref} aria-label={title} onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }} className="m-auto max-h-[90dvh] w-[min(94vw,620px)] overflow-y-auto rounded-2xl border border-line bg-white p-0 text-ink shadow-2xl backdrop:bg-[#122b28]/55"><div className="p-5 sm:p-7"><div className="mb-5 flex items-start justify-between gap-3"><h2 className="pt-2 text-xl font-bold tracking-tight">{title}</h2><button className={secondary} aria-label="Close dialog" onClick={close}><Icon name="close" /></button></div>{children}</div></dialog>
}

const navs: Record<Role, { view: string; text: string; icon: IconName }[]> = {
  Student: [{ view: 'home', text: 'Overview', icon: 'grid' }, { view: 'register', text: 'Register complaint', icon: 'plus' }, { view: 'track', text: 'Track complaints', icon: 'track' }, { view: 'schedule', text: 'Schedules', icon: 'calendar' }, { view: 'feedback', text: 'Anonymous feedback', icon: 'chat' }, { view: 'support', text: 'Confidential support', icon: 'shield' }],
  Admin: [{ view: 'home', text: 'Overview', icon: 'grid' }, { view: 'track', text: 'Manage complaints', icon: 'track' }, { view: 'schedule', text: 'Manage schedules', icon: 'calendar' }],
  'Trusted Warden': [{ view: 'home', text: 'Overview', icon: 'grid' }, { view: 'support', text: 'Confidential concerns', icon: 'shield' }, { view: 'feedback', text: 'Anonymous reviews', icon: 'chat' }, { view: 'track', text: 'Escalated complaints', icon: 'track' }],
}

export default function App() {
  const [role, setRole] = useState<Role | null>(null)
  const [view, setView] = useState('home')
  const [tickets, setTickets] = useState(seedTickets)
  const [events, setEvents] = useState(seedEvents)
  const [reviews, setReviews] = useState<Review[]>(() => [
    { id: 1, kind: 'General hostel', rating: 4, comment: 'Common areas are much cleaner this week. A later revision of the laundry schedule would help.', at: Date.now()-48*hour },
    { id: 2, kind: 'Resolved complaint', rating: 5, comment: 'The repair was quick and the technician explained what was fixed.', at: Date.now()-25*hour },
  ])
  const [concerns, setConcerns] = useState<Concern[]>(() => { const at = Date.now()-7*hour; return [{ id: 'SUP-201', category: 'Personal concern', detail: 'I would like guidance on handling repeated conflicts in a shared study space.', at, status: 'Under review', progress: [{status:'Submitted',at},{status:'Under review',at:at+hour}], replies: [] }] })
  const [now, setNow] = useState(Date.now)
  const [toast, setToast] = useState('')
  const [selected, setSelected] = useState('')
  const [notifications, setNotifications] = useState(false)
  const [mobile, setMobile] = useState(false)
  const refs = useRef({ ticket: 1044, concern: 202 })
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 15000); return () => clearInterval(timer) }, [])
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(''), 5200); return () => clearTimeout(timer) }, [toast])
  function go(next: string) { setView(next); setMobile(false); window.scrollTo(0, 0) }
  function signIn(next: Role) { setRole(next); setToast(''); go('home') }
  function updateTicket(id: string, status: Status, note: string, staff?: string) {
    setTickets(old => old.map(t => t.id !== id ? t : { ...t, status, staff: staff ?? t.staff, history: [...t.history, { status, at: Date.now(), note }] }))
    setToast(`${id} updated.`)
  }
  if (!role) return <Login onLogin={signIn} />
  const persona = identity[role]
  const own = tickets.filter(t => t.own)
  const escalated = tickets.filter(t => isEscalated(t, now))
  const publicEscalations = escalated.map(t => ({ ...t, title: `${t.category} service issue` }))
  const activeEvents = [...events].sort((a,b) => a.at-b.at)
  const upcoming = activeEvents.filter(e => e.at >= now)
  const reminders = upcoming.filter(e => e.kind === 'Cleaning' && e.at-now <= 1800000)
  const choice = tickets.find(t => t.id === selected)
  const updates = [...own].sort((a,b) => (b.history.at(-1)?.at ?? 0)-(a.history.at(-1)?.at ?? 0))
  const average = reviews.length ? (reviews.reduce((n,r) => n+r.rating, 0)/reviews.length).toFixed(1) : '—'
  return <div className="min-h-dvh bg-[#f5f8f7] lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
    <aside className={`${mobile ? 'block' : 'hidden'} fixed inset-x-0 top-[65px] z-20 max-h-[calc(100dvh-65px)] overflow-auto border-r border-line bg-white px-4 py-5 shadow-lg lg:sticky lg:top-0 lg:flex lg:h-dvh lg:max-h-none lg:flex-col lg:shadow-none`}>
      <div className="mb-9 hidden px-2 lg:block"><Brand /></div>
      <p className="mb-3 px-3 text-sm font-semibold text-muted">{role} portal</p>
      <nav aria-label={`${role} navigation`} className="grid gap-1">{navs[role].map(n => <button key={n.view} aria-current={view === n.view ? 'page' : undefined} onClick={() => go(n.view)} className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold ${view === n.view ? 'bg-mint text-tealbrand' : 'text-muted hover:bg-[#f0f5f3] hover:text-ink'}`}><Icon name={n.icon} size={18} />{n.text}</button>)}</nav>
      <div className="mt-auto pt-6"><div className="rounded-xl bg-[#f2f7f5] p-3 text-sm leading-6 text-muted"><strong className="block text-tealbrand">Demo workspace</strong>Changes are shared between portals during this session.</div><button className={`${secondary} mt-3 w-full justify-start`} onClick={() => { setRole(null); setMobile(false); setSelected(''); setNotifications(false); window.scrollTo(0,0) }}><Icon name="exit" size={18} /> Switch portal / sign out</button></div>
    </aside>
    <div className="min-w-0">
      <header className="sticky top-0 z-10 flex min-h-[65px] items-center justify-between gap-2 border-b border-line bg-white px-3 sm:px-7">
        <div className="flex min-w-0 items-center gap-2"><button className={`${secondary} lg:hidden`} aria-label="Toggle navigation" aria-expanded={mobile} onClick={() => setMobile(!mobile)}><Icon name={mobile ? 'close' : 'menu'} /></button><span className="text-sm font-bold tracking-tight text-tealbrand">Hostel Maintenance System</span></div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3"><button aria-label="Notifications" onClick={() => setNotifications(true)} className={`${secondary} relative`}><Icon name="bell" size={18} />{role === 'Student' && reminders.length > 0 && <span className="absolute top-2 right-2 size-2 rounded-full bg-tealbrand" />}</button><span className="grid size-9 place-items-center rounded-full bg-mint text-sm font-bold text-tealbrand">{persona.initials}</span><span className="hidden text-sm font-semibold sm:block">{persona.name}</span></div>
      </header>
      <main className="mx-auto max-w-[1360px] px-4 py-6 sm:px-7 sm:py-8">
        {view === 'home' && role === 'Student' && <>
          <section className="relative isolate mb-7 overflow-hidden rounded-2xl bg-[#104d44] px-5 py-7 text-white sm:px-8 sm:py-9">
            <div className="pointer-events-none absolute -right-8 -bottom-24 -z-10 hidden w-[410px] opacity-55 md:block"><CampusArt /></div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#578f80] bg-[#1b5d51] px-3 py-1.5 text-xs font-semibold tracking-[.1em] text-[#d1f3e4]"><Icon name="pin" size={14} /> BOYS HOSTEL COMMUNITY</p>
            <h1 className="text-3xl font-bold tracking-[-.045em] sm:text-4xl">Welcome, Jaya Surya</h1><p className="mt-3 text-sm leading-6 text-[#d0e9e2] sm:text-base">{persona.detail}</p>
          </section>
          <h2 className="mb-3 text-lg font-bold tracking-tight">Quick actions</h2>
          <div className="mb-7 grid gap-3 md:grid-cols-3">{([
            ['register','Register Complaint','Report an issue in your room or hostel.','plus'], ['schedule','Schedules and Announcements','Check cleaning, maintenance and hostel notices.','calendar'], ['track','Track Complaints','See updates and follow your repairs.','track'],
          ] as const).map(([v,t,d,i]) => <button key={v} onClick={() => go(v)} className={`${panel} flex min-h-36 flex-col gap-2 p-4 text-left transition hover:border-tealbrand hover:bg-[#f9fdfb]`}><span className="flex w-full items-center justify-between text-tealbrand"><span className="grid size-10 place-items-center rounded-lg bg-mint"><Icon name={i} /></span><Icon name="arrow" size={17} /></span><span className="font-bold tracking-tight">{t}</span><span className="text-sm leading-5 text-muted">{d}</span></button>)}</div>
          <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
            <Box title="Recent complaints" action={<button onClick={() => go('track')} className={secondary}>View all <Icon name="right" size={15} /></button>}><TicketList tickets={own.slice(0,4)} now={now} onSelect={setSelected} /></Box>
            <Box title="Upcoming cleaning" action={<button className={secondary} onClick={() => go('schedule')}>Calendar</button>}>{upcoming.filter(e => e.kind === 'Cleaning').length ? upcoming.filter(e => e.kind === 'Cleaning').slice(0,3).map(e => <EventRow key={e.id} event={e} now={now} />) : <Empty>No upcoming cleaning.</Empty>}</Box>
            <Box title="Notifications" action={<button className={secondary} onClick={() => setNotifications(true)}>View all</button>}><p className="flex items-start gap-2 text-sm leading-6 text-muted"><Icon name="bell" size={18} />{reminders.length ? `${reminders[0].title} starts at ${timeText(reminders[0].at)}.` : updates[0] ? `${updates[0].id} · ${updates[0].status}` : 'No new updates.'}</p></Box>
            <Box title="Have feedback or need support?"><p className="mb-3 text-sm leading-6 text-muted">Share a review without your name, or send a private concern directly to the trusted warden.</p><div className="flex flex-wrap gap-2"><button className={secondary} onClick={() => go('feedback')}><Icon name="chat" size={17} /> Give feedback</button><button className={secondary} onClick={() => go('support')}><Icon name="shield" size={17} /> Confidential support</button></div></Box>
          </div>
        </>}
        {view === 'home' && role === 'Admin' && <>
          <Heading title="Maintenance overview" description="Monitor hostel complaints, coordinate staff, and manage upcoming schedules." action={<button className={primary} onClick={() => go('track')}>Manage complaints <Icon name="arrow" size={17} /></button>} />
          <Stats items={[['Total complaints', tickets.length, 'track'], ['Open complaints', tickets.filter(t => !['Resolved','Rejected'].includes(t.status)).length, 'clock'], ['Resolved', tickets.filter(t => t.status === 'Resolved').length, 'check'], ['Urgent over 24 hours', escalated.length, 'warning']]} />
          <div className="grid gap-4 xl:grid-cols-2"><Box title="Urgent issues"><TicketList tickets={tickets.filter(t => t.priority === 'Urgent' && !['Resolved','Rejected'].includes(t.status))} now={now} onSelect={setSelected} rooms /></Box><Box title="Upcoming operations" action={<button className={secondary} onClick={() => go('schedule')}>Manage schedule</button>}>{upcoming.length ? upcoming.slice(0,3).map(e => <EventRow key={e.id} event={e} now={now} />) : <Empty>No scheduled operations.</Empty>}</Box></div>
          <div className="mt-4"><ComplaintTable tickets={tickets} now={now} onSelect={setSelected} rooms /></div>
        </>}
        {view === 'home' && role === 'Trusted Warden' && <>
          <Heading title="Trusted warden overview" description="Review anonymous feedback, respond to confidential concerns, and follow escalated issues." />
          <Stats items={[['Average service rating', `${average} / 5`, 'star'], ['Anonymous reviews', reviews.length, 'chat'], ['Open confidential concerns', concerns.filter(c => c.status !== 'Closed').length, 'shield'], ['Escalated complaints', escalated.length, 'warning']]} />
          <div className="grid gap-4 xl:grid-cols-2"><Box title="Confidential concerns" action={<button className={secondary} onClick={() => go('support')}>Open inbox</button>}>{concerns.slice(0,3).map(c => <div key={c.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-line py-3 last:border-0"><strong className="text-sm">{c.id} · {c.category}</strong><Pill text={c.status} /></div>)}</Box><Box title="Escalated complaints"><TicketList tickets={publicEscalations} now={now} onSelect={setSelected} /></Box><div className="xl:col-span-2"><Box title="Recent anonymous reviews" action={<button className={secondary} onClick={() => go('feedback')}>View reviews</button>}><ReviewList reviews={reviews.slice(0,3)} /></Box></div></div>
        </>}
        {view === 'register' && <Register onSubmit={data => {
          const id = `HMS-${refs.current.ticket++}`, created = Date.now()
          setTickets(old => [{ ...data, id, created, room: 'Block B · Room 302', own: true, status: 'Submitted', history: [{ status: 'Submitted', at: created, note: data.priority === 'Urgent' ? 'Complaint received and flagged for urgent attention.' : 'Complaint received by the maintenance office.' }] }, ...old])
          go('track'); setSelected(id); setToast(`Complaint ${id} submitted.`)
        }} />}
        {view === 'track' && <><Heading title={role === 'Student' ? 'Track complaints' : role === 'Admin' ? 'Manage complaints' : 'Escalated complaints'} description={role === 'Student' ? 'Follow your requests from submission through resolution.' : role === 'Admin' ? 'Search requests, assign staff, and update resolution progress.' : 'Urgent issues open for at least 24 hours. Student and room details are not shown.'} action={role === 'Student' && <button className={primary} onClick={() => go('register')}><Icon name="plus" size={18} /> New complaint</button>} /><ComplaintTable tickets={role === 'Student' ? own : role === 'Admin' ? tickets : publicEscalations} now={now} onSelect={setSelected} rooms={role === 'Admin'} /></>}
        {view === 'schedule' && <Schedule events={activeEvents} now={now} admin={role === 'Admin'} save={event => { setEvents(old => [...old.filter(e => e.id !== event.id), event]); setToast(event.kind === 'Announcement' ? 'Announcement published.' : 'Schedule saved.') }} remove={id => { setEvents(old => old.filter(e => e.id !== id)); setToast('Calendar entry removed.') }} />}
        {view === 'feedback' && <Feedback reviews={reviews} tickets={own} warden={role === 'Trusted Warden'} submit={review => { setReviews(old => [review, ...old]); setToast('Anonymous feedback submitted.') }} />}
        {view === 'support' && <Support warden={role === 'Trusted Warden'} concerns={concerns} submit={(category, detail) => { const id = `SUP-${refs.current.concern++}`, at = Date.now(); setConcerns(old => [{ id, category, detail, at, status: 'Submitted', progress: [{status:'Submitted',at}], replies: [] }, ...old]); setToast(`Private concern ${id} submitted.`) }} reply={(id, text, status) => { const at = Date.now(); setConcerns(old => old.map(c => c.id === id ? { ...c, status, progress: c.status !== status ? [...c.progress,{status,at}] : c.progress, replies: text ? [...c.replies,{text,at}] : c.replies } : c)); setToast(`${id} updated privately.`) }} />}
      </main>
    </div>
    {choice && <TicketModal key={choice.id} ticket={role === 'Trusted Warden' ? { ...choice, title: `${choice.category} service issue` } : choice} role={role} now={now} close={() => setSelected('')} update={(status,note,staff) => updateTicket(choice.id,status,note,staff)} />}
    {notifications && <Modal title="Notifications" close={() => setNotifications(false)}>
      {role === 'Student' ? <>{!reminders.length && !updates.length && <Empty>No notifications yet.</Empty>}{reminders.map(e => <EventRow key={e.id} event={e} now={now} />)}{updates.slice(0,4).map(t => <button key={t.id} className="flex min-h-14 w-full items-center justify-between gap-2 border-b border-line py-2 text-left text-sm hover:text-tealbrand" onClick={() => { setNotifications(false); setSelected(t.id) }}><span><strong>{t.id} · {t.status}</strong><span className="mt-1 block text-muted">{t.history.at(-1)?.note}</span></span><Icon name="right" size={16} /></button>)}</> : role === 'Admin' ? <TicketList tickets={escalated} now={now} onSelect={id => { setNotifications(false); setSelected(id) }} rooms /> : <>{concerns.filter(c => c.status === 'Submitted').map(c => <p key={c.id} className="mb-2 text-sm">{c.id} · New confidential concern</p>)}<button className={secondary} onClick={() => { setNotifications(false); go('support') }}>Open confidential inbox</button></>}
    </Modal>}
    <div aria-live="polite" className="pointer-events-none fixed bottom-5 right-5 left-5 z-50 flex justify-end">{toast && <p className="flex items-center gap-2 rounded-xl bg-[#104d44] px-4 py-3 text-sm font-semibold text-white shadow-lg"><Icon name="check" size={18} />{toast}</p>}</div>
  </div>
}

function Stats({ items }: { items: [string, string | number, IconName][] }) {
  return <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">{items.map(([label,value,icon]) => <div key={label} className={`${panel} p-4 sm:p-5`}><span className="mb-3 grid size-10 place-items-center rounded-lg bg-mint text-tealbrand"><Icon name={icon} size={19} /></span><p className="text-2xl font-bold tracking-tight sm:text-3xl">{value}</p><p className="mt-1 text-sm leading-5 text-muted">{label}</p></div>)}</div>
}
function TicketList({ tickets, now, onSelect, rooms = false }: { tickets: Ticket[]; now: number; onSelect: (id: string) => void; rooms?: boolean }) {
  return tickets.length ? <div>{tickets.map(t => <button key={t.id} onClick={() => onSelect(t.id)} className="flex min-h-16 w-full flex-wrap items-center justify-between gap-2 border-b border-line py-3 text-left last:border-0 hover:text-tealbrand"><span className="min-w-0 flex-1 basis-35 break-words"><strong className="block text-sm">{t.title}</strong><span className="mt-1 block text-sm text-muted">{t.id} · {rooms ? t.room : t.category}</span></span><span className="flex flex-wrap items-center gap-1.5">{t.priority !== 'Normal' && <Pill text={t.priority} />}{isEscalated(t, now) && <Pill text="24h+" />}<Pill text={t.status} /><Icon name="right" size={16} /></span></button>)}</div> : <Empty>No complaints to display.</Empty>
}
function ComplaintTable({ tickets, now, onSelect, rooms = false }: { tickets: Ticket[]; now: number; onSelect: (id: string) => void; rooms?: boolean }) {
  const [query,setQuery] = useState('')
  const [category,setCategory] = useState('')
  const [status,setStatus] = useState('')
  const shown = tickets.filter(t => (!category || t.category === category) && (!status || t.status === status) && `${t.id} ${t.title} ${t.category} ${rooms ? t.room : ''}`.toLowerCase().includes(query.trim().toLowerCase()))
  return <Box title={`Complaints (${shown.length})`}>
    <div className="mb-4 grid gap-2 md:grid-cols-[minmax(0,1fr)_minmax(130px,auto)_minmax(130px,auto)]"><label className="relative block"><span className="absolute inset-y-0 left-3 flex items-center text-muted"><Icon name="search" size={17} /></span><input aria-label="Search complaints" className={`${field} pl-9`} placeholder="Search complaints…" value={query} onChange={e => setQuery(e.target.value)} /></label>
      <select aria-label="Filter by category" className={field} value={category} onChange={e => setCategory(e.target.value)}><option value="">All categories</option>{categories.map(c => <option key={c}>{c}</option>)}</select>
      <select aria-label="Filter by status" className={field} value={status} onChange={e => setStatus(e.target.value)}><option value="">All statuses</option>{[...stages,'Rejected'].map(c => <option key={c}>{c}</option>)}</select>
    </div>
    {!shown.length ? <Empty>No complaints match your filters.</Empty> : <><div className="lg:hidden"><TicketList tickets={shown} now={now} onSelect={onSelect} rooms={rooms} /></div><table className="hidden w-full table-fixed text-left text-sm lg:table"><thead className="bg-[#f1f6f4] text-muted"><tr><th className="w-[37%] rounded-l-lg px-3 py-3">Complaint</th><th className="px-2 py-3">{rooms ? 'Location' : 'Category'}</th><th className="w-[22%] px-2 py-3">Status</th><th className="w-[15%] px-2 py-3">Priority</th><th className="w-[9%] rounded-r-lg px-2 py-3"><span className="sr-only">Open</span></th></tr></thead><tbody>{shown.map(t => <tr key={t.id} className={`border-b border-line last:border-0 ${isEscalated(t,now) ? 'bg-[#fff6f3]' : ''}`}><th scope="row" className="break-words px-3 py-3 font-semibold">{t.title}<span className="mt-1 block font-normal text-muted">{t.id} · {dateText(t.created)}</span></th><td className="break-words px-2">{rooms ? t.room : t.category}</td><td className="px-2"><Pill text={t.status} /></td><td className="px-2"><div className="flex flex-wrap gap-1"><Pill text={t.priority} />{isEscalated(t,now) && <Pill text="24h+" />}</div></td><td className="px-1"><button className={`${secondary} min-w-11 px-1`} aria-label={`Open complaint ${t.id}`} onClick={() => onSelect(t.id)}><Icon name="right" size={17} /></button></td></tr>)}</tbody></table></>}
  </Box>
}

function Register({ onSubmit }: { onSubmit: (data: Pick<Ticket,'category'|'title'|'detail'|'priority'|'image'>) => void }) {
  const [category,setCategory] = useState('')
  const [priority,setPriority] = useState('Normal')
  const [title,setTitle] = useState('')
  const [detail,setDetail] = useState('')
  const [image,setImage] = useState<Ticket['image']>()
  const [error,setError] = useState('')
  const [reading,setReading] = useState(false)
  const [outage,setOutage] = useState(false)
  const critical = (category === 'Water' && (outage || /\b(no (running )?water|water (supply )?(outage|cut|unavailable)|water (supply )?(has )?stopped|dry taps)\b/i.test(`${title} ${detail}`))) || (category === 'Electricity' && /\b(sparks?|exposed wir(e|es|ing)|burning smell|smoke|electrical fire)\b/i.test(`${title} ${detail}`))
  return <><Heading title="Register a complaint" description="Tell the maintenance team what needs attention. Your room details are included automatically." /><div className="max-w-3xl"><Box title="Issue details"><form className="grid gap-4" onSubmit={e => { e.preventDefault(); if (title.trim() && detail.trim()) onSubmit({ category, title: title.trim(), detail: detail.trim(), priority: critical ? 'Urgent' : priority, image }) }}>
    <div className="flex items-start gap-3 rounded-xl bg-mint p-3 text-sm leading-6 text-tealbrand"><Icon name="pin" /><div><strong>Room details</strong><p>Jaya Surya · Boys Hostel · Block B · Room 302</p></div></div>
    <div className="grid gap-4 sm:grid-cols-2"><label className={label}>Category<select className={field} required value={category} onChange={e => setCategory(e.target.value)}><option value="">Select a category</option>{categories.map(c => <option key={c}>{c}</option>)}</select></label><label className={label}>Urgency<select className={field} disabled={critical} value={critical ? 'Urgent' : priority} onChange={e => setPriority(e.target.value)}>{['Normal','High','Urgent'].map(p => <option key={p}>{p}</option>)}</select></label></div>
    {category === 'Water' && <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={outage} onChange={e => setOutage(e.target.checked)} className="size-5 accent-tealbrand" /> Water supply has completely stopped</label>}
    {critical && <p className="flex items-center gap-2 text-sm font-medium text-[#962e27]"><Icon name="warning" size={17} /> This issue is automatically marked urgent.</p>}
    <label className={label}>Issue title<input required maxLength={100} className={field} placeholder="e.g. No water in Room 302" value={title} onChange={e => setTitle(e.target.value)} /></label>
    <label className={label}>Description<textarea required maxLength={1200} rows={4} className={field} placeholder="Describe the issue and when it started…" value={detail} onChange={e => setDetail(e.target.value)} /></label>
    <label className={label}>Image attachment (optional)<span className="flex items-center gap-2 rounded-lg border border-dashed border-[#abc7be] p-2 text-muted"><Icon name="upload" size={19} /><input type="file" accept="image/*" className="min-w-0 flex-1 text-sm file:mr-2 file:min-h-11 file:rounded-lg file:bg-mint file:px-2 file:font-semibold file:text-tealbrand" onChange={e => {
      const file = e.target.files?.[0]; setImage(undefined); setError(''); if (!file) return
      if (!file.type.startsWith('image/') || file.size > 5*1024*1024) { setError('Choose an image smaller than 5 MB.'); e.target.value = ''; return }
      setReading(true); const reader = new FileReader(); reader.onload = () => { setImage({ src: String(reader.result), name: file.name }); setReading(false) }; reader.onerror = () => { setError('Could not read the image.'); setReading(false) }; reader.readAsDataURL(file)
    }} /></span></label>{error && <p role="alert" className="text-sm text-[#962e27]">{error}</p>}{image && <Attachment key={image.name} image={image} />}
    <button className={`${primary} justify-self-start`} disabled={reading || !title.trim() || !detail.trim()}>Submit complaint <Icon name="arrow" size={17} /></button>
  </form></Box></div></>
}

function TicketModal({ ticket: t, role, now, close, update }: { ticket: Ticket; role: Role; now: number; close: () => void; update: (status: Status,note: string,staff?: string) => void }) {
  const [action,setAction] = useState('')
  const [note,setNote] = useState('')
  const [staff,setStaff] = useState(t.staff ?? '')
  const last = t.history.at(-1)
  const canReopen = t.status === 'Resolved' && !!last && now-last.at <= 48*hour
  const position = stages.indexOf(t.status as typeof stages[number])
  const cycle = t.history.map(s => s.status).lastIndexOf('Submitted')
  const current = t.history.slice(Math.max(0,cycle)).reverse()
  const actions = t.status === 'Submitted' ? ['Accepted','Rejected'] : t.status === 'Accepted' ? ['In Progress','Rejected'] : t.status === 'In Progress' ? ['Resolved','Rejected'] : []
  function save(e: FormEvent) {
    e.preventDefault()
    if (action === 'assign' && staff) update(t.status, note.trim() || `Assigned to ${staff}.`, staff)
    else if (action === 'reopen' && note.trim()) update('Submitted', `Reopened by student: ${note.trim()}`)
    else if (actions.includes(action) && (action !== 'Rejected' || note.trim())) update(action as Status, note.trim() || `Marked ${action.toLowerCase()} by the maintenance office.`, staff || undefined)
    setAction(''); setNote('')
  }
  return <Modal title={`${t.id} · Complaint details`} close={close}>
    <div className="mb-5 rounded-xl bg-[#f4f8f6] p-4"><div className="flex flex-wrap gap-2"><Pill text={t.status} /><Pill text={t.priority} />{isEscalated(t,now) && <Pill text="24h+" />}</div><h3 className="mt-3 break-words text-lg font-bold">{t.title}</h3><p className="mt-1 text-sm text-muted">{t.category}{role !== 'Trusted Warden' && ` · ${t.room}`}{t.staff && ` · ${t.staff}`}</p>{role !== 'Trusted Warden' && <><p className="mt-3 break-words text-sm leading-6">{t.detail}</p>{t.image && <div className="mt-3"><Attachment image={t.image} /></div>}</>}</div>
    <h3 className="mb-4 font-bold">Progress timeline</h3>
    <ol className="ml-3 border-l border-line">{[...stages,...(t.status === 'Rejected' ? ['Rejected' as const] : [])].map((s,i) => {
      const step = current.find(h => h.status === s)
      const reached = !!step || (position >= i && s !== 'Rejected')
      return <li key={s} className="relative pb-4 pl-6 last:pb-2"><span className={`absolute top-0 -left-3 grid size-6 place-items-center rounded-full border ${reached ? 'border-tealbrand bg-tealbrand text-white' : 'border-line bg-white text-muted'}`}><Icon name={s === 'Rejected' ? 'close' : reached ? 'check' : 'clock'} size={14} /></span><p className="text-sm font-semibold">{s}</p>{step ? <><p className="mt-1 text-sm text-muted">{stamp(step.at)}</p>{role !== 'Trusted Warden' && <p className="mt-1 break-words text-sm leading-5">{step.note}</p>}</> : <p className="mt-1 text-sm text-muted">{t.status === 'Rejected' ? 'Not reached' : 'Pending'}</p>}</li>
    })}</ol>
    {role !== 'Trusted Warden' && t.history.length > 1 && <details className="mt-3 rounded-lg border border-line px-3 text-sm"><summary className="flex min-h-11 cursor-pointer items-center font-semibold text-tealbrand">Full activity log</summary><ul className="space-y-2 pb-3">{[...t.history].reverse().map((h,i) => <li key={i} className="break-words text-muted"><strong>{h.status} · {stamp(h.at)}</strong><br />{h.note}</li>)}</ul></details>}
    {role === 'Student' && canReopen && !action && <button className={`${secondary} mt-4`} onClick={() => setAction('reopen')}>Reopen complaint</button>}
    {role === 'Student' && t.status === 'Resolved' && <p className="mt-3 text-sm text-muted">{canReopen ? 'Still not fixed? You can reopen within 48 hours of resolution.' : 'The 48-hour reopening window has ended.'}</p>}
    {role === 'Admin' && actions.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{[...actions,'assign'].map(a => <button key={a} aria-pressed={action === a} className={action === a ? primary : secondary} onClick={() => { setAction(a); setNote('') }}>{({ Accepted:'Accept', Rejected:'Reject', 'In Progress':'Start progress', Resolved:'Resolve', assign:'Assign staff' })[a]}</button>)}</div>}
    {action && <form onSubmit={save} className="mt-4 grid gap-3 rounded-xl border border-line p-3">
      {role === 'Admin' && action !== 'Rejected' && <label className={label}>Assigned staff<select className={field} required={action === 'assign'} value={staff} onChange={e => setStaff(e.target.value)}><option value="">Select staff member</option>{['Arun Kumar · IT Support','Ravi · Facilities','Selvam · Plumbing','Priya · Housekeeping','Karthik · Electrical'].map(s => <option key={s}>{s}</option>)}</select></label>}
      <label className={label}>{action === 'Rejected' ? 'Rejection reason' : action === 'reopen' ? 'What still needs fixing?' : 'Staff remarks (optional)'}<textarea className={field} rows={3} required={action === 'Rejected' || action === 'reopen'} maxLength={700} value={note} onChange={e => setNote(e.target.value)} /></label>
      <div className="flex flex-wrap gap-2"><button className={primary} disabled={((action === 'Rejected' || action === 'reopen') && !note.trim()) || (action === 'assign' && !staff)}>Save update</button><button type="button" className={secondary} onClick={() => setAction('')}>Cancel</button></div>
    </form>}
  </Modal>
}

const eventKinds: EventKind[] = ['Cleaning','Maintenance','Announcement']
function Schedule({ events, now, admin, save, remove }: { events: CampusEvent[]; now: number; admin: boolean; save: (event: CampusEvent) => void; remove: (id: number) => void }) {
  const [day,setDay] = useState(now)
  const [month,setMonth] = useState(() => new Date(now))
  const [filter,setFilter] = useState('')
  const [editing,setEditing] = useState<CampusEvent | null | undefined>(undefined)
  const [deleting,setDeleting] = useState<CampusEvent | null>(null)
  const year = month.getFullYear(), m = month.getMonth()
  const start = (new Date(year,m,1).getDay()+6)%7
  const count = new Date(year,m+1,0).getDate()
  const scoped = events.filter(e => !filter || e.kind === filter)
  const daily = scoped.filter(e => sameDay(e.at, day))
  const upcoming = scoped.filter(e => e.at >= now)
  const announcements = events.filter(e => e.kind === 'Announcement').sort((a,b) => b.at-a.at)
  const list = (rows: CampusEvent[], empty: string) => rows.length ? rows.map(e => <div key={e.id} className="border-b border-line pb-2 last:border-0"><EventRow event={e} now={now} />{admin && <div className="flex flex-wrap gap-2 pl-0 sm:pl-12"><button className={secondary} onClick={() => setEditing(e)}>Edit</button><button className={secondary} onClick={() => setDeleting(e)}>Remove</button></div>}</div>) : <Empty>{empty}</Empty>
  const move = (change: number) => { const next = new Date(year,m+change,1); setMonth(next); setDay(+next) }
  return <>
    <Heading title={admin ? 'Manage schedules' : 'Schedules and announcements'} description={admin ? 'Plan cleaning and maintenance, or publish a notice to the student portal.' : 'Browse hostel activities, cleaning schedules, and campus notices.'} action={admin && <button className={primary} onClick={() => setEditing(null)}><Icon name="plus" size={18} /> Add calendar entry</button>} />
    {!admin && <p className="mb-4 flex items-start gap-2 rounded-xl border border-[#c9e7da] bg-mint p-3 text-sm leading-6 text-tealbrand"><Icon name="bell" size={19} /> Cleaning reminders appear in your portal starting 30 minutes before each session.</p>}
    <div className="grid items-start gap-4 xl:grid-cols-[1.3fr_1fr]">
      <Box title={month.toLocaleDateString('en-IN',{ month:'long',year:'numeric' })} action={<div className="flex flex-wrap gap-2"><button className={secondary} aria-label="Previous month" onClick={() => move(-1)}><Icon name="left" size={17} /></button><button className={secondary} onClick={() => { setMonth(new Date(now)); setDay(now) }}>Today</button><button className={secondary} aria-label="Next month" onClick={() => move(1)}><Icon name="right" size={17} /></button></div>}>
        <div className="grid grid-cols-7 gap-[2px] sm:gap-1.5">
          {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <p key={d} className="pb-2 text-center text-sm font-medium text-muted">{d}</p>)}
          {Array.from({length:start},(_,i) => <span key={`empty-${i}`} />)}
          {Array.from({length:count},(_,i) => {
            const d = +new Date(year,m,i+1)
            const marked = scoped.filter(e => sameDay(e.at,d))
            return <button key={i} aria-label={`${dateText(d)}, ${marked.length} events`} aria-pressed={sameDay(d,day)} aria-current={sameDay(d,now) ? 'date' : undefined} onClick={() => setDay(d)} className={`flex min-h-11 min-w-0 flex-col items-center justify-center gap-0.5 rounded-lg border text-sm sm:min-h-14 ${sameDay(d,day) ? 'border-tealbrand bg-mint font-bold text-tealbrand' : 'border-line bg-white hover:bg-[#f1f7f4]'} ${sameDay(d,now) ? 'font-bold' : ''}`}><span>{i+1}</span><span className="flex h-1.5 gap-0.5">{eventKinds.filter(k => marked.some(e => e.kind === k)).map(k => <span key={k} className={`size-1.5 rounded-full ${k === 'Cleaning' ? 'bg-tealbrand' : k === 'Maintenance' ? 'bg-[#a76814]' : 'bg-[#4d6691]'}`} />)}</span></button>
          })}
        </div>
        <label className={`${label} mt-4`}>Calendar filter<select className={field} value={filter} onChange={e => setFilter(e.target.value)}><option value="">All activities</option>{eventKinds.map(k => <option key={k}>{k}</option>)}</select></label>
      </Box>
      <div className="grid gap-4"><Box title={new Date(day).toLocaleDateString('en-IN',{weekday:'long', day:'numeric', month:'long'})}>{list(daily,'Nothing scheduled on this date.')}</Box><Box title="Upcoming activities">{list(upcoming.slice(0,5),'No upcoming items for this filter.')}</Box></div>
    </div>
    <div className="mt-4"><Box title="Hostel announcements">{list(announcements,'No announcements have been published.')}</Box></div>
    {editing !== undefined && <EventEditor initial={editing} day={day} close={() => setEditing(undefined)} save={e => { save(e); setDay(e.at); setMonth(new Date(e.at)); setFilter(''); setEditing(undefined) }} />}
    {deleting && <Modal title="Remove calendar entry?" close={() => setDeleting(null)}><p className="mb-4 text-sm leading-6 text-muted">“{deleting.title}” will be removed from all demo portals.</p><div className="flex gap-2"><button className={primary} onClick={() => { remove(deleting.id); setDeleting(null) }}>Remove entry</button><button className={secondary} onClick={() => setDeleting(null)}>Cancel</button></div></Modal>}
  </>
}
function inputDate(n: number) {
  const d = new Date(n)
  return new Date(n-d.getTimezoneOffset()*60000).toISOString().slice(0,16)
}
function EventEditor({ initial, day, close, save }: { initial: CampusEvent | null; day: number; close: () => void; save: (e: CampusEvent) => void }) {
  const [kind,setKind] = useState<EventKind>(initial?.kind ?? 'Cleaning')
  const [title,setTitle] = useState(initial?.title ?? '')
  const [detail,setDetail] = useState(initial?.detail ?? '')
  const [date,setDate] = useState(() => { const d = new Date(day); d.setHours(10,0,0,0); return inputDate(initial?.at ?? +d) })
  return <Modal title={initial ? 'Edit calendar entry' : 'Add calendar entry'} close={close}><form className="grid gap-4" onSubmit={e => { e.preventDefault(); if (title.trim() && detail.trim() && Number.isFinite(+new Date(date))) save({ id: initial?.id ?? Date.now(), title: title.trim(), detail: detail.trim(), kind, at: +new Date(date) }) }}>
    <label className={label}>Activity type<select className={field} value={kind} onChange={e => setKind(e.target.value as EventKind)}>{eventKinds.map(k => <option key={k}>{k}</option>)}</select></label>
    <label className={label}>Title<input className={field} required value={title} maxLength={90} onChange={e => setTitle(e.target.value)} /></label>
    <label className={label}>{kind === 'Announcement' ? 'Notice date and time' : 'Date and time'}<input className={field} required type="datetime-local" value={date} onChange={e => setDate(e.target.value)} /></label>
    <label className={label}>Details<textarea className={field} required rows={3} value={detail} maxLength={650} onChange={e => setDetail(e.target.value)} /></label>
    <button className={`${primary} justify-self-start`} disabled={!title.trim() || !detail.trim()}>{kind === 'Announcement' ? 'Publish announcement' : 'Save schedule'}</button>
  </form></Modal>
}

function ReviewList({ reviews }: { reviews: Review[] }) {
  return reviews.length ? <div className="grid gap-3">{reviews.map(r => <article key={r.id} className="min-w-0 rounded-xl border border-line p-4"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold">Anonymous · {r.kind}</p><p className="flex items-center gap-1 text-sm font-semibold text-tealbrand"><Icon name="star" size={16} fill="currentColor" /> {r.rating} / 5</p></div><p className="mt-2 break-words text-sm leading-6">{r.comment}</p><p className="mt-2 text-sm text-muted">{dateText(r.at)}</p></article>)}</div> : <Empty>No reviews in this category yet.</Empty>
}
function Feedback({ reviews,tickets,warden,submit }: { reviews: Review[]; tickets: Ticket[]; warden: boolean; submit: (review: Review) => void }) {
  const [kind,setKind] = useState('General hostel')
  const [rating,setRating] = useState(0)
  const [comment,setComment] = useState('')
  const [ticket,setTicket] = useState('')
  const resolved = tickets.filter(t => t.status === 'Resolved' && !reviews.some(r => r.ticket === t.id))
  const matching = reviews.filter(r => r.kind === kind)
  const formAllowed = kind !== 'Resolved complaint' || resolved.length > 0
  return <><Heading title={warden ? 'Anonymous reviews' : 'Anonymous feedback'} description={warden ? 'See service ratings and review comments without student names, room numbers, or complaint IDs.' : 'Help improve hostel services. Your name and room are not attached to the review shown to the warden.'} />
    <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Review type">{['General hostel','Resolved complaint'].map(k => <button key={k} aria-pressed={k === kind} className={k === kind ? primary : secondary} onClick={() => { setKind(k); setRating(0); setComment(''); setTicket('') }}>{k}</button>)}</div>
    {warden ? <Box title={`${kind} reviews (${matching.length})`} action={matching.length > 0 && <Pill text={`${(matching.reduce((n,r) => n+r.rating,0)/matching.length).toFixed(1)} / 5 average`} />}><ReviewList reviews={matching} /></Box> :
      <div className="max-w-3xl"><Box title={kind === 'General hostel' ? 'Review your hostel experience' : 'Review a resolved complaint'}>
        {!formAllowed ? <Empty>No resolved complaints are available to review. You can review each complaint once.</Empty> : <form className="grid gap-4" onSubmit={e => {
          e.preventDefault()
          if (!rating || !comment.trim() || (kind === 'Resolved complaint' && !ticket)) return
          submit({ id: Date.now(), kind, rating, comment: comment.trim(), at: Date.now(), ticket: ticket || undefined }); setComment(''); setRating(0); setTicket('')
        }}>
          <p className="flex items-start gap-2 rounded-lg bg-mint p-3 text-sm text-tealbrand"><Icon name="shield" size={18} /> Keep it anonymous: don’t include your name, room number, or other identifying details in the comment.</p>
          {kind === 'Resolved complaint' && <label className={label}>Resolved complaint<select className={field} required value={ticket} onChange={e => setTicket(e.target.value)}><option value="">Select a complaint</option>{resolved.map(t => <option key={t.id} value={t.id}>{t.id} · {t.title}</option>)}</select></label>}
          <fieldset><legend className="mb-2 text-sm font-semibold">Service rating</legend><div className="flex flex-wrap gap-1">{[1,2,3,4,5].map(n => <label key={n} className="relative grid size-11 cursor-pointer place-items-center rounded-lg border border-line text-[#86540b] hover:bg-[#fff1d8] focus-within:outline-2 focus-within:outline-tealbrand"><input type="radio" name="rating" className="sr-only" aria-label={`${n} ${n === 1 ? 'star' : 'stars'}`} checked={rating === n} onChange={() => setRating(n)} /><Icon name="star" size={22} fill={n <= rating ? 'currentColor' : 'none'} /></label>)}</div></fieldset>
          <label className={label}>Comment<textarea className={field} rows={4} required maxLength={800} placeholder="What worked well, or what could improve?" value={comment} onChange={e => setComment(e.target.value)} /></label>
          <button className={`${primary} justify-self-start`} disabled={!rating || !comment.trim() || (kind === 'Resolved complaint' && !ticket)}>Submit anonymous review</button>
        </form>}
      </Box></div>}
  </>
}

const concernStatuses = ['Submitted','Under review','Responded','Closed']
function Support({ warden, concerns, submit, reply }: { warden: boolean; concerns: Concern[]; submit: (category: string, detail: string) => void; reply: (id: string,text: string,status: string) => void }) {
  const [category,setCategory] = useState('')
  const [detail,setDetail] = useState('')
  const [selected,setSelected] = useState('')
  const chosen = concerns.find(c => c.id === selected)
  return <>
    <Heading title={warden ? 'Confidential concerns' : 'Confidential support'} description={warden ? 'Read and respond to private reports without access to a student’s name or room number.' : 'Send a private report about bullying, safety, or a personal concern directly to the trusted warden.'} />
    <p className="mb-4 flex items-start gap-2 rounded-xl border border-[#c9e7da] bg-mint p-3 text-sm leading-6 text-tealbrand"><Icon name="shield" size={19} /> Only the trusted warden, Dr. V. Meenakshi, receives concerns in this demo. For immediate danger, contact campus security or emergency services directly.</p>
    <div className={`grid gap-4 ${warden ? '' : 'xl:grid-cols-2'}`}>
      {!warden && <Box title="Send a confidential report"><form className="grid gap-4" onSubmit={e => { e.preventDefault(); if (!detail.trim()) return; submit(category, detail.trim()); setCategory(''); setDetail('') }}>
        <label className={label}>Concern type<select className={field} required value={category} onChange={e => setCategory(e.target.value)}><option value="">Choose a concern type</option>{['Bullying','Safety issue','Personal concern','Other'].map(c => <option key={c}>{c}</option>)}</select></label>
        <label className={label}>What happened?<textarea className={field} required rows={5} maxLength={1400} placeholder="Share only what you feel comfortable sharing." value={detail} onChange={e => setDetail(e.target.value)} /></label>
        <p className="text-sm leading-6 text-muted">Your name and room number are not sent. Avoid including them in your message.</p>
        <button className={`${primary} justify-self-start`} disabled={!category || !detail.trim()}><Icon name="lock" size={17} /> Send privately</button>
      </form></Box>}
      <Box title={warden ? 'Private inbox' : 'Track your private reports'}>{concerns.length ? concerns.map(c => <button key={c.id} onClick={() => setSelected(c.id)} className="flex min-h-16 w-full flex-wrap items-center justify-between gap-2 border-b border-line py-3 text-left last:border-0 hover:text-tealbrand"><span><strong className="block text-sm">{c.id} · {c.category}</strong><span className="mt-1 block text-sm text-muted">{stamp(c.at)} · {c.replies.length} {c.replies.length === 1 ? 'reply' : 'replies'}</span></span><span className="flex items-center gap-2"><Pill text={c.status} /><Icon name="right" size={16} /></span></button>) : <Empty>No confidential reports yet.</Empty>}</Box>
    </div>
    {chosen && <ConcernModal key={chosen.id} concern={chosen} warden={warden} close={() => setSelected('')} reply={(text,status) => reply(chosen.id,text,status)} />}
  </>
}
function ConcernModal({ concern:c, warden, close, reply }: { concern: Concern; warden: boolean; close: () => void; reply: (text: string,status: string) => void }) {
  const [status,setStatus] = useState(c.status)
  const [text,setText] = useState('')
  return <Modal title={`${c.id} · ${c.category}`} close={close}>
    <div className="mb-4 rounded-xl bg-[#f3f7f5] p-4"><Pill text={c.status} /><p className="mt-2 text-sm text-muted">Anonymous report · {stamp(c.at)}</p><p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6">{c.detail}</p></div>
    <h3 className="mb-2 text-sm font-bold">Report progress</h3>
    <ol className="mb-4 grid gap-2 rounded-lg border border-line p-3">{c.progress.map((p,i) => <li key={i} className="flex flex-wrap items-center justify-between gap-2 text-sm"><strong>{p.status}</strong><time dateTime={new Date(p.at).toISOString()} className="text-muted">{stamp(p.at)}</time></li>)}</ol>
    <h3 className="mb-2 text-sm font-bold">Private responses</h3>
    {c.replies.length ? c.replies.map((r,i) => <div key={i} className="mb-2 rounded-lg border border-line p-3"><p className="text-sm font-semibold">Trusted warden · {stamp(r.at)}</p><p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6">{r.text}</p></div>) : <Empty>No private response yet.</Empty>}
    {warden && <form className="mt-4 grid gap-3" onSubmit={e => { e.preventDefault(); const next = text.trim() && ['Submitted','Under review'].includes(status) ? 'Responded' : status; reply(text.trim(),next); setStatus(next); setText('') }}>
      <label className={label}>Progress status<select className={field} value={status} onChange={e => setStatus(e.target.value)}>{concernStatuses.map(s => <option key={s}>{s}</option>)}</select></label>
      <label className={label}>Private response<textarea className={field} rows={3} maxLength={1100} value={text} onChange={e => setText(e.target.value)} /></label>
      <button className={`${primary} justify-self-start`} disabled={status === c.status && !text.trim()}>{text.trim() ? 'Send private response' : 'Update status'}</button>
    </form>}
  </Modal>
}
