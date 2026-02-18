"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  ArrowRight, Check, Menu, X, ChevronRight,
  MapPin, Clock, Users, Star, TrendingUp,
  Zap, BarChart3, Mail, Ticket, Search,
  Smartphone, Calendar, Network, Shield,
  Play, MoveRight
} from "lucide-react";

/* ─── DATA ─────────────────────────────────────────────── */
const NAV = ["Features", "Events", "Pricing", "About"];

const EVENTS = [
  {
    title: "AI & Future Summit",
    date: "Oct 3, 2024", location: "Seattle, WA",
    price: "$99", tag: "Technology", seats: 150,
    accent: "from-violet-600 to-indigo-600",
    light: "bg-violet-500/10 text-violet-300 border-violet-500/20",
  },
  {
    title: "Global Designers Meetup",
    date: "Sep 12, 2024", location: "Austin, TX",
    price: "$25", tag: "Design", seats: 60,
    accent: "from-rose-500 to-pink-600",
    light: "bg-rose-500/10 text-rose-300 border-rose-500/20",
  },
  {
    title: "Product Launch Workshop",
    date: "Aug 5, 2024", location: "Remote",
    price: "Free", tag: "Workshop", seats: 200,
    accent: "from-emerald-500 to-teal-600",
    light: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  },
  {
    title: "Annual Marketing Summit",
    date: "Jul 22, 2024", location: "New York, NY",
    price: "$79", tag: "Marketing", seats: 80,
    accent: "from-amber-500 to-orange-600",
    light: "bg-amber-500/10 text-amber-300 border-amber-500/20",
  },
];

const ORGANIZER_FEATURES = [
  {
    icon: Zap,
    title: "Launch in minutes",
    desc: "Build a fully branded event page with ticketing, registration forms, and custom questions — no code required.",
    stat: "5 min avg setup",
  },
  {
    icon: BarChart3,
    title: "Live analytics dashboard",
    desc: "Watch registrations roll in with real-time revenue tracking, source attribution, and conversion funnels.",
    stat: "Real-time data",
  },
  {
    icon: Mail,
    title: "Smart email automation",
    desc: "Confirmation, reminder, and post-event emails fire automatically. Personalized, on-brand, and zero effort.",
    stat: "3x higher attendance",
  },
  {
    icon: Ticket,
    title: "Flexible ticketing",
    desc: "Free, paid, tiered, early-bird, group discounts — handle any ticket type with built-in promo code support.",
    stat: "15+ ticket types",
  },
];

const ATTENDEE_FEATURES = [
  {
    icon: Search,
    title: "Discover what's happening",
    desc: "Curated events near you or online. Filter by category, price, date, and interest tags.",
    stat: "500+ events live",
  },
  {
    icon: Smartphone,
    title: "Mobile-first tickets",
    desc: "Your tickets live in your phone. QR check-in takes seconds — no printing, no hassle.",
    stat: "1-tap check-in",
  },
  {
    icon: Calendar,
    title: "Never miss an event",
    desc: "Save to calendar, get smart reminders, and track your upcoming lineup all in one place.",
    stat: "Zero no-shows",
  },
  {
    icon: Network,
    title: "Connect before you arrive",
    desc: "See who's attending, send connection requests, and walk in already knowing people.",
    stat: "2x more connections",
  },
];

const TESTIMONIALS = [
  {
    name: "Sarah K.", role: "Event Organizer", company: "TechConf Inc.",
    quote: "We sold out our 300-person conference in 3 days. The analytics alone are worth it.",
    rating: 5, color: "from-violet-600/20 to-indigo-600/10",
  },
  {
    name: "Marcus T.", role: "Tech Meetup Host", company: "DevMeet",
    quote: "Went from spreadsheets to a polished event page in one afternoon. My attendees noticed.",
    rating: 5, color: "from-cyan-600/20 to-blue-600/10",
  },
  {
    name: "Priya M.", role: "Regular Attendee", company: "Freelance Designer",
    quote: "I've found events I never would have discovered otherwise. It's completely changed my network.",
    rating: 5, color: "from-rose-600/20 to-pink-600/10",
  },
];

const PLANS = [
  {
    name: "Starter", price: "Free", period: "",
    desc: "Get started with no commitment",
    features: ["Up to 50 attendees", "1 active event", "Basic analytics", "Email support"],
    cta: "Get Started Free", highlight: false,
  },
  {
    name: "Pro", price: "$29", period: "/mo",
    desc: "Everything you need to grow",
    features: ["Unlimited attendees", "Unlimited events", "Advanced analytics", "Custom branding", "Priority support", "Promo codes & discounts"],
    cta: "Start Free Trial", highlight: true,
  },
  {
    name: "Enterprise", price: "Custom", period: "",
    desc: "For teams and large organizations",
    features: ["Everything in Pro", "Dedicated account manager", "Custom integrations", "SLA guarantee", "SSO & team roles"],
    cta: "Contact Sales", highlight: false,
  },
];

/* ─── HOOK ─────────────────────────────────────────────── */
function useCountUp(target :number, duration:number = 2200) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(ease * target));
      if (progress < 1) raf = requestAnimationFrame(animate);
      else setCount(target);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return count;
}

/* ─── COMPONENT ─────────────────────────────────────────── */
export default function LandingPage() {
  const [tab, setTab] = useState("organizer");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [registered, setRegistered] = useState<number[]>([]);

  const eventsCount = useCountUp(500);
  const attendeesCount = useCountUp(12000);
  const citiesCount = useCountUp(80);
  const satisfactionCount = useCountUp(98);

  const features = tab === "organizer" ? ORGANIZER_FEATURES : ATTENDEE_FEATURES;

  return (
    <div className="bg-[#07080f] text-white min-h-screen overflow-x-hidden"
      style={{ fontFamily: "'Sora','DM Sans',system-ui,sans-serif" }}>

      {/* ── AMBIENT BG ── */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-700/[0.12] rounded-full blur-[140px]" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-cyan-600/[0.07] rounded-full blur-[100px]" />
        <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] bg-violet-600/[0.07] rounded-full blur-[100px]" />
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }} />
      </div>

      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.05] bg-[#07080f]/75 backdrop-blur-2xl">
        <div className="w-full px-8 py-4 flex items-center justify-between max-w-screen-2xl mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-cyan-400 rounded-xl" />
              <div className="absolute inset-[2px] bg-[#07080f] rounded-[9px] flex items-center justify-center">
                <div className="w-3 h-3 bg-gradient-to-br from-indigo-400 to-cyan-400 rounded-sm" />
              </div>
            </div>
            <span className="font-black text-base tracking-tight">Eventify</span>
          </div>

          {/* Links */}
          <div className="hidden md:flex items-center gap-10">
            {NAV.map(l => (
              <a key={l} href="#" className="text-sm text-slate-400 hover:text-white transition-colors font-medium tracking-wide">{l}</a>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white font-medium text-sm px-4">
              Log in
            </Button>
            <Button size="sm"
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl px-5 h-9 text-sm shadow-lg shadow-indigo-900/30">
              Get Started <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </div>

          <Button variant="ghost" size="icon" className="md:hidden text-slate-400 hover:text-white"
            onClick={() => setMobileOpen(o => !o)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {mobileOpen && (
          <div className="md:hidden px-8 py-6 flex flex-col gap-5 border-t border-white/[0.05] bg-[#07080f]">
            {NAV.map(l => <a key={l} href="#" className="text-sm font-medium text-slate-300">{l}</a>)}
            <Separator className="bg-white/[0.06]" />
            <Button className="bg-indigo-600 text-white w-full font-bold rounded-xl">Get Started</Button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="relative z-10 pt-40 pb-32 px-8">
        <div className="max-w-screen-xl mx-auto">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-8">
              <div className="flex items-center gap-2 bg-white/[0.05] border border-white/[0.08] rounded-full px-4 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-slate-300 tracking-wide">Live in 80+ cities worldwide</span>
              </div>
              <Badge variant="outline" className="border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-bold px-3 py-1 rounded-full">
                New: AI-powered recommendations
              </Badge>
            </div>

            {/* Headline */}
            <h1 className="text-6xl md:text-[82px] font-black leading-[0.95] tracking-[-0.03em] mb-7">
              <span className="text-white block">The smarter</span>
              <span className="text-white block">way to run</span>
              <span className="block bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
                your events.
              </span>
            </h1>

            <p className="text-slate-400 text-xl leading-relaxed mb-10 max-w-xl">
              One platform for <span className="text-white font-semibold">organizers</span> to create & sell, and
              for <span className="text-white font-semibold">attendees</span> to discover & connect.
              No complexity. Just results.
            </p>

            {/* CTA Row */}
            <div className="flex flex-col sm:flex-row gap-3 mb-16">
              <div className="flex flex-1 max-w-sm">
                <Input
                  type="email"
                  placeholder="Enter your work email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="rounded-r-none bg-white/[0.06] border-white/[0.1] text-white placeholder:text-slate-500 h-12 text-sm focus-visible:ring-indigo-500 focus-visible:ring-1 border-r-0"
                />
                <Button
                  onClick={() => email && setSubmitted(true)}
                  className="rounded-l-none bg-indigo-600 hover:bg-indigo-500 text-white font-bold h-12 px-6 text-sm shadow-lg shadow-indigo-900/40 whitespace-nowrap"
                >
                  {submitted ? <><Check className="w-4 h-4 mr-1.5" />You're in!</> : "Join Free"}
                </Button>
              </div>
              <Button variant="outline"
                className="border-white/[0.1] text-slate-300 hover:text-white hover:bg-white/[0.06] h-12 px-6 rounded-xl bg-transparent gap-2 font-medium">
                <Play className="w-3.5 h-3.5 fill-current" /> Watch demo
              </Button>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-6">
              <div className="flex -space-x-2">
                {["A", "M", "S", "P", "R"].map((l, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#07080f] flex items-center justify-center text-[10px] font-bold"
                    style={{ background: `hsl(${220 + i * 25},60%,50%)` }}>{l}</div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
                  <span className="text-xs font-bold text-white ml-1">4.9</span>
                </div>
                <p className="text-xs text-slate-500">Trusted by 12,000+ event professionals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="relative z-10 border-y border-white/[0.05] bg-white/[0.02]">
        <div className="max-w-screen-xl mx-auto px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { val: `${eventsCount}+`, label: "Events Hosted", sub: "This year alone" },
            { val: `${attendeesCount.toLocaleString()}+`, label: "Happy Attendees", sub: "Across all events" },
            { val: `${citiesCount}+`, label: "Cities", sub: "Globally active" },
            { val: `${satisfactionCount}%`, label: "Satisfaction", sub: "From post-event surveys" },
          ].map((s, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-4xl font-black text-white tabular-nums tracking-tight">{s.val}</span>
              <span className="text-sm font-semibold text-white/80 mt-1">{s.label}</span>
              <span className="text-xs text-slate-500 mt-0.5">{s.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── EVENT CARDS ── */}
      <section className="relative z-10 py-24 px-8">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-400 mb-2">Trending Now</p>
              <h2 className="text-4xl font-black text-white leading-tight">Events worth<br />showing up for</h2>
            </div>
            <Button variant="ghost" className="text-slate-400 hover:text-white gap-2 font-semibold hidden md:flex">
              Browse all events <MoveRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EVENTS.map((ev, i) => (
              <Card key={i}
                className="bg-white/[0.03] border-white/[0.07] rounded-2xl overflow-hidden group hover:border-white/[0.15] hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                {/* Gradient header */}
                <div className={`h-24 bg-gradient-to-br ${ev.accent} relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-30"
                    style={{ backgroundImage: "radial-gradient(circle at 70% 30%, rgba(255,255,255,0.3), transparent 60%)" }} />
                  <div className="absolute bottom-3 left-4">
                    <Badge variant="outline" className={`text-[10px] font-bold border rounded-full px-2.5 py-0.5 ${ev.light}`}>
                      {ev.tag}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3 bg-black/30 backdrop-blur-sm rounded-lg px-2.5 py-1">
                    <span className="text-xs font-black text-white">{ev.price}</span>
                  </div>
                </div>

                <CardContent className="p-4">
                  <h3 className="font-bold text-white text-sm mb-3 leading-snug line-clamp-2">{ev.title}</h3>
                  <div className="space-y-1.5 mb-4">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                      <Clock className="w-3 h-3 flex-shrink-0" />{ev.date}
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                      <MapPin className="w-3 h-3 flex-shrink-0" />{ev.location}
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                      <Users className="w-3 h-3 flex-shrink-0" />{ev.seats} seats left
                    </div>
                  </div>
                  <Button size="sm"
                    onClick={() => setRegistered(p => p.includes(i) ? p : [...p, i])}
                    className={`w-full h-8 rounded-xl text-xs font-bold transition-all ${registered.includes(i)
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20"
                      : "bg-white/[0.08] hover:bg-white/[0.15] text-white border border-white/[0.08]"
                      }`}>
                    {registered.includes(i) ? <><Check className="w-3 h-3 mr-1.5" />Registered</> : "Register Now"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="relative z-10 py-24 px-8 border-t border-white/[0.05]">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 mb-2">Built for everyone</p>
              <h2 className="text-4xl font-black text-white leading-tight">One platform,<br />two superpowers</h2>
            </div>
            {/* Tab Toggle */}
            <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-1.5 flex gap-1 self-start md:self-auto">
              {[
                { key: "organizer", label: "For Organizers" },
                { key: "attendee", label: "For Attendees" },
              ].map(({ key, label }) => (
                <button key={key} onClick={() => setTab(key)}
                  className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${tab === key
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/50"
                    : "text-slate-400 hover:text-white"
                    }`}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map(({ icon: Icon, title, desc, stat }, i) => (
              <div key={i}
                className="group relative bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6 hover:bg-white/[0.06] hover:border-indigo-500/25 transition-all overflow-hidden">
                {/* Glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-indigo-600/5 to-transparent rounded-2xl" />

                {/* Icon */}
                <div className="relative w-12 h-12 mb-5">
                  <div className="absolute inset-0 bg-indigo-500/15 rounded-xl group-hover:bg-indigo-500/25 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-indigo-400 group-hover:text-indigo-300 transition-colors" strokeWidth={1.75} />
                  </div>
                </div>

                <h3 className="font-bold text-white text-base mb-2 relative">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 relative">{desc}</p>

                {/* Stat chip */}
                <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 relative">
                  <TrendingUp className="w-3 h-3 text-indigo-400" />
                  <span className="text-xs font-bold text-indigo-300">{stat}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="relative z-10 py-24 px-8 border-t border-white/[0.05] bg-white/[0.01]">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-400 mb-3">Simple process</p>
            <h2 className="text-4xl font-black text-white">Up and running in 3 steps</h2>
            <p className="text-slate-400 mt-3 max-w-md mx-auto">No learning curve. No hidden setup. Just create, share, and host.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-10 left-[calc(33.33%-1px)] right-[calc(33.33%-1px)] h-[1px]">
              <div className="h-full bg-gradient-to-r from-indigo-500/40 via-cyan-500/40 to-indigo-500/40" />
            </div>

            {[
              { num: "01", Icon: Zap, title: "Create Your Event", desc: "Set up your event page, ticket types, capacity, and custom registration fields in minutes." },
              { num: "02", Icon: TrendingUp, title: "Share & Promote", desc: "Get a custom link instantly. Share on social, embed on your site, or send directly to your list." },
              { num: "03", Icon: Shield, title: "Host with Confidence", desc: "QR check-in, live headcount, real-time revenue. Everything you need on the day." },
            ].map(({ num, Icon, title, desc }, i) => (
              <div key={i} className="flex flex-col items-center text-center relative">
                <div className="relative z-10 mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-[#07080f] border border-indigo-500/25 flex items-center justify-center relative">
                    <Icon className="w-7 h-7 text-indigo-400" strokeWidth={1.5} />
                    <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-indigo-600 border-2 border-[#07080f] flex items-center justify-center">
                      <span className="text-[10px] font-black text-white">{i + 1}</span>
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-black tracking-[0.25em] text-indigo-500/50 mb-2">{num}</span>
                <h3 className="font-bold text-white text-lg mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed max-w-[240px]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="relative z-10 py-24 px-8 border-t border-white/[0.05]">
        <div className="max-w-screen-xl mx-auto">
          <div className="mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 mb-3">Social proof</p>
            <h2 className="text-4xl font-black text-white">Trusted by organizers<br />and attendees alike</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <Card key={i} className={`rounded-2xl border-white/[0.07] overflow-hidden bg-gradient-to-br ${t.color} backdrop-blur-sm`}>
                <CardContent className="p-7">
                  <div className="flex gap-0.5 mb-5">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-200 text-base leading-relaxed mb-7 font-medium">
                    "{t.quote}"
                  </p>
                  <Separator className="bg-white/[0.08] mb-5" />
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/30 border border-indigo-500/40 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-black text-indigo-300">{t.name[0]}</span>
                    </div>
                    <div>
                      <div className="font-bold text-white text-sm">{t.name}</div>
                      <div className="text-slate-400 text-xs">{t.role} · {t.company}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="relative z-10 py-24 px-8 border-t border-white/[0.05] bg-white/[0.01]">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-400 mb-3">Pricing</p>
            <h2 className="text-4xl font-black text-white">Start free.<br />Scale when you're ready.</h2>
            <p className="text-slate-400 mt-4 max-w-sm mx-auto">No contracts. No hidden fees. Cancel or upgrade anytime.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {PLANS.map((plan, i) => (
              <div key={i} className={`relative rounded-2xl border transition-all ${plan.highlight
                ? "border-indigo-500/50 bg-indigo-950/40 shadow-2xl shadow-indigo-900/30"
                : "border-white/[0.08] bg-white/[0.03]"
                }`}>
                {plan.highlight && (
                  <div className="absolute -top-4 inset-x-0 flex justify-center">
                    <span className="bg-indigo-600 text-white text-[10px] font-black tracking-widest uppercase px-4 py-1.5 rounded-full shadow-lg shadow-indigo-900/40">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="p-7 pt-9">
                  <h3 className="font-black text-white text-lg mb-1">{plan.name}</h3>
                  <p className="text-slate-400 text-xs mb-4">{plan.desc}</p>
                  <div className="flex items-end gap-1 mb-6">
                    <span className="text-5xl font-black text-white leading-none">{plan.price}</span>
                    {plan.period && <span className="text-slate-400 text-sm mb-1.5">{plan.period}</span>}
                  </div>

                  <Button className={`w-full h-11 rounded-xl font-bold text-sm mb-7 ${plan.highlight
                    ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/30"
                    : "bg-white/[0.07] hover:bg-white/[0.12] text-white border border-white/[0.08]"
                    }`}>
                    {plan.cta} <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>

                  <Separator className="bg-white/[0.06] mb-6" />

                  <ul className="space-y-3">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-slate-300">
                        <div className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 text-emerald-400" />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="relative z-10 py-32 px-8 overflow-hidden border-t border-white/[0.05]">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-transparent to-cyan-900/10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-indigo-600/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-screen-xl mx-auto relative z-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 mb-5">Get started today</p>
            <h2 className="text-5xl md:text-6xl font-black leading-[0.95] tracking-tight text-white mb-6">
              Your next great<br />
              <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">
                event starts here.
              </span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 max-w-md leading-relaxed">
              Join thousands of organizers and attendees already on Eventify. Free to start, always.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 h-13 rounded-xl text-base shadow-xl shadow-indigo-900/40 py-4">
                Create Your First Event <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline"
                className="border-white/[0.1] text-slate-300 hover:text-white hover:bg-white/[0.06] font-semibold px-8 rounded-xl text-base bg-transparent py-4">
                Browse Events
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative z-10 border-t border-white/[0.05] py-12 px-8">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="relative w-7 h-7">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-cyan-400 rounded-lg" />
              <div className="absolute inset-[2px] bg-[#07080f] rounded-[5px] flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-gradient-to-br from-indigo-400 to-cyan-400 rounded-[2px]" />
              </div>
            </div>
            <span className="font-black text-white text-sm">Eventify</span>
          </div>
          <p className="text-slate-600 text-sm">© 2024 Eventify, Inc. All rights reserved.</p>
          <div className="flex gap-8 text-sm text-slate-500">
            {["Privacy", "Terms", "Help", "Blog"].map(l => (
              <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}