export type ConversationKind = 'direct' | 'group' | 'channel';

export type Contact = {
  id: string;
  firstName: string;
  lastName?: string;
  phoneNumber: string;
  username?: string;
  initials: string;
  avatarColor: string;
  isRegistered: boolean;
  isOnline: boolean;
  lastSeen?: string;
};

export type Message = {
  id: string;
  text: string;
  time: string;
  mine: boolean;
  read?: boolean;
};

export type Conversation = {
  id: string;
  kind: ConversationKind;
  contactId?: string;
  title: string;
  subtitle: string;
  time: string;
  unread: number;
  avatarColor: string;
  initials: string;
  updatedAt: number;
  verified?: boolean;
  muted?: boolean;
};
