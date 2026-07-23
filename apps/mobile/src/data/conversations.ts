import { Conversation, Message } from '../types';

export const demoConversations: Conversation[] = [
  { id: 'aziz', kind: 'direct', contactId: 'aziz', title: 'Aziz Karimov', subtitle: 'Yaxshi, unda soat 18:00 da gaplashamiz', time: '14:32', unread: 2, avatarColor: '#5B7CFA', initials: 'AK', updatedAt: 5 },
  { id: 'product', kind: 'group', title: 'Product Team', subtitle: 'Madina: Yangi build TestFlight’da', time: '13:08', unread: 5, avatarColor: '#875BF7', initials: 'PT', muted: true, updatedAt: 4 },
  { id: 'news', kind: 'channel', title: 'Analog News', subtitle: 'Ilovaning yangi versiyasi chiqdi 🚀', time: 'Kecha', unread: 0, avatarColor: '#12B76A', initials: 'AN', verified: true, updatedAt: 3 },
  { id: 'dilshod', kind: 'direct', contactId: 'dilshod', title: 'Dilshod', subtitle: 'Rasm', time: 'Du', unread: 0, avatarColor: '#F79009', initials: 'D', updatedAt: 2 },
  { id: 'design', kind: 'group', title: 'Design Community', subtitle: 'Siz: Figma faylini yubordim', time: 'Yak', unread: 0, avatarColor: '#EE46BC', initials: 'DC', updatedAt: 1 },
];

export const demoMessages: Record<string, Message[]> = {
  aziz: [
    { id: 'aziz-1', text: 'Salom, loyiha bo‘yicha yangiliklar bormi?', time: '14:27', mine: false },
    { id: 'aziz-2', text: 'Ha, asosiy chat flow tayyor bo‘lyapti.', time: '14:29', mine: true, read: true },
    { id: 'aziz-3', text: 'Yaxshi, unda soat 18:00 da gaplashamiz', time: '14:32', mine: false },
  ],
  product: [
    { id: 'product-1', text: 'Bugungi sprint natijalarini yubordim.', time: '12:44', mine: true, read: true },
    { id: 'product-2', text: 'Yangi build TestFlight’da', time: '13:08', mine: false },
  ],
  news: [{ id: 'news-1', text: 'Ilovaning yangi versiyasi chiqdi 🚀', time: 'Kecha, 19:20', mine: false }],
  dilshod: [{ id: 'dilshod-1', text: 'Rasmni ko‘rdingmi?', time: 'Du, 16:02', mine: false }],
  design: [{ id: 'design-1', text: 'Figma faylini yubordim', time: 'Yak, 11:41', mine: true, read: true }],
};
