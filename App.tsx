import { useState } from 'react'
import {
  ArrowDownRight, ArrowRight, BatteryCharging, Check, ChevronDown, Clock3,
  ClipboardCheck, House, MapPin, Menu, Phone, PlugZap, ShieldCheck, Sun,
  Wrench, X, Zap, Star, MessageCircle, Fan, Tv, Laptop, Refrigerator,
  Snowflake, Lightbulb, Waves,
} from 'lucide-react'

const PHONE = '+2349071459656'
const WHATSAPP = '2348147774836'
const waLink = (message: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`

const services = [
  { number: '01', title: 'Solar installation', text: 'Plan and install a solar setup around the power needs of your home, shop or office.', icon: Sun, featured: true },
  { number: '02', title: 'Solar panel maintenance', text: 'Keep your panels and system in good working condition with maintenance support.', icon: Wrench, featured: true },
  { number: '03', title: 'Solar equipment sales', text: 'Make enquiries about solar equipment and the components you need for your setup.', icon: BatteryCharging, featured: false },
  { number: '04', title: 'Electrical work', text: 'Get in touch about electrical work for residential and business spaces.', icon: PlugZap, featured: false },
]

const reviews = [
  { name: 'Ojukwu Samuel', quote: 'He delivered awesome service installed solar in my 2 house and it has been great so far' },
  { name: 'Chialuka Miracle', quote: "Professional, reliable, and delivers quality work. I'm very satisfied with the service. Highly recommended" },
  { name: 'Ejimonye Cynthia Chisom', quote: 'Quality work he delivered for me yesterday morning' },
]

const faqs = [
  { q: 'What size solar system do I need?', a: 'The right system depends on the appliances you want to use, how long you use them and your preferred backup time. Share your requirements with Ejims Solar Solutions so the team can discuss a suitable option with you.' },
  { q: 'How often should solar panels be cleaned?', a: 'Dust and dirt can build up on panels, especially during harmattan. Cleaning frequency depends on the environment and how quickly the panels get dirty. Ask about an inspection if you notice reduced output.' },
  { q: 'What affects the cost of a solar installation?', a: 'The appliances you want to power, expected usage, system components and installation requirements all affect the cost. A quote can be discussed after your needs are understood.' },
  { q: 'Can solar run my fridge or air conditioner?', a: 'It may be possible, but appliances such as fridges and air conditioners have different power demands. Share the appliance details and usage pattern before choosing a system.' },
  { q: 'How do I get a quote?', a: 'Use the quote builder on this page or message Ejims Solar Solutions directly on WhatsApp. Include your location and the appliances you want to power.' },
]

const applianceOptions = [
  { label: 'Lights', icon: Lightbulb }, { label: 'Fans', icon: Fan }, { label: 'TV', icon: Tv },
  { label: 'Laptop', icon: Laptop }, { label: 'Fridge', icon: Refrigerator }, { label: 'Freezer', icon: Snowflake },
  { label: 'AC', icon: Waves }, { label: 'Pumping machine', icon: Zap },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selected, setSelected] = useState<string[]>([])
  const [property, setProperty] = useState('Home')
  const [name, setName] = useState('')
  const [area, setArea] = useState('')
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const toggleAppliance = (item: string) => {
    setSelected((current) => current.includes(item) ? current.filter((x) => x !== item) : [...current, item])
  }

  const sendQuote = () => {
    const message = `Hello Ejims Solar Solutions, I would like to request a solar quote.\n\nName: ${name || 'Not provided'}\nProperty type: ${property}\nArea: ${area || 'Not provided'}\nAppliances I want to power: ${selected.length ? selected.join(', ') : 'I would like to discuss my needs'}\n\nPlease guide me on the next steps.`
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen overflow-hidden bg-white text-slate-900">
      <header className="absolute inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/75 backdrop-blur-md">
        <div className="site-wrap flex h-[76px] items-center justify-between">
          <a href="#home" className="flex items-center gap-3" aria-label="Ejims Solar Solutions home">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-blue-400/40 bg-blue-500/15 text-amber"><Zap size={22} fill="currentColor" /></span>
            <span className="leading-tight"><span className="block font-heading text-[15px] font-bold tracking-[.16em] text-white">EJIMS</span><span className="text-[9px] font-bold tracking-[.32em] text-slate-300">SOLAR SOLUTIONS</span></span>
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {['Services', 'Maintenance', 'Reviews', 'Contact'].map((item) => <a key={item} className="text-xs font-semibold text-slate-200 transition hover:text-amber" href={`#${item.toLowerCase()}`}>{item}</a>)}
          </nav>
          <div className="hidden md:block"><a className="button button-amber !px-5 !py-3" href={waLink('Hello Ejims Solar Solutions, I would like to request a quote.')}>Request a quote <ArrowRight size={15} /></a></div>
          <button className="grid h-10 w-10 place-items-center text-white md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav id="mobile-navigation" className="border-t border-white/10 bg-navy px-6 py-5 md:hidden">{['Services', 'Maintenance', 'Reviews', 'Contact'].map((item) => <a onClick={() => setMenuOpen(false)} key={item} className="block border-b border-white/10 py-3 text-sm text-white" href={`#${item.toLowerCase()}`}>{item}</a>)}<a className="button button-amber mt-4 w-full" href={waLink('Hello Ejims Solar Solutions, I would like to request a quote.')}>Request a quote <ArrowRight size={15} /></a></nav>}
      </header>

      <main>
        <section id="home" className="hero relative flex min-h-[790px] items-center overflow-hidden bg-navy pt-24 text-white md:min-h-[760px]">
          <div className="hero-grid absolute inset-0" />
          <div className="site-wrap relative z-10 grid items-center gap-5 pb-16 pt-8 md:grid-cols-[1.03fr_.97fr] md:pb-20 md:pt-20">
            <div className="order-2 max-w-[610px] md:order-1">
              <div className="eyebrow mb-6"><span className="h-px w-8 bg-amber" /> POWERING OWERRI & BEYOND</div>
              <h1 className="font-heading text-[clamp(2.65rem,5.2vw,4.8rem)] font-semibold leading-[1.09] tracking-[-.055em]">Solar installation and <span className="text-blue-300">panel maintenance</span> in Owerri.</h1>
              <p className="mt-6 max-w-[510px] text-[15px] leading-8 text-slate-300 md:text-base">Solar, electrical and equipment solutions for homes and businesses. Tell us what you need and let’s talk through the next step.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a className="button button-amber" href={waLink('Hello Ejims Solar Solutions, I would like to get a quote for your solar services.')}><MessageCircle size={17} /> Get a quote on WhatsApp</a>
                <a className="button button-outline" href={`tel:${PHONE}`}><Phone size={16} /> Call 0907 145 9656</a>
              </div>
              <div className="mt-8 flex items-center gap-3 text-sm text-slate-300"><span className="flex gap-1 text-amber">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</span><span><strong className="text-white">5.0 on Google</strong> · 3 reviews</span></div>
            </div>
            <div className="hero-art order-1 mx-auto w-full max-w-[520px] md:order-2 md:max-w-none" aria-label="Ejims Electrical brand logo">
              <img src="/hero.png" alt="Ejims Electrical logo with smart solutions, powering tomorrow tagline" className="mx-auto w-full max-w-[490px] object-contain" />
            </div>
          </div>
          <a href="#services" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-bold uppercase tracking-[.24em] text-slate-400 md:flex">Scroll to explore <ArrowDownRight size={15} /></a>
        </section>

        <section className="border-b border-slate-200 bg-white py-7">
          <div className="site-wrap grid grid-cols-2 gap-5 md:grid-cols-4">
            {[['5.0 / 5', 'Google rating'], ['3 reviews', 'Customer feedback'], ['Owerri', 'Imo State location'], ['7 AM', 'Monday opening']].map(([big, small]) => <div key={small} className="border-l-2 border-blue-600 pl-4"><p className="font-heading text-xl font-bold tracking-tight text-navy">{big}</p><p className="mt-1 text-xs text-slate-500">{small}</p></div>)}
          </div>
        </section>

        <section id="services" className="section-pad bg-[#F5F7FA]">
          <div className="site-wrap">
            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="eyebrow-dark">WHAT WE DO</p><h2 className="section-title mt-4">Power solutions for <span>everyday needs.</span></h2></div><p className="max-w-[390px] text-sm leading-7 text-slate-600">From a new solar installation to keeping an existing system in shape, start with a conversation about what your property needs.</p></div>
            <div className="grid gap-4 md:grid-cols-2">
              {services.map((service) => { const Icon = service.icon; return <article key={service.number} className={`service-card group ${service.featured ? 'service-featured' : ''}`}><div className="flex items-start justify-between"><span className="font-heading text-xs font-bold tracking-[.18em] text-blue-600">/{service.number}</span><span className="icon-tile"><Icon size={22} /></span></div><h3 className="mt-8 font-heading text-2xl font-semibold tracking-tight text-navy">{service.title}</h3><p className="mt-3 max-w-[430px] text-sm leading-7 text-slate-600">{service.text}</p><a href={waLink(`Hello Ejims Solar Solutions, I would like to enquire about ${service.title.toLowerCase()}.`)} className="mt-7 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.1em] text-blue-700">Enquire about this service <ArrowRight size={15} className="transition group-hover:translate-x-1" /></a></article> })}
            </div>
          </div>
        </section>

        <section id="maintenance" className="section-pad bg-navy text-white">
          <div className="site-wrap grid items-center gap-12 md:grid-cols-[.92fr_1.08fr]">
            <div className="relative min-h-[350px] overflow-hidden rounded-[3px] bg-[#102849] p-8 md:min-h-[440px] md:p-10">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-blue-400/20" /><div className="absolute -right-4 -top-4 h-40 w-40 rounded-full border border-blue-400/20" />
              <div className="relative z-10 flex h-full min-h-[280px] flex-col justify-between"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-amber text-navy"><Sun size={29} /></span><div><p className="text-xs font-bold uppercase tracking-[.2em] text-blue-300">KEEP YOUR SYSTEM WORKING WELL</p><p className="mt-3 font-heading text-3xl font-semibold leading-tight md:text-4xl">Dust on panels can reduce the sunlight they receive.</p><p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">Harmattan dust and other dirt can build up on solar panels and reduce the sunlight they receive, which can lower their output. If you notice a change in performance, a maintenance check may help identify what is happening.</p></div></div>
            </div>
            <div><p className="eyebrow">MAINTENANCE SPOTLIGHT</p><h2 className="section-title mt-4 text-white">Noticing a change in your solar backup?</h2><p className="mt-5 text-sm leading-7 text-slate-300">A few signs may mean your system needs attention. Tell us what you have noticed and ask about a maintenance visit.</p><div className="mt-8 grid gap-4 sm:grid-cols-2">{['Shorter backup time', 'Dusty or dirty panels', 'Inverter warning messages', 'Battery draining faster than usual'].map((item) => <div key={item} className="flex items-center gap-3 border-b border-white/10 pb-4 text-sm text-slate-200"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue-500/15 text-blue-300"><Check size={14} /></span>{item}</div>)}</div><a className="button button-amber mt-9" href={waLink('Hello Ejims Solar Solutions, I would like to book a solar panel maintenance visit. Please let me know the next steps.')}><Wrench size={16} /> Book a maintenance visit</a></div>
          </div>
        </section>

        <section id="quote" className="section-pad bg-[#F5F7FA]">
          <div className="site-wrap grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <div className="max-w-md"><p className="eyebrow-dark">LET'S DISCUSS YOUR NEEDS</p><h2 className="section-title mt-4">Start your solar quote.</h2><p className="mt-5 text-sm leading-7 text-slate-600">Tell us a little about the property and what you want to power. We’ll send these details to WhatsApp so the team can follow up with you.</p><div className="mt-8 flex items-start gap-3 rounded-xl border border-blue-100 bg-white p-4"><ClipboardCheck className="mt-1 text-blue-600" size={20} /><p className="text-xs leading-6 text-slate-600">This form does not calculate system sizes or prices. It simply helps you share your requirements.</p></div></div>
            <div className="quote-panel">
              <div><label className="form-label">01 / What do you want to power?</label><div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">{applianceOptions.map(({ label, icon: Icon }) => <button type="button" key={label} onClick={() => toggleAppliance(label)} className={`appliance-option ${selected.includes(label) ? 'appliance-selected' : ''}`} aria-pressed={selected.includes(label)}><Icon size={19} /><span>{label}</span>{selected.includes(label) && <Check size={13} className="ml-auto" />}</button>)}</div></div>
              <div className="mt-8 grid gap-5 sm:grid-cols-2"><div><label className="form-label" htmlFor="property">02 / Property type</label><div className="relative mt-3"><select id="property" value={property} onChange={(e) => setProperty(e.target.value)} className="form-control w-full appearance-none"><option>Home</option><option>Shop</option><option>Office</option></select><ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500" /></div></div><div><label className="form-label" htmlFor="customer-name">03 / Your name</label><input id="customer-name" value={name} onChange={(e) => setName(e.target.value)} className="form-control mt-3 w-full" placeholder="Enter your name" /></div></div>
              <div className="mt-5"><label className="form-label" htmlFor="area">04 / Your area or location</label><input id="area" value={area} onChange={(e) => setArea(e.target.value)} className="form-control mt-3 w-full" placeholder="e.g. Ikenegbu, Owerri" /></div>
              <button type="button" onClick={sendQuote} className="button button-blue mt-7 w-full">Send details on WhatsApp <ArrowRight size={17} /></button>
              <p className="mt-3 text-center text-[11px] text-slate-500">WhatsApp will open with your details ready to send.</p>
            </div>
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="site-wrap"><div className="max-w-xl"><p className="eyebrow-dark">A CLEAR PROCESS</p><h2 className="section-title mt-4">From first message to <span>ongoing care.</span></h2></div><div className="mt-12 grid gap-8 md:grid-cols-4">{[{n:'01',t:'Tell us your needs',d:'Share the appliances, property type and location.'},{n:'02',t:'Discuss your quote',d:'Talk through the requirements and suitable options.'},{n:'03',t:'Plan the installation',d:'Agree on the installation details and next steps.'},{n:'04',t:'Maintain your system',d:'Get in touch when your solar setup needs attention.'}].map((step, i) => <div key={step.n} className="relative border-t border-slate-200 pt-6"><span className="font-heading text-xs font-bold tracking-widest text-blue-600">STEP {step.n}</span><h3 className="mt-5 font-heading text-lg font-semibold text-navy">{step.t}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{step.d}</p>{i < 3 && <ArrowRight className="absolute right-0 top-6 hidden text-slate-300 md:block" size={18} />}</div>)}</div></div>
        </section>

        <section id="reviews" className="section-pad bg-[#F5F7FA]">
          <div className="site-wrap"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow-dark">CUSTOMER FEEDBACK</p><h2 className="section-title mt-4">Trusted by customers.</h2></div><div className="flex items-center gap-4"><div className="font-heading text-5xl font-semibold text-navy">5.0</div><div><div className="flex gap-1 text-amber">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div><p className="mt-1 text-xs text-slate-500">Google rating · 3 reviews</p></div></div></div><div className="mt-10 grid gap-4 md:grid-cols-3">{reviews.map((review) => <article key={review.name} className="review-card"><div className="flex gap-1 text-amber">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div><blockquote className="mt-6 min-h-[112px] text-[15px] leading-7 text-slate-700">“{review.quote}”</blockquote><div className="mt-6 border-t border-slate-100 pt-4"><p className="text-sm font-bold text-navy">{review.name}</p><p className="mt-1 text-[10px] uppercase tracking-[.15em] text-slate-400">Google review</p></div></article>)}</div></div>
        </section>

        <section id="faq" className="section-pad bg-white"><div className="site-wrap grid gap-10 md:grid-cols-[.75fr_1.25fr]"><div><p className="eyebrow-dark">GOOD TO KNOW</p><h2 className="section-title mt-4">Questions before you get started?</h2><p className="mt-5 text-sm leading-7 text-slate-600">Here are a few common questions about solar installation and maintenance.</p><a href={waLink('Hello Ejims Solar Solutions, I have a question about your solar services.')} className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-700">Ask us on WhatsApp <ArrowRight size={16} /></a></div><div className="divide-y divide-slate-200 border-t border-slate-200">{faqs.map((faq, i) => <div key={faq.q} className="py-5"><button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex w-full items-center justify-between gap-4 text-left" aria-expanded={openFaq === i}><span className="font-heading text-sm font-semibold text-navy md:text-base">{faq.q}</span><ChevronDown size={18} className={`shrink-0 text-blue-600 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} /></button>{openFaq === i && <p className="max-w-2xl pt-4 text-sm leading-7 text-slate-600">{faq.a}</p>}</div>)}</div></div></section>

        <section id="contact" className="section-pad bg-navy text-white"><div className="site-wrap"><div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr]"><div><p className="eyebrow">FIND US IN OWERRI</p><h2 className="section-title mt-4 text-white">Let's talk about your power needs.</h2><p className="mt-5 max-w-md text-sm leading-7 text-slate-300">Reach out to discuss solar installation, panel maintenance, equipment or electrical work.</p><div className="mt-9 space-y-6"><div className="flex gap-4"><span className="contact-icon"><MapPin size={19} /></span><div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Visit us</p><p className="mt-1 text-sm leading-6 text-white">Wetheral Rd, Owerri 460001,<br />Imo State, Nigeria</p></div></div><div className="flex gap-4"><span className="contact-icon"><Phone size={19} /></span><div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Call us</p><a href={`tel:${PHONE}`} className="mt-1 block text-sm text-white hover:text-amber">0907 145 9656</a></div></div><div className="flex gap-4"><span className="contact-icon"><Clock3 size={19} /></span><div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Opening information</p><p className="mt-1 text-sm text-white">Opens 7:00 AM on Mondays</p></div></div></div><a href="https://www.google.com/maps/dir/?api=1&destination=F2JR%2B53+Owerri" target="_blank" rel="noreferrer" className="button button-outline mt-9">Get directions <ArrowRight size={16} /></a></div><div className="map-frame"><iframe title="Map showing Ejims Solar Solutions area on Wetheral Road, Owerri" src="https://www.google.com/maps?q=F2JR%2B53+Owerri&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><div className="map-caption"><span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-700"><MapPin size={19} /></span><div><p className="text-sm font-bold text-navy">Ejims Solar Solutions</p><p className="mt-1 text-xs text-slate-500">Wetheral Road, Owerri, Imo State</p></div></div></div></div></div></section>

        <section className="bg-blue-700 py-16 text-white"><div className="site-wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-blue-100">SMART SOLUTIONS, POWERING TOMORROW</p><h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold tracking-tight md:text-4xl">Ready to discuss a solar solution for your property?</h2></div><a className="button button-amber shrink-0" href={waLink('Hello Ejims Solar Solutions, I would like to discuss a solar solution for my property.')}>Request a quote <ArrowRight size={16} /></a></div></section>
      </main>

      <footer className="bg-[#040D1B] py-10 text-white"><div className="site-wrap flex flex-col justify-between gap-8 md:flex-row md:items-center"><a href="#home" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600/20 text-amber"><Zap size={21} /></span><span><span className="block font-heading text-sm font-bold tracking-[.16em]">EJIMS</span><span className="text-[9px] tracking-[.3em] text-slate-400">SOLAR SOLUTIONS</span></span></a><p className="max-w-sm text-xs leading-6 text-slate-400">Solar installation, panel maintenance, equipment sales and electrical services in Owerri, Imo State.</p><div className="flex flex-wrap gap-5 text-xs text-slate-300"><a href="#services" className="hover:text-amber">Services</a><a href="#reviews" className="hover:text-amber">Reviews</a><a href="#contact" className="hover:text-amber">Contact</a><a href={`tel:${PHONE}`} className="hover:text-amber">Call us</a></div></div><div className="site-wrap mt-8 border-t border-white/10 pt-5 text-[10px] text-slate-500">© {new Date().getFullYear()} Ejims Solar Solutions. All rights reserved.</div></footer>

      <div className="mobile-sticky-cta md:hidden"><a href={`tel:${PHONE}`}><Phone size={17} /> Call</a><a href={waLink('Hello Ejims Solar Solutions, I would like to request a quote.')}><MessageCircle size={17} /> WhatsApp quote</a></div>
    </div>
  )
}

export default App
