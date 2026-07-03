import React from 'react';
import {
  View,
  Text,
  SectionList,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { jadwalHari } from '../data/jadwal';

// ── Hari ke nomor urut ──────────────────────────────────────
const hariIndex = {
  Senin: '01',
  Selasa: '02',
  Rabu: '03',
  Kamis: '04',
  Jumat: '05',
};

// ── Header Section (nama hari) ──────────────────────────────
const renderSectionHeader = ({ section: { hari, data } }) => (
  <View style={styles.sectionHeader}>
    <View style={styles.sectionHeaderLeft}>
      <Text style={styles.sectionHeaderIndex}>{hariIndex[hari] || '—'}</Text>
    </View>
    <View style={styles.sectionHeaderContent}>
      <Text style={styles.sectionHeaderHari}>{hari}</Text>
      <Text style={styles.sectionHeaderCount}>{data.length} sesi kuliah</Text>
    </View>
  </View>
);

// ── Item tiap jadwal ────────────────────────────────────────
const renderItem = ({ item }) => (
  <View style={styles.itemCard}>
    <View style={styles.jamBlock}>
      <Text style={styles.jamMulai}>{item.jamMulai}</Text>
      <View style={styles.jamLine} />
      <Text style={styles.jamSelesai}>{item.jamSelesai}</Text>
    </View>
    <View style={styles.itemContent}>
      <Text style={styles.itemMK}>{item.mataKuliah}</Text>
      <Text style={styles.itemRuangan}>{item.ruangan}</Text>
      <View style={styles.durasiTag}>
        <Text style={styles.durasiText}>{item.jamMulai} – {item.jamSelesai}</Text>
      </View>
    </View>
  </View>
);

// ── Header List ─────────────────────────────────────────────
const ListHeader = () => (
  <View style={styles.pageHeader}>
    <Text style={styles.headerLabel}>JADWAL MINGGUAN</Text>
    <Text style={styles.headerTitle}>Jadwal per Hari</Text>
    <View style={styles.headerMeta}>
      <Text style={styles.headerMetaText}>
        {jadwalHari.length} hari &bull; {jadwalHari.reduce((s, h) => s + h.data.length, 0)} sesi kuliah
      </Text>
    </View>
  </View>
);

// ── Screen Utama ─────────────────────────────────────────────
const JadwalHariScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <SectionList
        sections={jadwalHari.map((h) => ({ hari: h.hari, data: h.data }))}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        ListHeaderComponent={ListHeader}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        SectionSeparatorComponent={() => <View style={{ height: 4 }} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  listContent: {
    paddingBottom: 40,
  },

  // ── Page Header ────────────────────────────────────────────
  pageHeader: {
    backgroundColor: '#FFFFFF',
    paddingTop: 56,
    paddingBottom: 24,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#EBEBEB',
    marginBottom: 16,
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
    marginBottom: 12,
  },
  headerMeta: {
    backgroundColor: '#F5F5F7',
    alignSelf: 'flex-start',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#EBEBEB',
  },
  headerMetaText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#3C3C43',
  },

  // ── Section Header (HARI) — dibedakan secara visual ────────
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionHeaderLeft: {
    marginRight: 14,
  },
  sectionHeaderIndex: {
    fontSize: 20,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.3)',
    letterSpacing: -0.5,
  },
  sectionHeaderContent: {
    flex: 1,
  },
  sectionHeaderHari: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.3,
  },
  sectionHeaderCount: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    marginTop: 2,
  },

  // ── Item Card ──────────────────────────────────────────────
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  jamBlock: {
    width: 64,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    backgroundColor: '#FAFAFA',
    borderRightWidth: 1,
    borderRightColor: '#EBEBEB',
  },
  jamMulai: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1C1C1E',
    textAlign: 'center',
  },
  jamLine: {
    width: 1,
    height: 10,
    backgroundColor: '#DCDCDC',
    marginVertical: 4,
  },
  jamSelesai: {
    fontSize: 11,
    fontWeight: '500',
    color: '#8E8E93',
    textAlign: 'center',
  },
  itemContent: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  itemMK: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 5,
    lineHeight: 20,
  },
  itemRuangan: {
    fontSize: 12,
    color: '#8E8E93',
    marginBottom: 10,
  },
  durasiTag: {
    backgroundColor: '#F5F5F7',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#EBEBEB',
  },
  durasiText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#3C3C43',
  },
});

export default JadwalHariScreen;
