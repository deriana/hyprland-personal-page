import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  GitBranch,
  Globe,
  Mail,
  MapPin,
  Send,
  Sparkles,
  Terminal,
} from 'lucide-react';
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
      className="h-full overflow-y-auto hypr-scroll p-5 space-y-5"
      style={{ backgroundColor: '#FAF6F9', color: theme.swatches[0] }}
    >
      {/* Hero Banner */}
      <div
        className="rounded-2xl border-2 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        style={{
          background: `linear-gradient(135deg, ${theme.swatches[4]}, ${theme.swatches[3]})`,
          borderColor: theme.swatches[0],
        }}
      >
        <div
          className="w-20 h-20 rounded-2xl border-[2.5px] flex items-center justify-center text-3xl font-black shrink-0 shadow-md"
          style={{
            backgroundColor: theme.swatches[1],
            color: theme.swatches[4],
            borderColor: theme.swatches[0],
          }}
        >
          {PROFILE.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border mb-1.5 bg-white"
            style={{ borderColor: theme.swatches[0] }}
          >
            <Sparkles className="w-3 h-3" /> {PROFILE.availability}
          </div>
          <h1 className="text-2xl font-black tracking-tight">{PROFILE.fullName}</h1>
          <p className="text-sm font-bold opacity-80">{PROFILE.role}</p>
          <p className="text-xs opacity-70 flex items-center gap-1 mt-1">
            <MapPin className="w-3.5 h-3.5" /> {PROFILE.location} • {PROFILE.distro} / {PROFILE.desktop}
          </p>
        </div>
      </div>

      {/* Bio */}
      <div className="rounded-2xl border-2 bg-white p-4" style={{ borderColor: theme.swatches[0] }}>
        <h2 className="text-sm font-extrabold mb-1.5">Tentang Saya</h2>
        <p className="text-xs sm:text-sm leading-relaxed opacity-85">{PROFILE.bio}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          <button
            onClick={() => onOpenApp('projects')}
            className="px-3 py-1.5 rounded-xl border-2 text-xs font-extrabold transition hover:brightness-95 cursor-pointer"
            style={{ backgroundColor: theme.swatches[3], borderColor: theme.swatches[0] }}
          >
            Lihat Proyek Unggulan
          </button>
          <button
            onClick={() => onOpenApp('terminal')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 text-xs font-extrabold bg-white hover:bg-black/5 cursor-pointer"
            style={{ borderColor: theme.swatches[0] }}
          >
            <Terminal className="w-3.5 h-3.5" /> Buka Terminal
          </button>
          <button
            onClick={() => onOpenApp('contact')}
            className="px-3 py-1.5 rounded-xl border-2 text-xs font-extrabold bg-white hover:bg-black/5 cursor-pointer"
            style={{ borderColor: theme.swatches[0] }}
          >
            Hubungi Saya
          </button>
        </div>
      </div>

      {/* Skills Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border-2 bg-white p-4"
            style={{ borderColor: theme.swatches[0] }}
          >
            <h3 className="text-xs font-extrabold uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5" /> {group.category}
            </h3>
            <div className="space-y-2.5">
              {group.items.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-[11px] font-bold mb-1">
                    <span>{skill.name}</span>
                    <span className="opacity-60">{skill.note}</span>
                  </div>
                  <div
                    className="h-2 rounded-full border overflow-hidden"
                    style={{ borderColor: theme.swatches[0], backgroundColor: theme.swatches[4] }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${skill.level}%`, backgroundColor: theme.swatches[2] }}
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
      style={{ backgroundColor: '#FAF6F9', color: theme.swatches[0] }}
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
              className="px-3 py-1 rounded-full border-2 text-[11px] font-extrabold transition cursor-pointer"
              style={{
                borderColor: theme.swatches[0],
                backgroundColor: filter === cat ? theme.swatches[1] : '#fff',
                color: filter === cat ? '#fff' : theme.swatches[0],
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
            className="rounded-2xl border-2 bg-white p-4 flex flex-col justify-between transition hover:-translate-y-0.5"
            style={{ borderColor: theme.swatches[0] }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span
                  className="text-[10px] font-extrabold px-2 py-0.5 rounded-full border"
                  style={{ backgroundColor: theme.swatches[4], borderColor: theme.swatches[0] }}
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
                    <span className="font-black" style={{ color: theme.swatches[2] }}>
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
                      backgroundColor: theme.swatches[4],
                      borderColor: `color-mix(in srgb, ${theme.swatches[0]} 30%, transparent)`,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-black/10">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl border-2 text-[11px] font-extrabold bg-white hover:bg-black/5"
                  style={{ borderColor: theme.swatches[0] }}
                >
                  <GitBranch className="w-3.5 h-3.5" /> Source
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl border-2 text-[11px] font-extrabold hover:brightness-95"
                  style={{ backgroundColor: theme.swatches[3], borderColor: theme.swatches[0] }}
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
      style={{ backgroundColor: '#FAF6F9', color: theme.swatches[0] }}
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-black">Curriculum Vitae — {PROFILE.fullName}</h1>
          <p className="text-xs opacity-70">{PROFILE.role} • {PROFILE.location}</p>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 text-xs font-extrabold cursor-pointer hover:brightness-95"
          style={{ backgroundColor: theme.swatches[3], borderColor: theme.swatches[0] }}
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
            className="rounded-2xl border-2 bg-white p-4"
            style={{ borderColor: theme.swatches[0] }}
          >
            <div className="flex flex-wrap items-center justify-between gap-1">
              <h3 className="text-sm font-black">{exp.role}</h3>
              <span
                className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded-full border"
                style={{ backgroundColor: theme.swatches[4], borderColor: theme.swatches[0] }}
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
                  <span style={{ color: theme.swatches[2] }}>•</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className="rounded-2xl border-2 bg-white p-4" style={{ borderColor: theme.swatches[0] }}>
        <h2 className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 mb-2.5">
          <Award className="w-3.5 h-3.5" /> Sertifikasi & Pendidikan
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div className="p-2.5 rounded-xl border bg-black/[0.02]" style={{ borderColor: theme.swatches[0] }}>
            <div className="font-extrabold">Certified Kubernetes Administrator (CKA)</div>
            <div className="opacity-70 text-[11px]">CNCF • 2025</div>
          </div>
          <div className="p-2.5 rounded-xl border bg-black/[0.02]" style={{ borderColor: theme.swatches[0] }}>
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
      style={{ backgroundColor: '#FAF6F9', color: theme.swatches[0] }}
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
          className="flex items-center justify-between p-3 rounded-xl border-2 bg-white hover:brightness-95 cursor-pointer"
          style={{ borderColor: theme.swatches[0] }}
        >
          <span className="flex items-center gap-2 font-bold truncate">
            <Mail className="w-4 h-4 shrink-0" /> {PROFILE.email}
          </span>
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 opacity-60" />}
        </button>

        <a
          href={`https://${PROFILE.github}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 p-3 rounded-xl border-2 bg-white font-bold hover:brightness-95"
          style={{ borderColor: theme.swatches[0] }}
        >
          <GitBranch className="w-4 h-4 shrink-0" /> GitHub
        </a>

        <a
          href={`https://${PROFILE.linkedin}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 p-3 rounded-xl border-2 bg-white font-bold hover:brightness-95"
          style={{ borderColor: theme.swatches[0] }}
        >
          <Globe className="w-4 h-4 shrink-0" /> LinkedIn
        </a>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border-2 bg-white p-4 space-y-3"
        style={{ borderColor: theme.swatches[0] }}
      >
        {sent ? (
          <div className="py-6 text-center space-y-2">
            <div
              className="w-10 h-10 rounded-full mx-auto flex items-center justify-center border-2"
              style={{ backgroundColor: theme.swatches[3], borderColor: theme.swatches[0] }}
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
              style={{ borderColor: theme.swatches[0] }}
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
                  className="w-full px-3 py-2 rounded-xl border-2 text-xs outline-none"
                  style={{ borderColor: theme.swatches[0] }}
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
                  className="w-full px-3 py-2 rounded-xl border-2 text-xs outline-none"
                  style={{ borderColor: theme.swatches[0] }}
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
                className="w-full px-3 py-2 rounded-xl border-2 text-xs outline-none resize-none"
                style={{ borderColor: theme.swatches[0] }}
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 text-xs font-extrabold hover:brightness-95 cursor-pointer"
              style={{ backgroundColor: theme.swatches[3], borderColor: theme.swatches[0] }}
            >
              <Send className="w-3.5 h-3.5" /> Kirim Pesan
            </button>
          </>
        )}
      </form>
    </div>
  );
};
