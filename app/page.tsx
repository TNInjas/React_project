import Image from "next/image";
import Link from "next/link";
import { Sparkles, Rocket, Target, TrendingUp, MessageSquare } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-black/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Sparkles className="text-blue-600 dark:text-blue-400" size={28} />
            <span className="text-xl font-bold text-black dark:text-white">
              Startup Guide AI
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <button className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900">
                Sign In
              </button>
            </Link>
            <Link href="/auth/signup">
              <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:scale-105">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 py-32">
        {/* Hero Section */}
        <div className="flex flex-col items-center gap-8 text-center">
          {/* Logo with hover effect */}
          <div className="group relative transition-transform hover:scale-110">
            <div className="absolute -inset-4 rounded-full bg-blue-600/20 blur-xl transition-all group-hover:bg-blue-600/30 dark:bg-blue-400/20"></div>
            <Image
              className="relative dark:invert"
              src="/next.svg"
              alt="Startup Guide AI"
              width={180}
              height={40}
              priority
            />
          </div>

          {/* Main Headline */}
          <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight text-black dark:text-zinc-50 sm:text-6xl">
            Your AI-Powered
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent"> Startup Advisor</span>
          </h1>

          {/* Subheadline */}
          <p className="max-w-2xl text-xl leading-8 text-zinc-600 dark:text-zinc-400">
            Get personalized guidance on <span className="font-semibold text-black dark:text-white">ideation</span>,{" "}
            <span className="font-semibold text-black dark:text-white">validation</span>,{" "}
            <span className="font-semibold text-black dark:text-white">MVP building</span>, and{" "}
            <span className="font-semibold text-black dark:text-white">fundraising</span>. Navigate your entrepreneurial journey with confidence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
            <Link href="/auth/signup">
              <button className="group flex h-14 w-full items-center justify-center gap-2 rounded-full bg-black px-8 text-white transition-all hover:bg-zinc-800 hover:shadow-2xl hover:scale-105 dark:bg-white dark:text-black dark:hover:bg-zinc-200 md:w-auto">
                <Rocket size={20} className="transition-transform group-hover:translate-x-1" />
                Start Your Journey
              </button>
            </Link>
            <Link href="/auth/login">
              <button className="flex h-14 w-full items-center justify-center gap-2 rounded-full border-2 border-zinc-300 px-8 transition-all hover:border-black hover:bg-zinc-50 dark:border-zinc-700 dark:hover:border-white dark:hover:bg-zinc-900 md:w-auto">
                <MessageSquare size={20} />
                Sign In to Chat
              </button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-24 grid w-full gap-6 sm:grid-cols-3">
          {/* Feature 1 */}
          <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-8 transition-all hover:shadow-xl hover:scale-105 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-blue-600/10 transition-all group-hover:scale-150 group-hover:bg-blue-600/20"></div>
            <Target className="relative mb-4 text-blue-600 dark:text-blue-400" size={40} />
            <h3 className="relative mb-2 text-xl font-bold text-black dark:text-white">
              Idea Validation
            </h3>
            <p className="relative text-zinc-600 dark:text-zinc-400">
              Test your startup idea with expert AI guidance and market insights
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-8 transition-all hover:shadow-xl hover:scale-105 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan-600/10 transition-all group-hover:scale-150 group-hover:bg-cyan-600/20"></div>
            <TrendingUp className="relative mb-4 text-cyan-600 dark:text-cyan-400" size={40} />
            <h3 className="relative mb-2 text-xl font-bold text-black dark:text-white">
              Growth Strategy
            </h3>
            <p className="relative text-zinc-600 dark:text-zinc-400">
              Get actionable advice on scaling and reaching product-market fit
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-8 transition-all hover:shadow-xl hover:scale-105 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-purple-600/10 transition-all group-hover:scale-150 group-hover:bg-purple-600/20"></div>
            <Rocket className="relative mb-4 text-purple-600 dark:text-purple-400" size={40} />
            <h3 className="relative mb-2 text-xl font-bold text-black dark:text-white">
              Fundraising Help
            </h3>
            <p className="relative text-zinc-600 dark:text-zinc-400">
              Learn how to pitch investors and secure funding for your venture
            </p>
          </div>
        </div>

        {/* Social Proof / Stats */}
        <div className="mt-20 flex w-full max-w-3xl flex-col gap-8 rounded-2xl border border-zinc-200 bg-gradient-to-br from-blue-50 to-cyan-50 p-12 text-center dark:border-zinc-800 dark:from-blue-950/20 dark:to-cyan-950/20">
          <h2 className="text-3xl font-bold text-black dark:text-white">
            Ready to Build Your Startup?
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Join entrepreneurs who are turning ideas into successful businesses with AI-powered guidance
          </p>
          <Link href="/auth/signup" className="mx-auto">
            <button className="group flex h-14 items-center justify-center gap-2 rounded-full bg-blue-600 px-10 text-lg font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-2xl hover:scale-105">
              Get Started for Free
              <Sparkles size={20} className="transition-transform group-hover:rotate-12" />
            </button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-zinc-200 py-8 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
        <p>© 2025 Startup Guide AI. Built with Next.js, Flask & n8n.</p>
      </footer>
    </div>
  );
}
