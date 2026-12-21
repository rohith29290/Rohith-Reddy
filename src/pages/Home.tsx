import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { MarqueeRibbon } from '../components/MarqueeRibbon';
import { About } from '../components/About';
import { Skills } from '../components/Skills';
import { Projects } from '../components/Projects';
import { Experience } from '../components/Experience';
import { Achievements } from '../components/Achievements';
import { Resume } from '../components/Resume';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { AIChatAssistant } from '../components/AIChatAssistant';
import { Toast } from '../components/Toast';
import { fetchAchievements, fetchProfile, fetchProjects } from '../services/api';
import type {
  AchievementsPayload,
  ProfileData,
  ProjectItem,
} from '../types/portfolio';

export function Home() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [achievements, setAchievements] = useState<AchievementsPayload | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [localAvatar, setLocalAvatar] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem('rr_profile_avatar');
    } catch {
      return null;
    }
  });

  useEffect(() => {
    let active = true;
    Promise.all([fetchProfile(), fetchProjects(), fetchAchievements()])
      .then(([profileRes, projectsRes, achievementsRes]) => {
        if (!active) {
          return;
        }
        setProfile(profileRes);
        setProjects(projectsRes.projects);
        setAchievements(achievementsRes);
      })
      .catch((err: unknown) => {
        if (!active) {
          return;
        }
        setLoadError(
          err instanceof Error
            ? err.message
            : 'Unable to load portfolio data from the server.'
        );
      });

    return () => {
      active = false;
    };
  }, []);

  const handleSaveAvatar = (dataUrl: string) => {
    try {
      window.localStorage.setItem('rr_profile_avatar', dataUrl);
    } catch {
      setToastMessage('Image is too large to save in browser storage; preview active for this session.');
    }
    setLocalAvatar(dataUrl);
  };

  const handleClearAvatar = () => {
    try {
      window.localStorage.removeItem('rr_profile_avatar');
    } catch {
      // ignore storage removal errors
    }
    setLocalAvatar(null);
  };

  const activeAvatarUrl = localAvatar || profile?.avatarUrl || null;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (loadError) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#090909] px-6 text-center text-[#F5F5F5]">
        <h1 className="font-display text-2xl font-bold">Could not load portfolio</h1>
        <p className="mt-2 max-w-md text-sm text-[#A1A1AA]">{loadError}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-6 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] hover:bg-[#3B82F6]"
        >
          Retry
        </button>
      </main>
    );
  }

  if (!profile || !achievements) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#090909] px-6">
        <div className="flex flex-col items-center gap-4">
          <span className="font-display text-2xl font-bold tracking-tight text-[#F5F5F5]">
            RR
          </span>
          <div className="h-px w-24 overflow-hidden bg-white/[0.12]">
            <div className="h-full w-1/2 animate-pulse bg-[#2563EB]" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F5F5]">
      <Navbar onOpenResume={() => scrollTo('resume')} />

      <main>
        <Hero
          profile={profile}
          avatarUrl={activeAvatarUrl}
          onViewWork={() => scrollTo('projects')}
          onOpenResume={() => scrollTo('resume')}
          onConnect={() => scrollTo('contact')}
          onGithubNotice={() => setToastMessage(profile.githubNote)}
        />
        <MarqueeRibbon />
        <About
          profile={profile}
          avatarUrl={activeAvatarUrl}
          hasCustomAvatar={Boolean(localAvatar)}
          onUploadAvatar={handleSaveAvatar}
          onClearAvatar={handleClearAvatar}
          onNotify={(msg) => setToastMessage(msg)}
        />
        <Skills skills={profile.skills} />
        <Projects
          projects={projects}
          onGithubNotice={(title) =>
            setToastMessage(
              `No public repository URL is currently linked for ${title}. Update server/data/projects.ts to add it.`
            )
          }
        />
        <Experience timeline={achievements.timeline} />
        <Achievements data={achievements} />
        <Resume profile={profile} />
        <Contact
          profile={profile}
          onGithubNotice={() => setToastMessage(profile.githubNote)}
        />
      </main>

      <Footer profile={profile} />
      <AIChatAssistant />
      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}
