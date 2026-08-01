export type ConversationKind = 'direct';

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

export type MessageStatus = 'sending' | 'sent' | 'failed';

export type Message = {
  id: string;
  conversationId: string;
  senderId: string;
  clientMessageId: string;
  text: string;
  createdAt: string;
  time: string;
  mine: boolean;
  status: MessageStatus;
};

export type Conversation = {
  id: string;
  kind: 'direct';
  peerId: string;
  peerPhoneNumber: string;
  contactId?: string;
  title: string;
  subtitle: string;
  time: string;
  unread: number;
  avatarColor: string;
  initials: string;
  updatedAt: number;
};
