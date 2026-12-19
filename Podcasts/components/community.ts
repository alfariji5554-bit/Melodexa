import { MessageCircle, Music2, Send } from 'lucide-react';
import type React from 'react';

export interface CommunityLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

// WhatsApp stays empty on purpose: fill handle and href to turn the link on.
export const COMMUNITY_LINKS: CommunityLink[] = [
  { id: 'whatsapp', label: 'Saluran WhatsApp', handle: '', href: '', icon: MessageCircle },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@thisisgntng',
    href: 'https://www.tiktok.com/@thisisgntng',
    icon: Music2,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    handle: '@alfaxone1',
    href: 'https://t.me/alfaxone1',
    icon: Send,
  },
];
