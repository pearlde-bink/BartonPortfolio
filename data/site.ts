import type { TextKey } from './i18n';

export const site = {
  name: 'Barton Nguyen',
  fullName: 'Nguyen Ngoc Tuan Binh',
  email: 'tuanbinhnguyenngoc@gmail.com',
  linkedin: 'https://linkedin.com/in/nntuanbinh/',
  // Ảnh chân dung: đặt file vào thư mục public/
  portrait: '/images/Avt.jpg',
};

export const navItems: { id: string; label: TextKey }[] = [
  { id: 'about', label: 'navAbout' },
  { id: 'experience', label: 'navExperience' },
  { id: 'projects', label: 'navProjects' },
  { id: 'tech-ptit', label: 'navTech' },
  { id: 'contact', label: 'navContact' },
];

export const contacts = [
  {
    badge: 'Gmail',
    tone: 'bg-mist',
    title: 'Email',
    detail: site.email,
    href: `mailto:${site.email}`,
  },
  {
    badge: 'LinkedIn',
    tone: 'bg-mist',
    title: 'LinkedIn',
    detail: 'linkedin.com/in/nntuanbinh/',
    href: 'https://linkedin.com/in/nntuanbinh/',
  },

  {
    badge: 'Facebook',
    tone: 'bg-sand',
    title: 'Facebook',
    detail: 'Nguyen Ngoc Tuan Binh',
    href: 'https://www.facebook.com/profile.php?id=100073646817374',
  },
  {
    badge: 'WhatsApp',
    tone: 'bg-sage',
    title: 'WhatsApp',
    detail: '+84 975 604 770',
    href: 'https://wa.me/84975604770',
  },
  {
    badge: 'Telegram',
    tone: 'bg-mist',
    title: 'Telegram',
    detail: '@bartonsotatek',
    href: 'https://t.me/+84975604770',
  },
];
