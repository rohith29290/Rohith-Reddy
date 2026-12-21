import React, { useEffect, useState } from 'react';
import { Download, Eye, FileText, Upload } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';

interface ResumeProps {
  profile: ProfileData;
}

export function Resume({ profile }: ResumeProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleSelectPdf = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || file.type !== 'application/pdf') {
      return;
    }
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setFileName(file.name);
    setShowPreview(true);
  };

  return (
    <section
      id="resume"
      className="border-b border-white/[0.08] bg-[#111111] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#3B82F6]">06. Resume</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F5F5] md:text-4xl">
              Curriculum Vitae &amp; PDF preview.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              No synthetic or fabricated resume has been generated. Place your verified PDF at{' '}
              <code className="font-mono text-xs text-[#F5F5F5]">
                public/Rohith_Reddy_Resume.pdf
              </code>{' '}
              for permanent hosting, or load a PDF locally below to preview it inside this layout.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:bg-[#3B82F6]">
                <Upload className="h-4 w-4" />
                Load Local PDF
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleSelectPdf}
                  className="sr-only"
                />
              </label>

              {previewUrl && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowPreview((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#171717] px-4 py-2.5 text-sm font-medium text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:border-white/[0.24]"
                  >
                    <Eye className="h-4 w-4" />
                    {showPreview ? 'Hide Preview' : 'View Resume'}
                  </button>

                  <a
                    href={previewUrl}
                    download={fileName || 'Rohith_Reddy_Resume.pdf'}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#171717] px-4 py-2.5 text-sm font-medium text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:border-white/[0.24]"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </a>
                </>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#171717]">
              {previewUrl && showPreview ? (
                <div>
                  <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3 text-xs text-[#A1A1AA]">
                    <span className="truncate">{fileName}</span>
                    <span>Local PDF Preview</span>
                  </div>
                  <iframe
                    src={previewUrl}
                    title={`${profile.name} Resume PDF Preview`}
                    className="h-[520px] w-full bg-[#090909]"
                  />
                </div>
              ) : (
                <div className="flex min-h-[300px] flex-col items-center justify-center p-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-[#111111] text-[#3B82F6]">
                    <FileText className="h-6 w-6" strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[#F5F5F5]">
                    {previewUrl ? `${fileName} Ready` : 'Resume PDF Pending Upload'}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
                    {previewUrl
                      ? 'Click View Resume to open the embedded preview or Download to save a copy.'
                      : 'Expected permanent file path: /public/Rohith_Reddy_Resume.pdf. Until added, you can preview any local PDF right here in your browser.'}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#A1A1AA]/80">
                    <span>{profile.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>{profile.education.degree}</span>
                    <span aria-hidden="true">·</span>
                    <span>{profile.location}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
