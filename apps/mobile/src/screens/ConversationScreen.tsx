import { useEffect, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Avatar } from '../components/Avatar';
import { RootStackParamList } from '../navigation/types';
import { useAppStore } from '../store/AppStore';

type Props = NativeStackScreenProps<RootStackParamList, 'Conversation'>;

export function ConversationScreen({ navigation, route }: Props) {
  const { contacts, conversations, markConversationRead, messages, sendMessage } = useAppStore();
  const [draft, setDraft] = useState('');
  const conversation = conversations.find((item) => item.id === route.params.conversationId);
  const conversationMessages = messages[route.params.conversationId] ?? [];

  useEffect(() => {
    markConversationRead(route.params.conversationId);
  }, [markConversationRead, route.params.conversationId]);

  if (!conversation) {
    return (
      <SafeAreaView style={styles.missingScreen}>
        <Text style={styles.missingTitle}>Chat topilmadi</Text>
        <Pressable onPress={() => navigation.goBack()}><Text style={styles.missingBack}>Orqaga qaytish</Text></Pressable>
      </SafeAreaView>
    );
  }

  const contact = conversation.contactId ? contacts.find((item) => item.id === conversation.contactId) : undefined;
  const status = conversation.kind === 'direct'
    ? contact?.isOnline ? 'hozir onlayn' : contact?.lastSeen ? `oxirgi faollik: ${contact.lastSeen}` : 'oflayn'
    : conversation.kind === 'group' ? '128 a’zo' : '2 840 obunachi';

  function send() {
    const text = draft.trim();
    if (!text) return;
    sendMessage(route.params.conversationId, text);
    setDraft('');
  }

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={0}>
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={14} accessibilityLabel="Orqaga"><Text style={styles.back}>‹</Text></Pressable>
          <Avatar initials={conversation.initials} color={conversation.avatarColor} size={38} />
          <View style={styles.heading}>
            <Text numberOfLines={1} style={styles.title}>{conversation.title}</Text>
            <Text numberOfLines={1} style={[styles.status, contact?.isOnline && styles.online]}>{status}</Text>
          </View>
          <Text style={styles.more}>•••</Text>
        </View>

        <FlatList
          data={conversationMessages}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[styles.messages, conversationMessages.length === 0 && styles.emptyMessages]}
          ListEmptyComponent={
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>Yangi suhbat</Text>
              <Text style={styles.emptyText}>Birinchi xabarni yuborib suhbatni boshlang.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={[styles.bubble, item.mine ? styles.mine : styles.theirs]}>
              <Text style={styles.messageText}>{item.text}</Text>
              <View style={styles.meta}>
                <Text style={styles.messageTime}>{item.time}</Text>
                {item.mine ? <Text style={[styles.check, item.read && styles.read]}>{item.read ? '✓✓' : '✓'}</Text> : null}
              </View>
            </View>
          )}
        />

        {conversation.kind === 'channel' ? (
          <View style={styles.channelFooter}><Text style={styles.channelText}>Bildirishnomalar</Text></View>
        ) : (
          <View style={styles.composer}>
            <Text style={styles.attach}>＋</Text>
            <TextInput value={draft} onChangeText={setDraft} onSubmitEditing={send} placeholder="Xabar" placeholderTextColor="#98A2B3" multiline style={styles.input} />
            <Pressable onPress={send} disabled={!draft.trim()} style={[styles.send, !draft.trim() && styles.sendDisabled]}>
              <Text style={styles.sendText}>↑</Text>
            </Pressable>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#EEF3F7', flex: 1 },
  missingScreen: { alignItems: 'center', backgroundColor: '#FFFFFF', flex: 1, justifyContent: 'center' },
  missingTitle: { color: '#101828', fontSize: 20, fontWeight: '700' },
  missingBack: { color: '#1677FF', fontSize: 15, marginTop: 12 },
  header: { alignItems: 'center', backgroundColor: '#FFFFFF', borderBottomColor: '#EAECF0', borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: 'row', height: 58, paddingHorizontal: 12 },
  back: { color: '#1677FF', fontSize: 38, fontWeight: '300', lineHeight: 40, marginRight: 7 },
  heading: { flex: 1, marginLeft: 10 },
  title: { color: '#101828', fontSize: 16, fontWeight: '700' },
  status: { color: '#667085', fontSize: 12, marginTop: 2 },
  online: { color: '#12B76A' },
  more: { color: '#667085', fontSize: 18, letterSpacing: 1 },
  messages: { padding: 14, paddingTop: 24 },
  emptyMessages: { flexGrow: 1, justifyContent: 'center' },
  emptyCard: { alignSelf: 'center', backgroundColor: 'rgba(255,255,255,0.92)', borderRadius: 14, maxWidth: 280, paddingHorizontal: 18, paddingVertical: 14 },
  emptyTitle: { color: '#101828', fontSize: 16, fontWeight: '700', textAlign: 'center' },
  emptyText: { color: '#667085', fontSize: 13, lineHeight: 19, marginTop: 4, textAlign: 'center' },
  bubble: { borderRadius: 16, marginBottom: 8, maxWidth: '82%', paddingHorizontal: 12, paddingVertical: 8 },
  mine: { alignSelf: 'flex-end', backgroundColor: '#D9FDD3', borderBottomRightRadius: 5 },
  theirs: { alignSelf: 'flex-start', backgroundColor: '#FFFFFF', borderBottomLeftRadius: 5 },
  messageText: { color: '#101828', fontSize: 15, lineHeight: 21, paddingRight: 10 },
  meta: { alignItems: 'center', alignSelf: 'flex-end', flexDirection: 'row', marginLeft: 16, marginTop: 3 },
  messageTime: { color: '#667085', fontSize: 10 },
  check: { color: '#98A2B3', fontSize: 11, marginLeft: 3 },
  read: { color: '#1677FF' },
  composer: { alignItems: 'flex-end', backgroundColor: '#FFFFFF', borderTopColor: '#EAECF0', borderTopWidth: StyleSheet.hairlineWidth, flexDirection: 'row', minHeight: 58, paddingHorizontal: 10, paddingVertical: 8 },
  attach: { color: '#667085', fontSize: 28, marginBottom: 3, marginRight: 8 },
  input: { backgroundColor: '#F2F4F7', borderRadius: 20, color: '#101828', flex: 1, fontSize: 15, maxHeight: 100, minHeight: 40, paddingHorizontal: 15, paddingVertical: 9 },
  send: { alignItems: 'center', backgroundColor: '#1677FF', borderRadius: 20, height: 40, justifyContent: 'center', marginLeft: 8, width: 40 },
  sendDisabled: { backgroundColor: '#B2CCFF' },
  sendText: { color: '#FFFFFF', fontSize: 23, fontWeight: '700' },
  channelFooter: { alignItems: 'center', backgroundColor: '#FFFFFF', borderTopColor: '#EAECF0', borderTopWidth: StyleSheet.hairlineWidth, height: 54, justifyContent: 'center' },
  channelText: { color: '#1677FF', fontSize: 15, fontWeight: '600' },
});
