'use client'

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowUpRight, Check, Star, Users, Briefcase, FileText, Activity } from "lucide-react";
import { SignInButton, SignUpButton } from '@clerk/nextjs'
import { ModeToggle } from "@/components/mode-toggle"

/** HR-Wave Landing Page */

const Stat = ({ label, value }: { label: string, value: string }) => (
    <div className="space-y-1">
        <div className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{value}</div>
        <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
    </div>
);

const SoftButton = ({ children, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
    <button
        className={
            "rounded-full px-5 py-2.5 text-sm font-medium shadow-sm transition focus:outline-none focus:ring-2 focus:ring-offset-2 " +
            "bg-emerald-500 text-white hover:bg-emerald-400 focus:ring-emerald-400 " +
            className
        }
        {...props}
    >
        {children}
    </button>
);

function MiniBars() {
    return (
        <div className="mt-6 flex h-36 items-end gap-4 rounded-xl bg-linear-to-b from-slate-100 to-white dark:from-slate-700 dark:to-slate-800 p-4 border border-slate-200 dark:border-slate-700">
            {[18, 48, 72, 50, 85, 96].map((h, i) => (
                <motion.div
                    key={i}
                    initial={{ height: 0, opacity: 0.6 }}
                    animate={{ height: h }}
                    transition={{ delay: 0.5 + i * 0.15, type: "spring" }}
                    className="w-8 rounded-t-sm bg-linear-to-t from-emerald-400 to-emerald-300 shadow-inner"
                />
            ))}
        </div>
    );
}

function Planet() {
    return (
        <motion.svg
            initial={{ rotate: -8 }}
            animate={{ rotate: 0 }}
            transition={{ duration: 2, type: "spring" }}
            width="220"
            height="220"
            viewBox="0 0 220 220"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#059669" />
                </linearGradient>
            </defs>
            <circle cx="110" cy="110" r="56" fill="url(#grad)" opacity="0.95" />
            <circle cx="94" cy="98" r="10" fill="white" opacity="0.45" />
            <circle cx="132" cy="126" r="8" fill="white" opacity="0.35" />
            <motion.ellipse
                cx="110" cy="110" rx="100" ry="34" stroke="white" strokeOpacity="0.3" fill="none"
                animate={{ strokeDashoffset: [200, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} strokeDasharray="200 200"
            />
            <motion.circle cx="210" cy="110" r="4" fill="white" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 2.2, repeat: Infinity }} />
        </motion.svg>
    );
}

export default function LandingPage() {
    return (
        <div className="min-h-screen w-full bg-slate-50 dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 font-sans selection:bg-emerald-500/30 transition-colors duration-300">
            {/* Fonts */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        :root { --font-sans: 'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', sans-serif; }
        .font-jakarta { font-family: var(--font-sans); }
      `}</style>

            {/* Top nav */}
            <nav className="mx-auto flex w-full max-w-[1180px] items-center justify-between px-4 py-6 md:px-0">
                <div className="flex items-center gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-600 text-white shadow-lg shadow-emerald-500/20">
                        <Users width="20" height="20" className="text-white" />
                    </div>
                    <span className="font-jakarta text-xl font-bold tracking-tight text-slate-900 dark:text-white">HR-Wave</span>
                </div>
                <div className="hidden items-center gap-8 md:flex">
                    {['Features', 'How it Works', 'Pricing', 'Testimonials', 'FAQ', 'About Us', 'Contact'].map((item) => (
                        <a key={item} href="#" className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">{item}</a>
                    ))}
                </div>
                <div className="flex gap-3 items-center">
                    <ModeToggle />
                    <SignInButton mode="modal">
                        <button className="hidden md:block rounded-full px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
                            Login
                        </button>
                    </SignInButton>
                    <SignUpButton mode="modal">
                        <SoftButton>Start Free Trial</SoftButton>
                    </SignUpButton>
                </div>
            </nav>

            {/* Hero area */}
            <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-12 px-4 pb-20 pt-10 md:grid-cols-2 md:px-0">
                {/* Left: headline */}
                <div className="flex flex-col justify-center space-y-8 pr-2">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="w-fit rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 ring-1 ring-inset ring-emerald-500/20"
                    >
                        Built for 1-10 person agencies | Launch in minutes
                    </motion.div>

                    <div>
                        <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white">
                            Lightning-Fast ATS
                            <br />
                            <span className="text-emerald-600 dark:text-emerald-400">for Small Teams.</span>
                        </h1>
                        <p className="mt-6 max-w-lg text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                            Pipeline management, AI resume parsing, realtime dashboard. Job post to offer in 14 days.
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <SignUpButton mode="modal">
                            <SoftButton className="px-8 py-3 text-base">
                                Start Free Trial <ArrowUpRight className="ml-1 inline h-4 w-4" />
                            </SoftButton>
                        </SignUpButton>
                        <span className="text-sm text-slate-500 font-medium">$19/month</span>
                    </div>

                    <div className="border-t border-slate-200 dark:border-slate-800 pt-8 mt-4">
                        <p className="text-sm font-medium text-slate-500 mb-4 uppercase tracking-wider">Join 50+ agencies saving 80% hiring time</p>
                        <div className="flex gap-6 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                            {/* Placeholders for logos */}
                            <div className="text-lg font-bold text-slate-400">ACME Corp</div>
                            <div className="text-lg font-bold text-slate-400">GlobalHire</div>
                            <div className="text-lg font-bold text-slate-400">TechRecruit</div>
                        </div>
                    </div>
                </div>

                {/* Right: animated card grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    {/* Smart Pipeline Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="relative col-span-1 overflow-hidden rounded-2xl bg-white dark:bg-slate-800 p-6 text-slate-900 dark:text-slate-50 shadow-xl border border-slate-200 dark:border-slate-700"
                    >
                        {/* Background elements */}
                        <div className="absolute inset-0 pointer-events-none">
                            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-500/10 blur-3xl"></div>
                            <div className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl"></div>
                        </div>

                        <div className="relative flex h-full flex-col justify-between z-10">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-emerald-500/10 p-2 ring-1 ring-emerald-500/20">
                                    <Activity className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                                </div>
                                <span className="text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">Smart Pipeline</span>
                            </div>
                            <div className="mt-8 space-y-4">
                                <div className="p-3 bg-slate-100 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600/50 flex justify-between items-center transform scale-95 opacity-50">
                                    <div className="h-2 w-12 bg-slate-300 dark:bg-slate-500 rounded"></div>
                                    <div className="h-4 w-4 rounded-full bg-slate-300 dark:bg-slate-500"></div>
                                </div>
                                <div className="p-3 bg-white dark:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-600 shadow-md flex justify-between items-center">
                                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Product Designer</span>
                                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">98% Match</span>
                                </div>
                            </div>
                            <div className="mt-6 text-lg leading-snug font-medium text-slate-900 dark:text-slate-200">
                                Drag-drop kanban.
                                <br />
                                <span className="text-slate-500 dark:text-slate-400 text-base font-normal">AI auto-scores candidates 1-100.</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Resume Magic Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="relative col-span-1 overflow-hidden rounded-2xl bg-linear-to-br from-indigo-600 to-indigo-900 dark:from-indigo-900 dark:to-slate-900 p-6 text-white shadow-xl border border-indigo-200 dark:border-indigo-500/20"
                    >
                        {/* Orbiting text/icon effect simplified */}
                        <div className="pointer-events-none absolute -right-8 -top-10 opacity-30 mix-blend-screen">
                            <Planet />
                        </div>
                        <div className="relative mt-20">
                            <div className="flex gap-2 mb-4">
                                {['React', 'Node.js', 'Figma'].map((tech, i) => (
                                    <div key={tech} className="px-2 py-1 rounded-md bg-white/10 text-xs text-indigo-50 dark:text-indigo-100 backdrop-blur-sm border border-white/20 dark:border-white/5">
                                        {tech}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex items-center gap-3 mb-2">
                            <FileText className="h-5 w-5 text-indigo-200 dark:text-indigo-300" />
                            <span className="text-xs uppercase tracking-wider text-indigo-200 dark:text-indigo-300 font-semibold">Resume Magic</span>
                        </div>
                        <div className="text-lg font-medium leading-snug">
                            Drop PDFs, extract skills
                            <br />
                            <span className="text-indigo-100 dark:text-indigo-200 text-base font-normal">instantly. Filter by tech stack.</span>
                        </div>
                    </motion.div>

                    {/* Live Dashboard Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="col-span-1 rounded-2xl bg-white dark:bg-slate-800 p-6 text-slate-900 dark:text-slate-100 shadow-xl border border-slate-200 dark:border-slate-700"
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-1">Time to Hire</div>
                                <div className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">14 <span className="text-sm font-medium text-slate-500 dark:text-slate-400">days</span></div>
                            </div>
                            <div className="text-xs px-2 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded font-medium">↓ 45% vs avg</div>
                        </div>

                        <MiniBars />
                        <div className="mt-4 text-lg font-medium leading-snug">
                            Live Dashboard
                            <br />
                            <span className="text-slate-500 dark:text-slate-400 text-base font-normal">Funnel charts & source tracking.</span>
                        </div>
                    </motion.div>

                    <div className="hidden md:block" />
                </div>
            </div>

            {/* Pricing Section */}
            <section className="mx-auto w-full max-w-[1180px] px-4 pb-20 pt-10 border-t border-slate-200 dark:border-slate-800">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Simple, transparent pricing</h2>
                    <p className="text-slate-600 dark:text-slate-400">Everything you need to grow your team.</p>
                </div>

                <div className="max-w-md mx-auto rounded-3xl bg-white dark:bg-linear-to-b dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700 p-8 shadow-2xl relative overflow-hidden">

                    <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-emerald-500 via-teal-500 to-emerald-500"></div>

                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Pro Plan</span>
                            <div className="mt-2 flex items-baseline gap-1">
                                <span className="text-4xl font-bold text-slate-900 dark:text-white">$19</span>
                                <span className="text-slate-500 dark:text-slate-400">/month</span>
                            </div>
                        </div>
                        <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                            <Star className="h-6 w-6 text-emerald-600 dark:text-emerald-400" fill="currentColor" />
                        </div>
                    </div>

                    <ul className="space-y-4 mb-8">
                        {[
                            'Unlimited jobs',
                            '100 candidates',
                            'Realtime collaboration',
                            'AI Resume Parsing',
                            'Mobile-ready dashboard'
                        ].map((feature) => (
                            <li key={feature} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                                <div className="h-5 w-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                                    <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                                </div>
                                {feature}
                            </li>
                        ))}
                    </ul>

                    <SignUpButton mode="modal">
                        <button className="w-full py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-lg shadow-lg shadow-emerald-900/20 transition-all hover:scale-[1.02]">
                            Start Free Trial
                        </button>
                    </SignUpButton>

                    <p className="text-center text-xs text-slate-500 mt-4">
                        No credit card - Cancel anytime - 14-day moneyback
                    </p>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="mx-auto w-full max-w-[1180px] px-4 pb-20 pt-10 border-t border-slate-200 dark:border-slate-800">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">How It Works</h2>
                    <p className="text-slate-600 dark:text-slate-400">A simple, streamlined process to find the best talent.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 text-center">
                    <div className="flex flex-col items-center">
                        <div className="h-16 w-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                            <FileText className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">1. Post a Job</h3>
                        <p className="text-slate-600 dark:text-slate-400">Create a detailed job description and post it to multiple job boards with a single click.</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="h-16 w-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                            <Users className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">2. Review Candidates</h3>
                        <p className="text-slate-600 dark:text-slate-400">Our AI-powered system automatically screens and scores candidates so you can focus on the best fits.</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="h-16 w-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                            <Check className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">3. Hire with Confidence</h3>
                        <p className="text-slate-600 dark:text-slate-400">Collaborate with your team, schedule interviews, and extend offers all from one platform.</p>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="mx-auto w-full max-w-[1180px] px-4 pb-20 pt-10 border-t border-slate-200 dark:border-slate-800">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Loved by Teams Everywhere</h2>
                    <p className="text-slate-600 dark:text-slate-400">Don't just take our word for it. Here's what our customers are saying.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700">
                        <div className="flex items-center mb-4">
                            <div className="h-12 w-12 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center mr-4">
                                {/* Placeholder for avatar */}
                                <Users className="h-6 w-6 text-slate-500 dark:text-slate-400" />
                            </div>
                            <div>
                                <p className="font-semibold text-slate-900 dark:text-white">Sarah Johnson</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">CEO, Acme Inc.</p>
                            </div>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400">"HR-Wave has been a game-changer for our hiring process. We're saving hours every week and finding better candidates than ever before."</p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700">
                        <div className="flex items-center mb-4">
                            <div className="h-12 w-12 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center mr-4">
                                {/* Placeholder for avatar */}
                                <Users className="h-6 w-6 text-slate-500 dark:text-slate-400" />
                            </div>
                            <div>
                                <p className="font-semibold text-slate-900 dark:text-white">Mike Williams</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">CTO, TechCorp</p>
                            </div>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400">"The AI-powered resume screening is incredibly accurate. It's like having a dedicated recruiting assistant on our team."</p>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="mx-auto w-full max-w-[1180px] px-4 pb-20 pt-10 border-t border-slate-200 dark:border-slate-800">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h2>
                    <p className="text-slate-600 dark:text-slate-400">Have questions? We have answers.</p>
                </div>
                <div className="max-w-3xl mx-auto">
                    <div className="mb-4">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Is there a free trial?</h3>
                        <p className="text-slate-600 dark:text-slate-400">Yes, we offer a 14-day free trial with no credit card required. You can explore all of our features and see if HR-Wave is the right fit for your team.</p>
                    </div>
                    <div className="mb-4">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Can I cancel my subscription at any time?</h3>
                        <p className="text-slate-600 dark:text-slate-400">Absolutely. You can cancel your subscription at any time from your account settings. There are no hidden fees or long-term contracts.</p>
                    </div>
                    <div className="mb-4">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">How does the AI resume parsing work?</h3>
                        <p className="text-slate-600 dark:text-slate-400">Our AI analyzes resumes to extract key information like skills, experience, and education. It then scores candidates based on your job requirements, helping you to quickly identify the most qualified applicants.</p>
                    </div>
                </div>
            </section>

            <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120]">
                <div className="mx-auto w-full max-w-[1180px] px-4 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-slate-500 dark:text-slate-400 text-sm">
                        © {new Date().getFullYear()} HR-Wave. All rights reserved.
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-500 font-medium">
                        <a href="mailto:feedback@hr-wave.com" className="hover:text-slate-900 dark:hover:text-white transition-colors">Feedback</a>
                        <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                        <span>Powered by Next.js 15</span>
                        <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                        <span>Clerk Auth</span>
                        <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                        <span>Convex Realtime</span>
                        <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                        <span>Vercel Edge</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
