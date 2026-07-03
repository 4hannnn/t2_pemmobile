import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { pertemuan } from '../data/jadwal';

// ── ItemSeparatorComponent ──────────────────────────────────
const ItemSeparator = () => <View style={styles.separator} />;

// ── ListHeaderComponent ─────────────────────────────────────
const ListHeader = () => (
  <View style={styles.listHeader}>
    <Text style={styles.headerLabel}>SEMUA SESI PERKULIAHAN</Text>
    <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
    <View style={styles.headerMeta}>
      <Text style={styles.headerMetaText}>{pertemuan.length} pertemuan tercatat</Text>
    </View>
  </View>
);

// ── ListEmptyComponent ──────────────────────────────────────
const ListEmpty = () => (
  <View style={styles.emptyContainer}>
    <View style={styles.emptyIconPlaceholder} />
    <Text style={styles.emptyTitle}>Belum Ada Data</Text>
    <Text style={styles.emptySubtitle}>
      Data pertemuan akan muncul di sini setelah ditambahkan.
    </Text>
  </View>
);

// ── Render tiap item pertemuan ──────────────────────────────
const renderItem = ({ item }) => (
  <View style={styles.itemCard}>
    <View style={styles.itemLeft}>
      <Text style={styles.pertemuanNum}>{String(item.pertemuanKe).padStart(2, '0')}</Text>
      <Text style={styles.pertemuanLabel}>Pertemuan</Text>
    </View>
    <View style={styles.itemDividerVertical} />
    <View style={styles.itemContent}>
      <Text style={styles.itemMK}>{item.mataKuliah}</Text>
      <Text style={styles.itemTopik}>{item.topik}</Text>
      <Text style={styles.itemTanggal}>{item.tanggal}</Text>
    </View>
  </View>
);

// ── Screen Utama ─────────────────────────────────────────────
const DaftarPertemuanScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <FlatList
        data={pertemuan}
        // keyExtractor — key unik per item pertemuan
        keyExtractor={(item) => item.id}
        // renderItem
        renderItem={renderItem}
        // ItemSeparatorComponent — pemisah visual antar item
        ItemSeparatorComponent={ItemSeparator}
        // ListHeaderComponent — judul halaman di atas daftar
        ListHeaderComponent={ListHeader}
        // ListEmptyComponent — tampilan jika data kosong
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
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
    paddingBottom: 24,
  },

  // ── List Header ────────────────────────────────────────────
  listHeader: {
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

  // ── Item Card ──────────────────────────────────────────────
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  itemLeft: {
    width: 70,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    backgroundColor: '#FAFAFA',
  },
  pertemuanNum: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C1E',
    letterSpacing: -0.5,
  },
  pertemuanLabel: {
    fontSize: 9,
    fontWeight: '500',
    color: '#8E8E93',
    letterSpacing: 0.5,
    marginTop: 2,
    textTransform: 'uppercase',
  },
  itemDividerVertical: {
    width: 1,
    backgroundColor: '#EBEBEB',
    marginVertical: 16,
  },
  itemContent: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  itemMK: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8E8E93',
    letterSpacing: 0.5,
    marginBottom: 5,
    textTransform: 'uppercase',
  },
  itemTopik: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1C1C1E',
    lineHeight: 21,
    marginBottom: 8,
  },
  itemTanggal: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '400',
  },

  // ── Separator ──────────────────────────────────────────────
  separator: {
    height: 8,
  },

  // ── Empty State ────────────────────────────────────────────
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyIconPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#F5F5F7',
    borderWidth: 1,
    borderColor: '#EBEBEB',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default DaftarPertemuanScreen;
