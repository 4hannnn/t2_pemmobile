import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { mataKuliah } from '../data/jadwal';

const RingkasanScreen = () => {
  const totalSKS = mataKuliah.reduce((sum, mk) => sum + mk.sks, 0);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerLabel}>SEMESTER GENAP 2024/2025</Text>
        <Text style={styles.headerTitle}>Mata Kuliah</Text>
        <View style={styles.headerStats}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{mataKuliah.length}</Text>
            <Text style={styles.statLabel}>Mata Kuliah</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalSKS}</Text>
            <Text style={styles.statLabel}>Total SKS</Text>
          </View>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Render menggunakan .map() */}
        {mataKuliah.map((mk, index) => (
          <View key={mk.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.indexBadge}>
                <Text style={styles.indexText}>{String(index + 1).padStart(2, '0')}</Text>
              </View>
              <View style={styles.sksBadge}>
                <Text style={styles.sksText}>{mk.sks} SKS</Text>
              </View>
            </View>

            <Text style={styles.kodeMK}>{mk.kode}</Text>
            <Text style={styles.namaMK}>{mk.nama}</Text>

            <View style={styles.divider} />

            <View style={styles.dosenRow}>
              <Text style={styles.dosenLabel}>Dosen Pengampu</Text>
              <Text style={styles.dosenValue}>{mk.dosen}</Text>
            </View>
          </View>
        ))}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },

  // Header
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 56,
    paddingBottom: 24,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#EBEBEB',
  },
  headerLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8E8E93',
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1C1C1E',
    letterSpacing: -0.5,
    marginBottom: 20,
  },
  headerStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F7',
    borderRadius: 12,
    padding: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1C1C1E',
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#DCDCDC',
  },

  // List
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  // Card
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  indexBadge: {
    backgroundColor: '#1C1C1E',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  indexText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  sksBadge: {
    backgroundColor: '#F5F5F7',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#EBEBEB',
  },
  sksText: {
    color: '#1C1C1E',
    fontSize: 12,
    fontWeight: '600',
  },
  kodeMK: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8E8E93',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  namaMK: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1C1C1E',
    lineHeight: 24,
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginBottom: 14,
  },
  dosenRow: {
    gap: 3,
  },
  dosenLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#8E8E93',
    letterSpacing: 0.3,
  },
  dosenValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#3C3C43',
    lineHeight: 20,
  },
  bottomPadding: {
    height: 24,
  },
});

export default RingkasanScreen;
