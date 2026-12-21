import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';
import { ImageWithFallback } from './ImageWithFallback';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  profile: ProfileData;
  avatarUrl: string | null;
  onViewWork: () => void;
  onOpenResume: () => void;
  onConnect: () => void;
  onGithubNotice: () => void;
}

const FALLBACK_HERO_IMAGE = '/src/assets/images/hero_abstract_studio_1797834790268.jpg';

export function Hero({
  profile,
  avatarUrl,
  onViewWork,
  onOpenResume,
  onConnect,
  onGithubNotice,
}: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (profile.rolesRotation.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.rolesRotation.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [profile.rolesRotation.length]);

  useEffect(() => {
    if (reduced || !heroMediaRef.current) {
      return;
    }
    const ctx = gsap.context(() => {
      gsap.to(heroMediaRef.current, {
        y: 28,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#090909] pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Split-screen Hero */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center pb-4 lg:col-span-6 lg:pb-10">
            <div>
              {/* Clean unboxed metadata kicker — zero pill enclosures */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#A1A1AA]"
              >
                <span className="text-[#F5F5F5]">{profile.name}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.role}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.location}</span>
              </motion.div>

              <motion.h1
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-display max-w-2xl text-[clamp(2.4rem,4.8vw,3.9rem)] leading-[1.06] font-bold tracking-[-0.03em] text-[#F5F5F5]"
              >
                {profile.headline}
              </motion.h1>

              {/* Animated role focus line */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 flex h-7 items-center gap-2 text-sm text-[#A1A1AA]"
              >
                <span>Focus:</span>
                <div className="relative flex h-6 min-w-[200px] items-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={profile.rolesRotation[roleIndex]}
                      initial={reduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="font-medium text-[#3B82F6]"
                    >
                      {profile.rolesRotation[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </motion.div>

              <motion.p
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 max-w-xl text-base leading-[1.68] text-[#A1A1AA]"
              >
                {profile.introduction}
              </motion.p>

              <motion.p
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.28 }}
                className="mt-3 max-w-xl text-sm text-[#A1A1AA]/80"
              >
                {profile.currentFocus}
              </motion.p>
            </div>

            {/* Action Hierarchy & Social Links */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-col gap-6"
            >
              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={onViewWork}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-medium text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#3B82F6]"
                  >
                    View My Work
                    <ArrowDownRight className="h-4 w-4" />
                  </button>
                </MagneticButton>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#111111] px-5 py-3 text-sm font-medium text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/[0.24] hover:bg-[#171717]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </button>

                <button
                  type="button"
                  onClick={onConnect}
                  className="px-2 py-2 text-sm font-medium text-[#A1A1AA] underline decoration-white/20 underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F5F5F5] hover:decoration-[#3B82F6]"
                >
                  Let&apos;s Connect
                </button>
              </div>

              <div className="flex items-center gap-5 border-t border-white/[0.08] pt-5">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>

                <button
                  type="button"
                  onClick={onGithubNotice}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                  aria-label="GitHub profile placeholder"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </button>

                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                  aria-label="Send email to Rohith Reddy"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Side Large Seamless Portrait */}
          <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
            <motion.div
              ref={heroMediaRef}
              initial={reduced ? false : { opacity: 0, scale: 0.98, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-[480px] w-full max-w-[540px] sm:h-[560px] lg:h-[650px] lg:max-w-none"
            >
              <ImageWithFallback
                src={avatarUrl || FALLBACK_HERO_IMAGE}
                alt={`${profile.name} — studio portrait`}
                title={profile.name}
                loading="eager"
                className="h-full w-full object-cover object-top contrast-[1.08] brightness-[0.94] [mask-image:radial-gradient(ellipse_74%_86%_at_50%_46%,black_52%,transparent_98%)]"
              />
              {/* Edge feather gradients blending seamlessly into #090909 canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#090909] via-[#090909]/65 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#090909] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#090909] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#090909] to-transparent"
              />
            </motion.div>
          </div>
        </div>

        {/* Full-Width Verified Stats Row Below Split */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mt-6 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 md:grid-cols-4"
        >
          {profile.verifiedStats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-2xl font-bold tracking-tight text-[#F5F5F5] tabular-nums md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#F5F5F5]/90">{stat.label}</p>
              <p className="mt-0.5 text-xs text-[#A1A1AA]">{stat.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
