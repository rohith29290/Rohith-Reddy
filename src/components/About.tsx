import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Trash2, Upload } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface AboutProps {
  profile: ProfileData;
  avatarUrl: string | null;
  hasCustomAvatar: boolean;
  onUploadAvatar: (dataUrl: string) => void;
  onClearAvatar: () => void;
  onNotify: (message: string) => void;
}

export function About({
  profile,
  avatarUrl,
  hasCustomAvatar,
  onUploadAvatar,
  onClearAvatar,
  onNotify,
}: AboutProps) {
  const reduced = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (!file.type.startsWith('image/')) {
      onNotify('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      onNotify('Please choose an image smaller than 4 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImgFailed(false);
        onUploadAvatar(reader.result);
        onNotify('Profile photo updated in Hero and About.');
      }
    };
    reader.readAsDataURL(file);
  };

  const showPhoto = Boolean(avatarUrl) && !imgFailed;

  return (
    <section
      id="about"
      className="border-b border-white/[0.08] bg-[#090909] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header + Profile Portrait + Verified Academic Record */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium text-[#3B82F6]">01. About</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F5F5] md:text-4xl">
              Engineering grounded in practical software.
            </h2>

            {/* Profile Portrait Slot */}
            <div className="mt-8 flex items-center gap-5">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#171717]">
                {showPhoto ? (
                  <img
                    src={avatarUrl!}
                    alt={`${profile.name} profile portrait`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#171717] to-[#111827] font-display text-2xl font-bold tracking-tight text-[#F5F5F5]/85">
                    {profile.monogram}
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#F5F5F5]">{profile.name}</p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">{profile.role}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#171717] px-3 py-1.5 text-xs font-medium text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:border-[#3B82F6]">
                    <Upload className="h-3.5 w-3.5" />
                    {showPhoto ? 'Change Photo' : 'Upload Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                  {hasCustomAvatar && (
                    <button
                      type="button"
                      onClick={() => {
                        setImgFailed(false);
                        onClearAvatar();
                      }}
                      aria-label="Reset to default studio portrait"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] text-[#A1A1AA] transition-colors hover:border-red-500/40 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                {!showPhoto && (
                  <p className="mt-2 text-[11px] leading-snug text-[#A1A1AA]/75">
                    Upload your photo here or save it as{' '}
                    <code className="font-mono text-[#F5F5F5]/80">public/profile.jpg</code>.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#A1A1AA]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F5F5]">
                    {profile.education.degree}
                  </h3>
                  <p className="mt-1 text-sm text-[#A1A1AA]">{profile.education.institution}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A1A1AA]">
                    <span>{profile.education.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[#F5F5F5] tabular-nums">
                      CGPA {profile.education.cgpa}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#A1A1AA]/75">{profile.education.cgpaNote}</p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-5 text-sm text-[#A1A1AA]">
                <MapPin className="h-4 w-4 shrink-0 text-[#A1A1AA]" />
                <span>{profile.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative Biography & Interests */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div className="space-y-5 text-base leading-[1.72] text-[#A1A1AA]">
              {profile.biography.map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'text-[#F5F5F5]/90' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 border-t border-white/[0.08] pt-8">
              <h3 className="text-sm font-semibold text-[#F5F5F5]">Core Interests</h3>
              <ul className="mt-4 divide-y divide-white/[0.06]">
                {profile.interests.map((interest, idx) => (
                  <li
                    key={interest}
                    className="flex items-center justify-between py-3 text-sm text-[#A1A1AA]"
                  >
                    <span className="text-[#F5F5F5]/90">{interest}</span>
                    <span className="font-mono text-xs text-[#A1A1AA]/60 tabular-nums">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
