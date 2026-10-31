import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function DetailsScreen({ route }) {
  const { item } = route.params || {};

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.card}>
        <Text style={styles.title}>{item?.title || 'Untitled Item'}</Text>
        <Text style={styles.body}>{item?.subtitle || 'No additional details provided.'}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8FAFC', padding: 16 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
  },
  title: { fontSize: 22, fontWeight: '700', color: '#0F172A', marginBottom: 8 },
  body: { fontSize: 15, color: '#475569', lineHeight: 22 },
});

// Revision 6: update layout spacing and typography
