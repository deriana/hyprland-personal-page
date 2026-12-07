import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  Globe,
  Mail,
  MapPin,
  Send,
  Sparkles,
  Terminal,
} from 'lucide-react';
import avatarImg from '../../assets/avatar.jpg';
import profileBanner from '../../assets/profile-banner.png';
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../../data/portfolio';
import type { ThemePalette } from '../../data/themes';
import type { AppId } from '../../types/window';

/* ---------------- ABOUT APP ---------------- */
export const AboutApp: React.FC<{
  theme: ThemePalette;
  onOpenApp: (appId: AppId) => void;
}> = ({ theme, onOpenApp }) => {
  return (
    <div
      className="h-full overflow-y-auto hypr-scroll p-5 space-y-4"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
    >
      {/* Hero Card with Banner & Avatar */}
      <div
        className="rounded-2xl border overflow-hidden"
        style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
      >
        <div className="h-28 sm:h-36 relative overflow-hidden">
          <img
            src={profileBanner}
            alt="Profile banner"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to top, ${theme.swatches[0]}dd 0%, transparent 70%)`,
            }}
          />
          <div
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold backdrop-blur-md border"
            style={{
              backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 78%, transparent)`,
              borderColor: `color-mix(in srgb, ${theme.swatches[3]} 45%, transparent)`,
              color: theme.swatches[4],
            }}
          >
            <Sparkles className="w-3 h-3" style={{ color: theme.swatches[3] }} />
            <span>{PROFILE.availability}</span>
          </div>
        </div>

        <div className="px-5 pb-5 -mt-10 relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="relative shrink-0">
                <img
                  src={avatarImg}
                  alt={PROFILE.fullName}
                  className="w-20 h-20 rounded-2xl border-[3px] object-cover shadow-xl"
                  style={{ borderColor: theme.swatches[3], backgroundColor: theme.swatches[0] }}
                />
                <span
                  className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-[2.5px]"
                  style={{ borderColor: 'var(--app-surface)' }}
                  title="Online"
                />
              </div>
              <div className="pt-8 min-w-0">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
                  {PROFILE.fullName}
                </h1>
                <p className="text-xs sm:text-sm font-bold opacity-80">{PROFILE.role}</p>
                <p className="text-[11px] opacity-65 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 shrink-0" /> {PROFILE.location} • @{PROFILE.host}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'GitHub', href: `https://${PROFILE.github}` },
                { label: 'Instagram', href: `https://${PROFILE.instagram}` },
                { label: 'LinkedIn', href: `https://${PROFILE.linkedin}` },
                { label: 'Hugging Face', href: `https://${PROFILE.huggingface}` },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-bold transition hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--card-muted)',
                    borderColor: 'var(--card-border)',
                  }}
                >
                  <span>{s.label}</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bio + System Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
        <div
          className="lg:col-span-2 rounded-2xl border p-4 flex flex-col justify-between"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          <div>
            <h2 className="text-sm font-extrabold mb-1.5">Tentang Saya</h2>
            <p className="text-xs sm:text-sm leading-relaxed opacity-85">{PROFILE.bio}</p>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              onClick={() => onOpenApp('projects')}
              className="px-3 py-1.5 rounded-xl border text-xs font-extrabold transition hover:brightness-95 cursor-pointer"
              style={{
                backgroundColor: theme.swatches[3],
                borderColor: 'var(--card-border)',
                color: theme.swatches[0],
              }}
            >
              Lihat Proyek Unggulan
            </button>
            <button
              onClick={() => onOpenApp('terminal')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold hover:brightness-95 cursor-pointer"
              style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
            >
              <Terminal className="w-3.5 h-3.5" /> Buka Terminal
            </button>
            <button
              onClick={() => onOpenApp('resume')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold hover:brightness-95 cursor-pointer"
              style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
            >
              <FileText className="w-3.5 h-3.5" /> Resume
            </button>
            <button
              onClick={() => onOpenApp('contact')}
              className="px-3 py-1.5 rounded-xl border text-xs font-extrabold hover:brightness-95 cursor-pointer"
              style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
            >
              Hubungi Saya
            </button>
          </div>
        </div>

        <div
          className="rounded-2xl border p-4 space-y-2"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          <h2 className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} /> Environment
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5 text-xs">
            {[
              { k: 'Distro', v: PROFILE.distro },
              { k: 'WM', v: PROFILE.desktop },
              { k: 'Shell', v: PROFILE.shell },
              { k: 'Kernel', v: PROFILE.kernel },
            ].map((spec) => (
              <div
                key={spec.k}
                className="flex items-center justify-between px-2.5 py-1.5 rounded-xl"
                style={{ backgroundColor: 'var(--card-muted)' }}
              >
                <span className="opacity-65 text-[11px] font-bold">{spec.k}</span>
                <span className="font-mono-code font-bold text-[11px]">{spec.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border p-4"
            style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
          >
            <h3 className="text-xs font-extrabold uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} /> {group.category}
            </h3>
            <div className="space-y-2.5">
              {group.items.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-[11px] font-bold mb-1">
                    <span>{skill.name}</span>
                    <span className="opacity-60">{skill.note}</span>
                  </div>
                  <div
                    className="h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--card-muted)' }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%`, backgroundColor: theme.swatches[3] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- PROJECTS APP ---------------- */
export const ProjectsApp: React.FC<{ theme: ThemePalette }> = ({ theme }) => {
  const [filter, setFilter] = useState<string>('All');
  const categories = ['All', 'Web & UI', 'Backend & Cloud', 'Systems & CLI'];

  const filtered =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div
      className="h-full overflow-y-auto hypr-scroll p-5 space-y-4"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-black">Proyek Unggulan</h1>
          <p className="text-xs opacity-70">
            Koleksi karya pilihan — web architecture, systems tooling, dan cloud engineering.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className="px-3 py-1 rounded-full border text-[11px] font-extrabold transition cursor-pointer"
              style={{
                borderColor: 'var(--card-border)',
                backgroundColor: filter === cat ? theme.swatches[3] : 'var(--app-surface)',
                color: filter === cat ? theme.swatches[0] : undefined,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filtered.map((project) => (
          <div
            key={project.id}
            className="rounded-2xl border p-4 flex flex-col justify-between transition hover:-translate-y-0.5"
            style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span
                  className="text-[10px] font-extrabold px-2 py-0.5 rounded-full border"
                  style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
                >
                  {project.category} • {project.year}
                </span>
                <span className="text-[10px] font-mono-code font-bold opacity-70">
                  {project.metrics}
                </span>
              </div>
              <h2 className="text-base font-black">{project.name}</h2>
              <p className="text-xs font-semibold opacity-75 mb-2">{project.tagline}</p>
              <p className="text-xs leading-relaxed opacity-85 mb-3">{project.summary}</p>

              <ul className="space-y-1 mb-3">
                {project.highlights.map((h) => (
                  <li key={h} className="text-[11px] flex items-start gap-1.5">
                    <span className="font-black" style={{ color: theme.swatches[3] }}>
                      ▸
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex flex-wrap gap-1 mb-3">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md text-[10px] font-mono-code font-bold border"
                    style={{
                      backgroundColor: 'var(--card-muted)',
                      borderColor: 'var(--card-border)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div
                className="flex items-center gap-2 pt-2 border-t"
                style={{ borderColor: 'var(--card-border)' }}
              >
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl border text-[11px] font-extrabold hover:brightness-95"
                  style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
                >
                  <GitBranch className="w-3.5 h-3.5" /> Source
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl border text-[11px] font-extrabold hover:brightness-95"
                  style={{
                    backgroundColor: theme.swatches[3],
                    borderColor: 'var(--card-border)',
                    color: theme.swatches[0],
                  }}
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- RESUME APP ---------------- */
export const ResumeApp: React.FC<{ theme: ThemePalette }> = ({ theme }) => {
  return (
    <div
      className="h-full overflow-y-auto hypr-scroll p-5 space-y-4"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-black">Curriculum Vitae — {PROFILE.fullName}</h1>
          <p className="text-xs opacity-70">{PROFILE.role} • {PROFILE.location}</p>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold cursor-pointer hover:brightness-95"
          style={{
            backgroundColor: theme.swatches[3],
            borderColor: 'var(--card-border)',
            color: theme.swatches[0],
          }}
        >
          <Download className="w-3.5 h-3.5" /> Print / PDF
        </button>
      </div>

      {/* Experience Timeline */}
      <div className="space-y-3">
        <h2 className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5">
          <Briefcase className="w-3.5 h-3.5" /> Pengalaman Kerja
        </h2>
        {EXPERIENCES.map((exp) => (
          <div
            key={exp.role + exp.company}
            className="rounded-2xl border p-4"
            style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-1">
              <h3 className="text-sm font-black">{exp.role}</h3>
              <span
                className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded-full border"
                style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
              >
                {exp.period}
              </span>
            </div>
            <p className="text-xs font-bold opacity-75 mb-2">
              {exp.company} • {exp.location}
            </p>
            <p className="text-xs opacity-85 mb-2">{exp.summary}</p>
            <ul className="space-y-1">
              {exp.achievements.map((a) => (
                <li key={a} className="text-xs flex items-start gap-1.5">
                  <span style={{ color: theme.swatches[3] }}>•</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div
        className="rounded-2xl border p-4"
        style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
      >
        <h2 className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 mb-2.5">
          <Award className="w-3.5 h-3.5" /> Sertifikasi &amp; Pendidikan
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div
            className="p-2.5 rounded-xl border"
            style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
          >
            <div className="font-extrabold">Certified Kubernetes Administrator (CKA)</div>
            <div className="opacity-70 text-[11px]">CNCF • 2025</div>
          </div>
          <div
            className="p-2.5 rounded-xl border"
            style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
          >
            <div className="font-extrabold">AWS Solutions Architect – Associate</div>
            <div className="opacity-70 text-[11px]">Amazon Web Services • 2024</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- CONTACT APP ---------------- */
export const ContactApp: React.FC<{ theme: ThemePalette }> = ({ theme }) => {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setTimeout(() => {
      setForm({ name: '', email: '', message: '' });
    }, 400);
  };

  return (
    <div
      className="h-full overflow-y-auto hypr-scroll p-5 space-y-4"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
    >
      <div>
        <h1 className="text-lg font-black">Mari Berkolaborasi</h1>
        <p className="text-xs opacity-75">
          Terbuka untuk diskusi proyek full-stack, arsitektur sistem, atau peran engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <button
          onClick={() => {
            navigator.clipboard?.writeText(PROFILE.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="flex items-center justify-between p-3 rounded-xl border hover:brightness-95 cursor-pointer"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          <span className="flex items-center gap-2 font-bold truncate">
            <Mail className="w-4 h-4 shrink-0" /> {PROFILE.email}
          </span>
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 opacity-60" />}
        </button>

        <a
          href={`https://${PROFILE.github}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 p-3 rounded-xl border font-bold hover:brightness-95"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          <GitBranch className="w-4 h-4 shrink-0" /> GitHub
        </a>

        <a
          href={`https://${PROFILE.linkedin}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 p-3 rounded-xl border font-bold hover:brightness-95"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          <Globe className="w-4 h-4 shrink-0" /> LinkedIn
        </a>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border p-4 space-y-3"
        style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
      >
        {sent ? (
          <div className="py-6 text-center space-y-2">
            <div
              className="w-10 h-10 rounded-full mx-auto flex items-center justify-center border"
              style={{
                backgroundColor: theme.swatches[3],
                borderColor: 'var(--card-border)',
                color: theme.swatches[0],
              }}
            >
              <Check className="w-5 h-5" />
            </div>
            <p className="font-extrabold text-sm">Pesan Terkirim (Simulasi Dummy)!</p>
            <p className="text-xs opacity-75">
              Terima kasih sudah menghubungi {PROFILE.name}.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="px-3 py-1 rounded-xl border text-xs font-bold cursor-pointer"
              style={{ borderColor: 'var(--card-border)' }}
            >
              Kirim Pesan Lain
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-extrabold mb-1">Nama</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Nama Anda"
                  className="w-full px-3 py-2 rounded-xl border text-xs outline-none bg-transparent"
                  style={{ borderColor: 'var(--card-border)' }}
                />
              </div>
              <div>
                <label className="block text-[11px] font-extrabold mb-1">Email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="email@domain.com"
                  className="w-full px-3 py-2 rounded-xl border text-xs outline-none bg-transparent"
                  style={{ borderColor: 'var(--card-border)' }}
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-extrabold mb-1">Pesan</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Ceritakan tentang proyek atau kolaborasi yang ingin Anda bangun..."
                className="w-full px-3 py-2 rounded-xl border text-xs outline-none resize-none bg-transparent"
                style={{ borderColor: 'var(--card-border)' }}
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-extrabold hover:brightness-95 cursor-pointer"
              style={{
                backgroundColor: theme.swatches[3],
                borderColor: 'var(--card-border)',
                color: theme.swatches[0],
              }}
            >
              <Send className="w-3.5 h-3.5" /> Kirim Pesan
            </button>
          </>
        )}
      </form>
    </div>
  );
};
