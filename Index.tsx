import { useState } from "react";
import heroIllustration from "@/assets/hero-illustration.png";
import showcaseIllustration from "@/assets/showcase-illustration.png";
import spotWave from "@/assets/spot-wave.png";
import bestwaveLogo from "@/assets/bestwave-logo.png";
import sushiroLogo from "@/assets/sushiro-logo.webp";
import awardIllustration from "@/assets/award-illustration.png";
import hawkerIllustration from "@/assets/hawker-illustration.png";

const services = [
  { title: "Dishwashing Operations", body: "Steady, disciplined manpower for restaurants, kitchens, and high-volume food service environments.", color: "bg-accent" },
  { title: "Commercial Cleaning", body: "Professional cleaning for retail, offices, hawker units, food courts, shopfronts, and common areas.", color: "bg-sage" },
  { title: "Project-Based Teams", body: "Extra manpower for launches, deep cleans, transitions, one-off projects, and urgent operational needs.", color: "bg-mustard" },
  { title: "Reliable Crew Deployment", body: "We focus on accountability, punctuality, supervision, and crews that scale with your requirements.", color: "bg-sage" },
  { title: "Food-Service Support", body: "Back-of-house cleaning support for operators who need clean stations, fast turnover, and smooth service flow.", color: "bg-mustard" },
  { title: "Standards & Supervision", body: "Clear scopes, consistent checks, and practical site routines that make cleaning dependable day after day.", color: "bg-accent" },
];

const clients = [
  { name: "Sushiro", note: "Dishwashing support" },
  { name: "79 Circuit Rd", note: "Tabletop cleaning & dishwashing support" },
  { name: "89 Circuit Rd", note: "Tabletop cleaning" },
  { name: "49 Sims", note: "Tabletop cleaning" },
  { name: "29 Bendemeer Rd", note: "Tabletop cleaning & dishwashing support" },
];

const steps = [
  { n: "01", title: "Understand the site", body: "We clarify operating hours, traffic patterns, hygiene needs, manpower requirements, and expected outcomes." },
  { n: "02", title: "Deploy the right crew", body: "We match the job with cleaners who understand the environment — dishwashing, commercial cleaning, or project clean." },
  { n: "03", title: "Supervise and improve", body: "We keep routines practical, monitor standards, and adjust quickly as your site grows or changes." },
  { n: "04", title: "Rise to the next task", body: "When your business needs more support, we step up with scalable manpower and a problem-solving mindset." },
];

const moreInsights = [
  { tag: "Hygiene", color: "bg-sage", title: "What food-grade cleaning really means in a Singapore kitchen", body: "SFA-compliant routines, dishwashing temperatures, and the small habits that separate a clean kitchen from a passing inspection." },
  { tag: "Manpower", color: "bg-accent text-accent-foreground", title: "Why supervision is the missing layer in most cleaning contracts", body: "Crews succeed or fail on the routines around them. How on-site supervision keeps hawker units consistently clean." },
  { tag: "Sustainability", color: "bg-mustard", title: "Greener cleaning: chemicals, water use, and waste in commercial spaces", body: "Singapore operators are moving towards lower-impact detergents and smarter water routines." },
  { tag: "Operations", color: "bg-sage", title: "Designing dishwashing flow for high-volume restaurants", body: "Station layout, crew rotation, and turnover targets that keep service running through peak hours." },
  { tag: "Compliance", color: "bg-mustard", title: "NEA Cleaning Business Licence: what operators need to know", body: "Licensing, declared cleaners, and the audit points that surface during NEA renewal cycles." },
  { tag: "Hawker", color: "bg-accent text-accent-foreground", title: "Inside a hawker centre tabletop cleaning shift", body: "What a typical Best Wave shift looks like, from opening checks to closing wipe-downs." },
  { tag: "Training", color: "bg-sage", title: "From WSQ classroom to live site: bridging the gap", body: "How we onboard new cleaners after WSQ certification so standards translate to real environments." },
  { tag: "Safety", color: "bg-mustard", title: "Slip, chemical, and lifting risks in commercial cleaning", body: "Practical site-level controls that keep crews safe across kitchens, retail, and common areas." },
];

const Index = () => {
  const [showFull, setShowFull] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b-2 border-primary bg-background/85 backdrop-blur">
        <nav className="container flex items-center justify-between py-4">
          <a href="#" className="flex items-center gap-3">
            <img src={bestwaveLogo} alt="Best Wave Cleaning logo" width={44} height={44} className="h-11 w-11 object-contain" />
            <div className="leading-tight">
              <div className="font-display text-lg font-extrabold tracking-tight">Best Wave</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-bold">Cleaning · Singapore</div>
            </div>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <a href="#services" className="hover:text-accent transition">Services</a>
            <a href="#clients" className="hover:text-accent transition">Clients</a>
            <a href="#process" className="hover:text-accent transition">How We Work</a>
            <a href="#insights" className="hover:text-accent transition">Insights</a>
            <a href="https://wa.me/6592991252" target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] px-5 py-2.5 text-white hover:bg-[#1ebe5d] transition">
              WhatsApp Us
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Decorative shapes */}
        <div aria-hidden className="absolute -left-20 top-32 h-64 w-64 rounded-full bg-sage/40 blur-2xl" />
        <div aria-hidden className="absolute right-10 top-10 h-40 w-40 rounded-full bg-mustard/50 blur-2xl" />

        <div className="container relative grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-20 py-16 lg:py-24 items-center">
          <div>
            <div className="inline-flex items-center gap-2 border-2 border-primary bg-paper px-3 py-1.5 text-xs font-bold uppercase tracking-widest mb-8">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              A Singapore commercial crew
            </div>
            <h1 className="font-display text-[clamp(3rem,8vw,6rem)] font-extrabold leading-[0.95] mb-8">
              Cleaners,<br />
              <span className="italic text-accent">at the ready</span><br />
              for the next<br />
              <span className="underline-coral">challenge.</span>
            </h1>
            <p className="font-display text-2xl italic text-muted-foreground mb-6" lang="zh">清洁团队，随时待命，迎接下一个挑战。</p>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed">
              Best Wave Cleaning Services Pte Ltd supports restaurants, dishwashing operations, food courts, offices, industrial sites and high-traffic commercial spaces across Singapore.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <a href="https://wa.me/6592991252" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-7 py-4 font-bold ink-shadow hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all">
                WhatsApp Us →
              </a>
              <a href="#services" className="inline-flex items-center gap-2 bg-paper border-2 border-primary px-7 py-4 font-bold hover:bg-mustard transition">
                View Services
              </a>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-muted-foreground">
              {["Trained crews", "Commercial sites", "Dishwashing support", "Flexible deployment"].map(t => (
                <span key={t} className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />{t}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-mustard/60 rotate-2 rounded-sm" aria-hidden />
            <div className="absolute -inset-4 bg-sage/60 -rotate-2 rounded-sm translate-x-3 translate-y-3" aria-hidden />
            <div className="relative bg-paper border-2 border-primary p-3 ink-shadow">
              <img
                src={heroIllustration}
                alt="Illustrated portrait of a Best Wave cleaning crew standing in front of Singapore commercial buildings"
                width={1280}
                height={1280}
                className="w-full h-auto block"
              />
              <div className="absolute right-6 bottom-6 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-3 py-2">
                24/7 Ready Crew
              </div>
            </div>
            <div className="absolute -top-6 -left-6 bg-accent text-accent-foreground border-2 border-primary px-4 py-2 font-display italic text-lg rotate-[-6deg] animate-wiggle">
              Est. Singapore
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="border-y-2 border-primary bg-primary text-primary-foreground py-4 overflow-hidden">
          <div className="flex gap-12 whitespace-nowrap font-display italic text-2xl md:text-3xl animate-[float_8s_ease-in-out_infinite]">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex gap-12 shrink-0">
                <span>Restaurants</span><span className="text-accent">✦</span>
                <span>Hawker Centres</span><span className="text-mustard">✦</span>
                <span>Offices</span><span className="text-sage">✦</span>
                <span>Industrial Sites</span><span className="text-accent">✦</span>
                <span>Food Courts</span><span className="text-mustard">✦</span>
                <span>Dishwashing</span><span className="text-sage">✦</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24">
        <div className="container">
          <div className="max-w-2xl mb-16">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4">— What We Do</div>
            <h2 className="font-display text-5xl md:text-6xl font-extrabold leading-tight mb-3">
              Cleaning support for businesses that <span className="italic">cannot afford downtime.</span>
            </h2>
            <p className="font-display text-xl text-muted-foreground italic mb-5" lang="zh">为不容停工的企业，提供专业清洁支援。</p>
            <p className="text-lg text-muted-foreground">
              From daily commercial cleaning to back-of-house dishwashing teams, we deploy dependable crews who understand busy operating environments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <article
                key={s.title}
                className="group relative bg-card border-2 border-primary p-7 ink-shadow hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className={`h-14 w-14 ${s.color} border-2 border-primary flex items-center justify-center font-display font-extrabold text-2xl text-primary`}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span className="font-display italic text-muted-foreground text-sm">/ service</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold mb-3 leading-snug">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dishwashing Highlight */}
      <section id="dishwashing" className="py-24 bg-paper relative overflow-hidden border-y-2 border-primary">
        <div aria-hidden className="absolute -top-24 right-10 h-72 w-72 rounded-full bg-mustard/40 blur-3xl" />
        <div aria-hidden className="absolute -bottom-24 -left-10 h-80 w-80 rounded-full bg-sage/30 blur-3xl" />

        <div className="container relative">
          <div className="max-w-3xl mb-14">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4">— Featured Service</div>
            <h2 className="font-display text-5xl md:text-6xl font-extrabold leading-tight mb-3">
              Dishwashing, <span className="italic text-accent">done right</span> — on-site or off-site.
            </h2>
            <p className="font-display text-xl italic text-muted-foreground" lang="zh">现场或外送洗碗服务，专业可靠。</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* On-site */}
            <article className="relative bg-primary text-primary-foreground border-2 border-primary p-8 md:p-10 ink-shadow">
              <div className="flex items-start justify-between mb-6">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-mustard">On-Site Dishwashing</div>
                <span className="font-display italic text-primary-foreground/60 text-sm">/ 01</span>
              </div>
              <div className="font-display font-extrabold leading-none mb-2">
                <span className="text-xl align-top mr-1">from</span>
                <span className="text-7xl md:text-8xl text-mustard">$3,000</span>
              </div>
              <div className="font-display italic text-primary-foreground/75 mb-7">per month</div>
              <p className="text-primary-foreground/85 leading-relaxed mb-7">
                A dedicated dishwasher embedded in your kitchen — keeping stations clear, plates moving, and service flowing through every rush.
              </p>
              <ul className="space-y-3 text-primary-foreground/90">
                <li className="flex gap-3"><span className="text-mustard font-extrabold">✦</span>Guaranteed replacement for MC days</li>
                <li className="flex gap-3"><span className="text-mustard font-extrabold">✦</span>No off days — coverage every operating day</li>
                <li className="flex gap-3"><span className="text-mustard font-extrabold">✦</span>Trained, supervised, accountable crew</li>
              </ul>
            </article>

            {/* Off-site */}
            <article className="relative bg-card border-2 border-primary p-8 md:p-10 ink-shadow">
              <div className="flex items-start justify-between mb-6">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Off-Site Dishwashing</div>
                <span className="font-display italic text-muted-foreground text-sm">/ 02</span>
              </div>
              <div className="font-display font-extrabold leading-none mb-2 text-primary">
                <span className="text-xl align-top mr-1">from</span>
                <span className="text-7xl md:text-8xl text-accent">$600</span>
              </div>
              <div className="font-display italic text-muted-foreground mb-7">per month</div>
              <p className="text-muted-foreground leading-relaxed mb-7">
                Send your wares out — we collect, wash, sanitise, and return them spotless. Lower overhead, no in-house manpower headaches.
              </p>
              <ul className="space-y-3 text-foreground/90">
                <li className="flex gap-3"><span className="text-accent font-extrabold">✦</span>Pickup &amp; return handled by our team</li>
                <li className="flex gap-3"><span className="text-accent font-extrabold">✦</span>Commercial-grade wash &amp; sanitisation</li>
                <li className="flex gap-3"><span className="text-accent font-extrabold">✦</span>Flexible volumes — scale up when busy</li>
              </ul>
            </article>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="https://wa.me/6592991252" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-white font-semibold hover:bg-[#1ebe5d] transition">
              WhatsApp Us →
            </a>
            <span className="text-sm text-muted-foreground">Custom pricing available for multi-site operators.</span>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section id="clients" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div aria-hidden className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-accent/30 blur-3xl" />
        <div aria-hidden className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-sage/20 blur-3xl" />
        <div className="container relative">
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 items-end mb-14">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-mustard mb-4">— Selected Sites</div>
              <h2 className="font-display text-5xl md:text-6xl font-extrabold leading-tight mb-3">
                Trusted across <span className="italic text-mustard">active</span> Singapore locations.
              </h2>
              <p className="font-display text-xl italic text-primary-foreground/70" lang="zh">深受新加坡各繁忙地点信赖。</p>
            </div>
            <p className="text-lg text-primary-foreground/75 lg:pb-2">
              Our experience includes dishwashing and cleaning support across restaurants, hawker and food-service sites, and commercial addresses around the island.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {clients.map((c, i) => (
              <div
                key={c.name}
                className="group relative bg-primary-foreground/5 border border-primary-foreground/30 p-6 min-h-[160px] flex flex-col justify-between hover:bg-accent hover:border-accent transition-all"
              >
                {c.name === "Sushiro" && (
                  <img
                    src={sushiroLogo}
                    alt="Sushiro logo"
                    className="absolute top-3 right-3 h-10 w-10 rounded-sm bg-paper p-1 border border-primary-foreground/40"
                  />
                )}
                <div className="font-display text-3xl font-extrabold leading-[0.95]">
                  {c.name}
                </div>
                <div className="flex items-end justify-between mt-6">
                  <span className="text-xs uppercase tracking-widest text-primary-foreground/70 group-hover:text-primary-foreground">{c.note}</span>
                  <span className="font-display italic text-primary-foreground/40 group-hover:text-primary-foreground">0{i + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Purpose — Hawkers */}
      <section id="purpose" className="py-24 relative overflow-hidden">
        <div aria-hidden className="absolute -right-20 top-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div aria-hidden className="absolute -left-10 bottom-10 h-72 w-72 rounded-full bg-mustard/30 blur-3xl" />
        <div className="container relative grid lg:grid-cols-[1.05fr_1fr] gap-16 items-center">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4">— Our Purpose</div>
            <h2 className="font-display text-5xl md:text-6xl font-extrabold leading-[0.95] mb-3">
              We are passionate about <span className="italic text-accent">Singapore hawkers.</span>
            </h2>
            <p className="font-display text-xl italic text-muted-foreground mb-6" lang="zh">我们用心服务新加坡小贩中心。</p>
            <p className="text-lg text-muted-foreground mb-5 leading-relaxed">
              Hawker centres are the heartbeat of Singapore — and the people running those stalls work some of the longest, hardest hours in the country. We see our work as part of theirs.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              A cleaner hawker centre means a better experience for customers. A better experience means more visits, more orders, more business for hawkers. That chain matters to us, and it&rsquo;s what gets our crews out the door every day.
            </p>
            <div className="bg-primary text-primary-foreground border-2 border-primary p-6 ink-shadow">
              <div className="text-xs uppercase tracking-[0.2em] text-mustard font-bold mb-2">Our goal</div>
              <p className="font-display text-2xl md:text-3xl font-extrabold leading-snug">
                Every site we work on should be the <span className="italic text-mustard">cleanest hawker centre in Singapore.</span>
              </p>
            </div>
            <div className="mt-8 grid sm:grid-cols-3 gap-3">
              {[
                { n: "01", t: "Cleaner tables" },
                { n: "02", t: "Happier customers" },
                { n: "03", t: "Better business" },
              ].map((s) => (
                <div key={s.n} className="bg-card border-2 border-primary p-4">
                  <div className="font-display italic text-accent text-2xl font-extrabold leading-none">{s.n}</div>
                  <div className="text-sm font-bold uppercase tracking-widest mt-2">{s.t}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 bg-accent/60 -rotate-2" aria-hidden />
            <div className="relative bg-paper border-2 border-primary p-3 ink-shadow">
              <img
                src={hawkerIllustration}
                alt="Editorial illustration of a busy Singapore hawker centre at golden hour with a Best Wave cleaner wiping a spotless table"
                width={1024}
                height={1024}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-mustard text-primary border-2 border-primary px-4 py-2 font-display italic text-lg rotate-[-4deg] animate-wiggle">
              For the hawkers
            </div>
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section id="recognition" className="py-24 bg-paper">
        <div className="container grid lg:grid-cols-[1fr_1.1fr] gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-3 bg-sage/70 rotate-2" aria-hidden />
            <div className="relative bg-paper border-2 border-primary p-3 ink-shadow">
              <img
                src={awardIllustration}
                alt="Editorial illustration of a crystal appreciation plaque awarded to Best Wave Cleaning Service Pte Ltd by Sims Place / Drive Stallholders and Shop Owners Association"
                width={1024}
                height={1024}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
            <div className="absolute -top-5 -right-5 bg-mustard text-primary border-2 border-primary px-4 py-2 font-display italic text-lg rotate-[4deg] animate-wiggle">
              1976 — 2026
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4">— Recognition</div>
            <h2 className="font-display text-5xl md:text-6xl font-extrabold leading-tight mb-3">
              Honoured for <span className="italic">50 years</span> of community heritage.
            </h2>
            <p className="font-display text-xl italic text-muted-foreground mb-6" lang="zh">荣获五十年社区传承的肯定。</p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Best Wave Cleaning Service Pte Ltd was presented with a token of appreciation by the
              <span className="font-semibold text-foreground"> Sims Place / Drive Stallholders and Shop Owners Association</span> in
              recognition of our support and contribution towards their 50 Years of Heritage milestone.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-card border-2 border-primary p-5 ink-shadow">
                <div className="text-xs uppercase tracking-widest font-bold text-accent mb-1">Presented by</div>
                <div className="font-display text-xl font-extrabold leading-tight">Sims Place / Drive Stallholders &amp; Shop Owners Association</div>
              </div>
              <div className="bg-mustard border-2 border-primary p-5">
                <div className="text-xs uppercase tracking-widest font-bold mb-1">In recognition of</div>
                <div className="font-display text-xl font-extrabold leading-tight">Support &amp; contribution to 50 Years of Heritage</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process + showcase */}
      <section id="process" className="py-24">
        <div className="container grid lg:grid-cols-[1fr_1.1fr] gap-16 items-start">
          <div className="lg:sticky lg:top-28">
            <div className="relative">
              <div className="absolute -inset-3 bg-accent/70 -rotate-2" aria-hidden />
              <div className="relative bg-paper border-2 border-primary p-3 ink-shadow">
                <img
                  src={showcaseIllustration}
                  alt="Editorial illustration of a Best Wave dishwashing crew at work in a Singapore restaurant kitchen"
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="w-full h-auto block"
                />
              </div>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3 text-center">
              {[{n:"12+",l:"Active sites"},{n:"24/7",l:"Crew ready"},{n:"100%",l:"Singapore"}].map(s => (
                <div key={s.l} className="bg-mustard border-2 border-primary p-4">
                  <div className="font-display text-3xl font-extrabold">{s.n}</div>
                  <div className="text-xs uppercase tracking-widest font-bold mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4">— How We Work</div>
            <h2 className="font-display text-5xl md:text-6xl font-extrabold leading-tight mb-3">
              Clear scope. Reliable crew. <span className="italic">Clean handover.</span>
            </h2>
            <p className="font-display text-xl italic text-muted-foreground mb-5" lang="zh">范围清晰，团队可靠，交付干净。</p>
            <p className="text-lg text-muted-foreground mb-10">
              We are ambitious and ready to rise to the task of your next cleaning project.
            </p>

            <ol className="space-y-5">
              {steps.map((s) => (
                <li key={s.n} className="grid grid-cols-[auto_1fr] gap-6 bg-card border-2 border-primary p-6 ink-shadow">
                  <div className="font-display text-5xl font-extrabold italic text-accent leading-none">{s.n}</div>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold mb-2">{s.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Insights / Articles */}
      <section id="insights" className="py-24 bg-paper border-y-2 border-primary">
        <div className="container">
          <div className="max-w-3xl mb-14">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4">— Industry Insights</div>
            <h2 className="font-display text-5xl md:text-6xl font-extrabold leading-tight mb-3">
              Notes from the <span className="italic">cleaning floor.</span>
            </h2>
            <p className="font-display text-xl italic text-muted-foreground" lang="zh">来自清洁一线的观察。</p>
          </div>

          <div className="grid gap-6">
            {/* Featured article — expandable */}
            <article className="bg-card border-2 border-primary ink-shadow overflow-hidden">
              <div className="p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <div className="inline-block bg-mustard border-2 border-primary px-3 py-1 text-xs font-bold uppercase tracking-widest">
                    Workforce Standards
                  </div>
                  <div className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Featured · 6 min read</div>
                </div>
                <h3 className="font-display text-3xl md:text-4xl font-extrabold leading-tight mb-4 max-w-3xl">
                  Understanding the levels of cleaner certification in Singapore
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6 max-w-3xl">
                  Singapore's cleaning industry is regulated through the NEA Cleaning Business Licence and the
                  Progressive Wage Model (PWM). Every cleaner must complete WSQ Environmental Cleaning training,
                  with progression tiers tied to skills, supervision responsibility, and wages.
                </p>

                {showFull && (
                  <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 border-t-2 border-primary pt-8 mt-2 animate-in fade-in">
                    <div>
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        At Best Wave, we deploy crews matched to the right tier — so kitchens, hawker units, and
                        commercial sites get cleaners trained for the specific environment. The Progressive Wage
                        Model ties each tier to a minimum monthly wage that is reviewed annually by the Tripartite
                        Cluster for Cleaners.
                      </p>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        For operators, this means the cleaner standing on your site has measurable training behind
                        them — and a clear path to progress into multi-skilled or supervisory roles.
                      </p>
                      <div className="grid sm:grid-cols-2 gap-3 text-sm">
                        <div className="border-2 border-primary p-3 bg-paper">
                          <div className="font-bold">Regulator</div>
                          <div className="text-muted-foreground">NEA &amp; SkillsFuture Singapore</div>
                        </div>
                        <div className="border-2 border-primary p-3 bg-paper">
                          <div className="font-bold">Framework</div>
                          <div className="text-muted-foreground">WSQ + Progressive Wage Model</div>
                        </div>
                      </div>
                    </div>

                    {/* Diagram */}
                    <div className="bg-paper border-2 border-primary p-6 md:p-8">
                      <div className="text-xs font-bold uppercase tracking-widest text-accent mb-6">Certification Ladder</div>
                      <ol className="space-y-3">
                        {[
                          { tier: "Tier 1", title: "Cleaner", body: "WSQ Environmental Cleaning — core modules. Entry-level site work.", w: "w-1/4" },
                          { tier: "Tier 2", title: "Senior / Multi-skilled Cleaner", body: "Additional WSQ modules across multiple cleaning environments.", w: "w-2/4" },
                          { tier: "Tier 3", title: "Cleaning Supervisor", body: "WSQ Higher Certificate. Leads crews, manages routines and checks.", w: "w-3/4" },
                          { tier: "Tier 4", title: "Cleaning Supervisor (Advanced)", body: "Diploma-level WSQ. Site management, quality systems, training.", w: "w-full" },
                        ].map((t) => (
                          <li key={t.tier} className="border-2 border-primary bg-card">
                            <div className={`${t.w} bg-accent h-2 border-r-2 border-primary`} aria-hidden />
                            <div className="p-4">
                              <div className="flex items-baseline gap-3 mb-1">
                                <span className="font-display text-lg font-extrabold italic text-accent">{t.tier}</span>
                                <span className="font-display text-lg font-extrabold">{t.title}</span>
                              </div>
                              <p className="text-sm text-muted-foreground leading-snug">{t.body}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                      <p className="text-xs text-muted-foreground mt-5 italic">
                        Progression is tied to WSQ training hours and Progressive Wage Model wage tiers set annually.
                      </p>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setShowFull((v) => !v)}
                  className="mt-6 inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 font-bold text-sm border-2 border-primary hover:bg-accent hover:text-accent-foreground transition"
                  aria-expanded={showFull}
                >
                  {showFull ? "Collapse article ↑" : "Read full article ↓"}
                </button>
              </div>
            </article>

            {/* More insights — horizontally scrollable placeholder row */}
            <div>
              <div className="flex items-end justify-between mb-4">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">More insights</div>
                <div className="text-xs text-muted-foreground italic hidden md:block">Scroll →</div>
              </div>
              <div className="-mx-4 px-4 overflow-x-auto pb-4">
                <ul className="flex gap-5 snap-x snap-mandatory">
                  {moreInsights.map((a) => (
                    <li
                      key={a.title}
                      className="snap-start shrink-0 w-[18rem] md:w-[22rem] bg-card border-2 border-primary p-6 ink-shadow flex flex-col"
                    >
                      <div className={`inline-block self-start ${a.color} border-2 border-primary px-3 py-1 text-xs font-bold uppercase tracking-widest mb-4`}>
                        {a.tag}
                      </div>
                      <h4 className="font-display text-xl font-extrabold leading-tight mb-3">{a.title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-5">{a.body}</p>
                      <div className="mt-auto text-xs uppercase tracking-widest font-bold text-accent">Coming soon →</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA */}
      <section id="contact" className="pb-24 pt-24">

        <div className="container">
          <div className="relative bg-accent text-accent-foreground border-2 border-primary p-10 md:p-16 ink-shadow overflow-hidden">
            <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-mustard/60" />
            <div aria-hidden className="absolute -left-10 -bottom-10 h-48 w-48 rounded-full bg-sage/50" />
            <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] mb-4 text-accent-foreground/80">— Ready for your next project</div>
                <h2 className="font-display text-5xl md:text-6xl font-extrabold leading-[0.95] mb-3">
                  Let Best Wave handle the <span className="italic">cleaning workload.</span>
                </h2>
                <p className="font-display text-xl italic mb-6 text-accent-foreground/80" lang="zh">清洁工作，交给 Best Wave。</p>
                <p className="text-lg max-w-xl text-accent-foreground/90">
                  Tell us about your business, site, operating hours, and cleaning requirements. We'll propose a practical crew setup for your next project in Singapore.
                </p>
              </div>
              <div className="flex lg:justify-end">
                <a
                  href="https://wa.me/6592991252"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-5 font-bold text-lg border-2 border-primary hover:bg-[#1ebe5d] transition"
                >
                  WhatsApp Us →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container grid md:grid-cols-[1.2fr_1fr_auto] gap-8 items-start">
          <div className="flex items-start gap-3">
            <img src={bestwaveLogo} alt="Best Wave Cleaning logo" width={44} height={44} className="h-11 w-11 object-contain" />
            <div>
              <div className="font-display text-xl font-extrabold">Best Wave Cleaning Service Pte. Ltd.</div>
              <div className="text-primary-foreground/70 text-sm mt-1">Professional commercial cleaning crews in Singapore.</div>
              <div className="text-primary-foreground/60 text-xs mt-2">UEN: 201837573R</div>
            </div>
          </div>
          <div className="text-sm text-primary-foreground/70">
            <div className="text-xs uppercase tracking-widest font-bold text-mustard mb-2">Services</div>
            Dishwashing · Commercial Cleaning · Project Teams · Site Support
          </div>
          <div className="text-xs uppercase tracking-widest text-primary-foreground/60">
            © {new Date().getFullYear()} Best Wave
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
