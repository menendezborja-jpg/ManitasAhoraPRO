import React, { useRef, useEffect } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet, Animated, useColorScheme } from 'react-native';
import { useTranslation } from 'react-i18next';

export default function Home({ navigation }) {
  const { t } = useTranslation();
  const scheme = useColorScheme();
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fade, backgroundColor: scheme === 'dark' ? '#0F172A' : '#F2F4F7' }]}>
      <Text style={[styles.headline, { color: scheme === 'dark' ? '#F3F4F6' : '#2C2C2C' }]}>{t('home.headline')}</Text>
      <TextInput
        placeholder={t('search.placeholder')}
        placeholderTextColor={scheme === 'dark' ? '#9CA3AF' : '#6B7280'}
        style={[styles.search, { backgroundColor: scheme === 'dark' ? '#111827' : '#FFFFFF', color: scheme === 'dark' ? '#F9FAFB' : '#111827' }]}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 16 }}>
        {['electricians','plumbers','masons','painters','carpenters','technical_architects'].map((key) => (
          <View key={key} style={[styles.chip, { backgroundColor: scheme === 'dark' ? '#111827' : '#FFFFFF', borderColor: '#E5E7EB' }]}>
            <Text style={[styles.chipText, { color: scheme === 'dark' ? '#F3F4F6' : '#2C2C2C' }]}>{t('categories.' + key)}</Text>
          </View>
        ))}
      </ScrollView>
      <Pressable style={styles.cta} onPress={() => navigation.navigate('Surveyors')}>
        <Text style={styles.ctaText}>{t('surveyors.cta')}</Text>
      </Pressable>
      <Pressable style={styles.secondary}>
        <Text style={styles.secondaryText}>{t('home.view_all')}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  headline: { fontSize: 20, fontWeight: '600', marginBottom: 12 },
  search: { borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#E5E7EB' },
  chip: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 14, marginRight: 10, borderWidth: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4 },
  chipText: { fontSize: 14 },
  cta: { marginTop: 10, backgroundColor: '#FFD97D', borderRadius: 16, paddingVertical: 16, alignItems: 'center' },
  ctaText: { color: '#2C2C2C', fontWeight: '700', fontSize: 16 },
  secondary: { marginTop: 10, paddingVertical: 14, alignItems: 'center', borderWidth: 1, borderColor: '#1B6B7A', borderRadius: 12 },
  secondaryText: { color: '#1B6B7A', fontWeight: '600' }
});