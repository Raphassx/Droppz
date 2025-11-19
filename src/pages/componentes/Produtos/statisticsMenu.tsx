import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatisticsMenu() {
  return (
    <View style={styles.statsBox}>
      <Text style={styles.contentTitle}>Statistics</Text>
      <View style={styles.separator} />

      <View style={styles.statsRow}>
        <View style={styles.statColumn}>
          <Text style={styles.statTitle}>Views</Text>
          <Text style={styles.statNumber}>32.4K</Text>
        </View>

        <View style={styles.statColumn}>
          <Text style={styles.statTitle}>Likes</Text>
          <Text style={styles.statNumber}>12.1K</Text>
        </View>

        <View style={styles.statColumn}>
          <Text style={styles.statTitle}>Sales</Text>
          <Text style={styles.statNumber}>8.3K</Text>
        </View>

        <View style={[styles.statColumn, { borderRightWidth: 0 }]}>
          <Text style={styles.statTitle}>Reviews</Text>
          <Text style={styles.statNumber}>1.2K</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  statsBox: {
    marginTop: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },
  contentTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ff2d2d',
    marginBottom: 0,
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
    width: '100%',
    marginBottom: 12,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
  },
  statColumn: {
    flex: 1,
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: '#eee',
  },
  statTitle: {
    fontSize: 14,
    color: '#adadad',
    fontWeight: '400',
  },
  statNumber: {
    fontSize: 18,
    color: '#555',
    marginTop: 4,
    fontWeight: '700',
    paddingBottom: 4,
  },
});
