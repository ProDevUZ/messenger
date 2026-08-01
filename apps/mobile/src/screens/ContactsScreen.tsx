import { useMemo, useState } from 'react';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, FlatList, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import { Avatar } from '../components/Avatar';
import { ApiError } from '../auth/api';
import { MainTabParamList, RootStackParamList } from '../navigation/types';
import { useAppStore } from '../store/AppStore';
import { Contact } from '../types';
import { contactFullName, matchesContact } from '../utils/contactSearch';

type ContactsContentProps = {
  onBack?: () => void;
  onOpenConversation: (conversationId: string) => void;
};

type ContactsTabProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Contacts'>,
  NativeStackScreenProps<RootStackParamList, 'MainTabs'>
>;

type ContactSelectionProps = NativeStackScreenProps<RootStackParamList, 'ContactSelection'>;

export function ContactsTabScreen({ navigation }: ContactsTabProps) {
  return <ContactsContent onOpenConversation={(conversationId) => navigation.navigate('Conversation', { conversationId })} />;
}

export function ContactSelectionScreen({ navigation }: ContactSelectionProps) {
  return (
    <ContactsContent
      onBack={() => navigation.goBack()}
      onOpenConversation={(conversationId) => navigation.replace('Conversation', { conversationId })}
    />
  );
}

function ContactsContent({ onBack, onOpenConversation }: ContactsContentProps) {
  const { contacts, createDirectConversation } = useAppStore();
  const [query, setQuery] = useState('');
  const [openingContactId, setOpeningContactId] = useState<string | null>(null);
  const visibleContacts = useMemo(
    () => [...contacts].filter((contact) => matchesContact(contact, query)).sort((left, right) => contactFullName(left).localeCompare(contactFullName(right), 'uz')),
    [contacts, query],
  );

  function invite(contact: Contact) {
    Alert.alert(
      'Analog’ga taklif qilish',
      `${contactFullName(contact)} hali Analog’dan foydalanmaydi. Taklif havolasini ulashasizmi?`,
      [
        { text: 'Bekor qilish', style: 'cancel' },
        {
          text: 'Ulashish',
          onPress: () => {
            void Share.share({ message: `Analog’da men bilan yozishing: https://analog.uz/invite` }).catch(() => {
              Alert.alert('Xatolik', 'Taklif matnini ulashib bo‘lmadi.');
            });
          },
        },
      ],
    );
  }

  async function openContact(contact: Contact) {
    if (!contact.isRegistered) {
      invite(contact);
      return;
    }
    if (openingContactId) return;
    setOpeningContactId(contact.id);
    try {
      const conversationId = await createDirectConversation(contact);
      onOpenConversation(conversationId);
    } catch (error) {
      Alert.alert(
        'Suhbatni ochib bo‘lmadi',
        error instanceof ApiError ? error.message : 'Server bilan bog‘lanishda xatolik yuz berdi.',
      );
    } finally {
      setOpeningContactId(null);
    }
  }

  const emptyText = contacts.length === 0 ? 'Kontaktlar mavjud emas' : 'Qidiruv bo‘yicha kontakt topilmadi';

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          {onBack ? (
            <Pressable onPress={onBack} hitSlop={12}><Text style={styles.back}>‹ Chatlar</Text></Pressable>
          ) : <View style={styles.headerSide} />}
          <Text style={styles.title}>Kontaktlar</Text>
          <View style={styles.headerSide} />
        </View>

        <View style={styles.searchWrap}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            value={query}
            onChangeText={setQuery}
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="Ism, username yoki telefon"
            placeholderTextColor="#98A2B3"
            returnKeyType="search"
            style={styles.search}
          />
        </View>

        <FlatList
          data={visibleContacts}
          keyExtractor={(contact) => contact.id}
          keyboardDismissMode="on-drag"
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={visibleContacts.length === 0 && styles.emptyList}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>{emptyText}</Text>
              {query.trim() ? <Text style={styles.emptyBody}>Qidiruv so‘zini o‘zgartirib ko‘ring.</Text> : null}
            </View>
          }
          renderItem={({ item }) => {
            const status = item.isRegistered
              ? item.isOnline ? 'hozir onlayn' : item.lastSeen ? `oxirgi faollik: ${item.lastSeen}` : 'oflayn'
              : 'Taklif qilish';
            return (
              <Pressable
                disabled={openingContactId !== null}
                onPress={() => void openContact(item)}
                style={({ pressed }) => [styles.row, pressed && styles.pressed]}
              >
                <Avatar initials={item.initials} color={item.avatarColor} />
                <View style={styles.rowBody}>
                  <Text numberOfLines={1} style={styles.name}>{contactFullName(item)}</Text>
                  <Text numberOfLines={1} style={[styles.status, item.isOnline && styles.online, !item.isRegistered && styles.invite]}>
                    {openingContactId === item.id ? 'Suhbat ochilmoqda…' : status}
                  </Text>
                </View>
                {!item.isRegistered ? <Text style={styles.inviteAction}>Taklif</Text> : null}
              </Pressable>
            );
          }}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#FFFFFF', flex: 1 },
  header: { alignItems: 'center', flexDirection: 'row', height: 58, paddingHorizontal: 16 },
  headerSide: { width: 68 },
  back: { color: '#1677FF', fontSize: 15, width: 68 },
  title: { color: '#101828', flex: 1, fontSize: 20, fontWeight: '700', textAlign: 'center' },
  searchWrap: { alignItems: 'center', backgroundColor: '#F2F4F7', borderRadius: 12, flexDirection: 'row', height: 42, marginBottom: 8, marginHorizontal: 16, paddingHorizontal: 12 },
  searchIcon: { color: '#667085', fontSize: 22, marginRight: 8 },
  search: { color: '#101828', flex: 1, fontSize: 15, padding: 0 },
  row: { alignItems: 'center', flexDirection: 'row', minHeight: 70, paddingHorizontal: 16, paddingVertical: 9 },
  pressed: { backgroundColor: '#F9FAFB' },
  rowBody: { borderBottomColor: '#EAECF0', borderBottomWidth: StyleSheet.hairlineWidth, flex: 1, justifyContent: 'center', marginLeft: 12, minHeight: 52 },
  name: { color: '#101828', fontSize: 16, fontWeight: '600' },
  status: { color: '#667085', fontSize: 13, marginTop: 4 },
  online: { color: '#12B76A' },
  invite: { color: '#98A2B3' },
  inviteAction: { color: '#1677FF', fontSize: 13, fontWeight: '700', marginLeft: 10 },
  emptyList: { flexGrow: 1 },
  emptyState: { alignItems: 'center', flex: 1, justifyContent: 'center', padding: 32 },
  emptyTitle: { color: '#344054', fontSize: 16, fontWeight: '600', textAlign: 'center' },
  emptyBody: { color: '#98A2B3', fontSize: 14, marginTop: 6, textAlign: 'center' },
});
