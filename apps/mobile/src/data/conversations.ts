// Stage 1 visual fixtures are intentionally isolated from the authenticated
// production messaging store. They remain available for design reference only.
export const demoConversations = [
  { id: 'aziz', kind: 'direct', title: 'Aziz Karimov', subtitle: 'Demo xabar' },
  { id: 'product', kind: 'group', title: 'Product Team', subtitle: 'Demo guruh' },
  { id: 'news', kind: 'channel', title: 'Analog News', subtitle: 'Demo kanal' },
] as const;

export const demoMessages = {
  aziz: [
    { id: 'aziz-1', text: 'Stage 1 demo xabari', mine: false },
    { id: 'aziz-2', text: 'Bu production store’ga yuklanmaydi.', mine: true },
  ],
} as const;
