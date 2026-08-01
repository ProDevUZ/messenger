import { demoContacts } from '../data/contacts';
import type { Contact, Conversation, Message } from '../types';

export type HistoryState = {
  nextCursor: string | null;
  loaded: boolean;
  loading: boolean;
  error: string | null;
};

export type AppState = {
  contacts: Contact[];
  conversations: Conversation[];
  messages: Record<string, Message[]>;
  history: Record<string, HistoryState>;
  conversationsLoading: boolean;
  conversationsError: string | null;
};

export const initialState: AppState = {
  contacts: demoContacts,
  conversations: [],
  messages: {},
  history: {},
  conversationsLoading: true,
  conversationsError: null,
};
