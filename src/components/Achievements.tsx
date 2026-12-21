import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus, Upload, X } from 'lucide-react';
import type { AchievementRecord, AchievementsPayload } from '../types/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface AchievementsProps {
  data: AchievementsPayload;
}

export function Achievements({ data }: AchievementsProps) {
  const [customRecords, setCustomRecords] = useState<AchievementRecord[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState<AchievementRecord['category']>('Certification');
  const [credentialUrl, setCredentialUrl] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const reduced = useReducedMotion();

  const records = [...customRecords, ...data.records];

  useEffect(() => {
    if (!formOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setFormOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [formOpen]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (!file.type.startsWith('image/')) {
      setFormError('Please select a valid image file (PNG, JPG, or WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
        setFormError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddRecord = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !issuer.trim()) {
      setFormError('Please enter both a title and an issuing organization.');
      return;
    }

    const sanitizedUrl = credentialUrl.trim();
    if (sanitizedUrl && !/^https?:\/\//i.test(sanitizedUrl)) {
      setFormError('Credential link must start with http:// or https://.');
      return;
    }

    const newRecord: AchievementRecord = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      issuer: issuer.trim(),
      date: date.trim() || 'Date not specified',
      category,
      verified: true,
      verificationNote: 'Added locally for preview in this browser session.',
      credentialUrl: sanitizedUrl || null,
      imageUrl: imagePreview,
    };

    setCustomRecords((prev) => [newRecord, ...prev]);
    setTitle('');
    setIssuer('');
    setDate('');
    setCategory('Certification');
    setCredentialUrl('');
    setImagePreview(null);
    setFormError(null);
    setFormOpen(false);
  };

  return (
    <section
      id="achievements"
      className="border-b border-white/[0.08] bg-[#090909] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#3B82F6]">
              05. Achievements &amp; Certifications
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F5F5] md:text-4xl">
              Verified records and editable credential slots.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setFormOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#171717] px-4 py-2 text-xs font-medium text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:border-[#3B82F6]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Certificate
          </button>
        </div>

        {/* Transparent LinkedIn notice */}
        <div className="mt-8 rounded-xl border border-white/[0.08] bg-[#111111] p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="max-w-3xl text-sm leading-relaxed text-[#A1A1AA]">
              <span className="font-medium text-[#F5F5F5]">LinkedIn Import Note:</span>{' '}
              {data.linkedinRetrievalNote}
            </p>
            <a
              href={data.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3B82F6] underline decoration-[#3B82F6]/30 underline-offset-4 whitespace-nowrap shrink-0 hover:decoration-[#3B82F6]"
            >
              Open LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Records Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {records.map((record, idx) => (
            <motion.article
              key={record.id}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#171717] p-6 transition-colors hover:border-white/[0.16]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-[#A1A1AA]">
                  <span>
                    {record.category} · {record.verified ? 'Verified' : 'Editable placeholder'}
                  </span>
                  <span className="font-mono tabular-nums">{record.date}</span>
                </div>

                {record.imageUrl && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.08] bg-[#111111]">
                    <img
                      src={record.imageUrl}
                      alt={`Certificate for ${record.title}`}
                      className="max-h-48 w-full object-cover"
                    />
                  </div>
                )}

                <h3 className="mt-3 font-display text-lg font-semibold text-[#F5F5F5]">
                  {record.title}
                </h3>
                <p className="mt-1 text-sm text-[#A1A1AA]">{record.issuer}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]/80">
                  {record.verificationNote}
                </p>
              </div>

              {record.credentialUrl && (
                <div className="mt-5 border-t border-white/[0.06] pt-4">
                  <a
                    href={record.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F5F5] underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-[#3B82F6]"
                  >
                    View Reference
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>

      {/* Add Certificate Modal */}
      <AnimatePresence>
        {formOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFormOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-cert-title"
          >
            <motion.form
              initial={reduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleAddRecord}
              className="w-full max-w-lg rounded-2xl border border-white/[0.12] bg-[#111111] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <h3 id="add-cert-title" className="font-display text-lg font-semibold text-[#F5F5F5]">
                  Add Certificate or Record
                </h3>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] text-[#A1A1AA] hover:text-[#F5F5F5]"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="cert-title" className="block text-xs font-medium text-[#A1A1AA]">
                    Title
                  </label>
                  <input
                    id="cert-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Generative AI Foundations"
                    className="mt-1.5 w-full rounded-lg border border-white/[0.12] bg-[#171717] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/50 focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cert-issuer" className="block text-xs font-medium text-[#A1A1AA]">
                      Issuer / Organization
                    </label>
                    <input
                      id="cert-issuer"
                      type="text"
                      value={issuer}
                      onChange={(e) => setIssuer(e.target.value)}
                      placeholder="e.g., OutSkill"
                      className="mt-1.5 w-full rounded-lg border border-white/[0.12] bg-[#171717] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/50 focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cert-date" className="block text-xs font-medium text-[#A1A1AA]">
                      Date
                    </label>
                    <input
                      id="cert-date"
                      type="text"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      placeholder="e.g., March 2026"
                      className="mt-1.5 w-full rounded-lg border border-white/[0.12] bg-[#171717] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/50 focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cert-category"
                      className="block text-xs font-medium text-[#A1A1AA]"
                    >
                      Category
                    </label>
                    <select
                      id="cert-category"
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as AchievementRecord['category'])
                      }
                      className="mt-1.5 w-full rounded-lg border border-white/[0.12] bg-[#171717] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#3B82F6] focus:outline-none"
                    >
                      <option value="Certification">Certification</option>
                      <option value="Workshop">Workshop</option>
                      <option value="Hackathon">Hackathon</option>
                      <option value="Academic">Academic</option>
                      <option value="Volunteer">Volunteer</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cert-url" className="block text-xs font-medium text-[#A1A1AA]">
                      Credential Link (optional)
                    </label>
                    <input
                      id="cert-url"
                      type="url"
                      value={credentialUrl}
                      onChange={(e) => setCredentialUrl(e.target.value)}
                      placeholder="https://..."
                      className="mt-1.5 w-full rounded-lg border border-white/[0.12] bg-[#171717] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/50 focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#A1A1AA]">
                    Certificate Image Preview (optional)
                  </label>
                  <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-white/[0.18] bg-[#171717] px-4 py-3 text-xs text-[#A1A1AA] transition-colors hover:border-[#3B82F6] hover:text-[#F5F5F5]">
                    <Upload className="h-4 w-4" />
                    <span>{imagePreview ? 'Image selected — click to replace' : 'Upload image file'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="sr-only"
                    />
                  </label>
                </div>

                {formError && <p className="text-xs text-red-400">{formError}</p>}

                <p className="text-xs text-[#A1A1AA]/75">
                  Records added here preview immediately in this browser session. Save verified
                  entries permanently in <code className="font-mono">server/data/achievements.ts</code>.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="rounded-lg border border-white/[0.12] px-4 py-2 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F5]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-[#F5F5F5] hover:bg-[#3B82F6]"
                >
                  Add Record
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
