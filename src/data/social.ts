export type SocialId = 'linkedin' | 'github' | 'youtube' | 'instagram' | 'tiktok';

export const SOCIAL: { id: SocialId; href: string; label: string }[] = [
  { id: 'linkedin', href: 'https://www.linkedin.com/in/jennifferlinof/', label: 'LinkedIn' },
  { id: 'github', href: 'https://github.com/jenniffermartinsf', label: 'GitHub' },
  { id: 'youtube', href: 'https://www.youtube.com/@jenniffermartinsf', label: 'YouTube' },
  { id: 'instagram', href: 'https://www.instagram.com/jennimartinsf/', label: 'Instagram' },
  { id: 'tiktok', href: 'https://www.tiktok.com/@jennimartinsf', label: 'TikTok' },
];

export const socialById = (id: SocialId) => SOCIAL.find((s) => s.id === id)!;
