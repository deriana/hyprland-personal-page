import React from 'react';
import { AudioLines, Cpu, Server, Sparkles, Terminal } from 'lucide-react';
import {
  siDocker,
  siGithub,
  siGithubactions,
  siGmail,
  siGo,
  siHuggingface,
  siInstagram,
  siKubernetes,
  siLaravel,
  siLinux,
  siMysql,
  siNodedotjs,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siRust,
  siSpringboot,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons';
import type { CapabilityGroup, ToolIconKey } from '../../features/landing/data/landingData';

interface BrandIconProps {
  icon: SimpleIcon;
  className?: string;
}

export const BrandIcon: React.FC<BrandIconProps> = ({
  icon,
  className = 'w-3.5 h-3.5 shrink-0 fill-current',
}) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d={icon.path} />
  </svg>
);

export const LinkedInIcon: React.FC<{ className?: string }> = ({
  className = 'w-3.5 h-3.5 shrink-0 fill-current',
}) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export type SocialPlatform = 'Email' | 'GitHub' | 'LinkedIn' | 'Instagram' | 'Hugging Face';

const SOCIAL_SIMPLE_ICONS: Partial<Record<SocialPlatform, SimpleIcon>> = {
  Email: siGmail,
  GitHub: siGithub,
  Instagram: siInstagram,
  'Hugging Face': siHuggingface,
};

export const SocialIcon: React.FC<{ platform: SocialPlatform; className?: string }> = ({
  platform,
  className = 'w-3.5 h-3.5 shrink-0 fill-current',
}) => {
  const icon = SOCIAL_SIMPLE_ICONS[platform];
  if (icon) {
    return <BrandIcon icon={icon} className={className} />;
  }
  return <LinkedInIcon className={className} />;
};

const TOOL_SIMPLE_ICONS: Partial<Record<ToolIconKey, SimpleIcon>> = {
  springboot: siSpringboot,
  go: siGo,
  laravel: siLaravel,
  node: siNodedotjs,
  ts: siTypescript,
  react: siReact,
  linux: siLinux,
  docker: siDocker,
  kubernetes: siKubernetes,
  cicd: siGithubactions,
  postgres: siPostgresql,
  mysql: siMysql,
  redis: siRedis,
  python: siPython,
  pytorch: siPytorch,
  huggingface: siHuggingface,
  rust: siRust,
};

export const ToolIcon: React.FC<{ icon: ToolIconKey; className?: string }> = ({
  icon,
  className = 'w-3.5 h-3.5 shrink-0 opacity-85',
}) => {
  const brandIcon = TOOL_SIMPLE_ICONS[icon];
  if (brandIcon) {
    return <BrandIcon icon={brandIcon} className={`${className} fill-current`} />;
  }
  if (icon === 'audio') {
    return <AudioLines className={className} />;
  }
  return <Cpu className={className} />;
};

export const CategoryIcon: React.FC<{ categoryKey: CapabilityGroup['categoryKey'] }> = ({
  categoryKey,
}) => {
  switch (categoryKey) {
    case 'backend':
      return <Server className="w-4 h-4" />;
    case 'infra':
      return <Terminal className="w-4 h-4" />;
    case 'ai':
      return <Sparkles className="w-4 h-4" />;
  }
};
