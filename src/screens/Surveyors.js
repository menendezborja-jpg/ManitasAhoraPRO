import React, { useRef, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, Animated, useColorScheme } from 'react-native';
import { useTranslation } from 'react-i18next';

export default function Surveyors() {
  const { t } = useTranslation();
  const scheme = useColorScheme();
  const slide = useRef(new Animated.Value(20)).current;
  const op = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slide, { toValue: 0, duration: 400, useNativeDriver: true }),
      Animated.timing(op, { toValue: 1, duration: 500, useNativeDriver: true })
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.container, { backgroundColor: scheme === 'dark' ? '#0F172A' : '#FAFAFA', opacity: op, transform: [{ translateY: slide }] }]}>
      <Text style={[styles.title, { color: scheme === 'dark' ? '#F3F4F6' : '#2C2C2C' }]}>{t('surveyors.title')}</Text>
      <View style={[styles.card, { backgroundColor: '#D8F8F4', borderColor: '#3EC9B0' }]}>
        <Text style={styles.cardTitle}>{t('surveyors.cards.energy_cert')}</Text>
        <Pressable style={styles.btn}><Text style={styles.btnText}>{t('actions.request_quote')}</Text></Pressable>
      </View>
      <View style={[styles.card, { backgroundColor: '#D8F8F4', borderColor: '#3EC9B0' }]}>
        <Text style={styles.cardTitle}>{t('surveyors.cards.plans')}</Text>
        <Pressable style={styles.btn}><Text style={styles.btnText}>{t('actions.upload_plans')}</Text></Pressable>
      </View>
      <View style={[styles.card, { backgroundColor: '#D8F8F4', borderColor: '#3EC9B0' }]}>
        <Text style={styles.cardTitle}>{t('surveyors.cards.contact')}</Text>
        <Pressable style={styles.btn}><Text style={styles.btnText}>{t('actions.contact')}</Text></Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  card: { borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1 },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#1C1C1C', marginBottom: 10 },
  btn: { backgroundColor: '#FFD97D', paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  btnText: { fontWeight: '700', color: '#2C2C2C' }
});