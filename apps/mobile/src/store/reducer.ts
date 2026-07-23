import { demoContacts } from '../data/contacts';
import { demoConversations, demoMessages } from '../data/conversations';
import { Contact, Conversation, Message } from '../types';

export type AppState = {
  contacts: Contact[];
  conversations: Conversation[];
  messages: Record<string, Message[]>;
};

export type AppAction =
  | { type: 'createDirectConversation'; contact: Contact; conversationId: string; now: number }
  | { type: 'sendMessage'; conversationId: string; message: Message; now: number }
  | { type: 'markConversationRead'; conversationId: string };

export const initialState: AppState = {
  contacts: demoContacts,
  conversations: demoConversations,
  messages: demoMessages,
};

export function findDirectConversation(state: AppState, contactId: string): Conversation | undefined {
  return state.conversations.find(
    (conversation) => conversation.kind === 'direct' && conversation.contactId === contactId,
  );
}

export function prepareDirectConversation(
  state: AppState,
  contactId: string,
  now: number,
): { conversationId: string; action?: AppAction } {
  const existing = findDirectConversation(state, contactId);
  if (existing) return { conversationId: existing.id };

  const contact = state.contacts.find((item) => item.id === contactId);
  if (!contact || !contact.isRegistered) {
    throw new Error('Ro‘yxatdan o‘tmagan kontakt uchun chat yaratib bo‘lmaydi.');
  }

  const conversationId = `direct:${contactId}`;
  return {
    conversationId,
    action: { type: 'createDirectConversation', contact, conversationId, now },
  };
}

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'createDirectConversation': {
      if (findDirectConversation(state, action.contact.id)) return state;

      const title = [action.contact.firstName, action.contact.lastName].filter(Boolean).join(' ');
      const conversation: Conversation = {
        id: action.conversationId,
        kind: 'direct',
        contactId: action.contact.id,
        title,
        subtitle: 'Hali xabarlar yo‘q',
        time: '',
        unread: 0,
        avatarColor: action.contact.avatarColor,
        initials: action.contact.initials,
        updatedAt: action.now,
      };

      return {
        ...state,
        conversations: [conversation, ...state.conversations],
        messages: { ...state.messages, [conversation.id]: [] },
      };
    }
    case 'sendMessage': {
      const conversation = state.conversations.find((item) => item.id === action.conversationId);
      if (!conversation) return state;

      return {
        ...state,
        conversations: state.conversations.map((item) =>
          item.id === action.conversationId
            ? { ...item, subtitle: action.message.text, time: action.message.time, updatedAt: action.now }
            : item,
        ),
        messages: {
          ...state.messages,
          [action.conversationId]: [...(state.messages[action.conversationId] ?? []), action.message],
        },
      };
    }
    case 'markConversationRead': {
      const conversation = state.conversations.find((item) => item.id === action.conversationId);
      if (!conversation || conversation.unread === 0) return state;

      return {
        ...state,
        conversations: state.conversations.map((item) =>
          item.id === action.conversationId ? { ...item, unread: 0 } : item,
        ),
      };
    }
  }
}
