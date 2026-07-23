import { PropsWithChildren, createContext, useCallback, useContext, useMemo, useReducer } from 'react';
import { appReducer, initialState, prepareDirectConversation } from './reducer';
import type { AppState } from './reducer';

type AppStore = AppState & {
  createDirectConversation: (contactId: string) => string;
  sendMessage: (conversationId: string, text: string) => void;
  markConversationRead: (conversationId: string) => void;
};


const AppStoreContext = createContext<AppStore | null>(null);
let messageSequence = 0;

export function AppStoreProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const createDirectConversation = useCallback(
    (contactId: string) => {
      const prepared = prepareDirectConversation(state, contactId, Date.now());
      if (prepared.action) dispatch(prepared.action);
      return prepared.conversationId;
    },
    [state.contacts, state.conversations],
  );

  const sendMessage = useCallback((conversationId: string, rawText: string) => {
    const text = rawText.trim();
    if (!text) return;
    messageSequence += 1;
    const now = Date.now();
    const time = new Date(now).toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
    dispatch({
      type: 'sendMessage',
      conversationId,
      now,
      message: { id: `${conversationId}:${now}:${messageSequence}`, text, time, mine: true, read: false },
    });
  }, []);

  const markConversationRead = useCallback((conversationId: string) => {
    dispatch({ type: 'markConversationRead', conversationId });
  }, []);

  const value = useMemo<AppStore>(
    () => ({ ...state, createDirectConversation, sendMessage, markConversationRead }),
    [createDirectConversation, markConversationRead, sendMessage, state],
  );

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore(): AppStore {
  const store = useContext(AppStoreContext);
  if (!store) throw new Error('useAppStore AppStoreProvider ichida ishlatilishi kerak.');
  return store;
}
