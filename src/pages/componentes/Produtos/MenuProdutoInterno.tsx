import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AboutMenu from './aboutMenu';
import StatisticsMenu from './statisticsMenu';
import RelatedMenu from './relatedMenu';

export default function MenuProdutoInterno() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [relatedOpen, setRelatedOpen] = useState(false);

  return (
    <View style={styles.container}>

      <Text style={styles.infoText}>
        The price may vary depending on the store's availability.
      </Text>

      {/* MENU */}
      <View style={styles.tabBar}>

        {/* ABOUT */}
        <TouchableOpacity
          style={[styles.tabItem, aboutOpen && styles.tabActive]}
          onPress={() => setAboutOpen(!aboutOpen)}
        >
          <Ionicons
            name="information-circle-outline"
            size={18}
            color={aboutOpen ? '#ff2d2d' : '#999'}
          />
          <Text style={[styles.tabText, aboutOpen && styles.tabTextActive]}>
            About
          </Text>
        </TouchableOpacity>

        {/* STATISTICS */}
        <TouchableOpacity
          style={[styles.tabItem, statsOpen && styles.tabActive]}
          onPress={() => setStatsOpen(!statsOpen)}
        >
          <Ionicons
            name="stats-chart-outline"
            size={18}
            color={statsOpen ? '#ff2d2d' : '#999'}
          />
          <Text style={[styles.tabText, statsOpen && styles.tabTextActive]}>
            Statistics
          </Text>
        </TouchableOpacity>

        {/* RELATED OFFERS */}
        <TouchableOpacity
          style={[styles.tabItem, relatedOpen && styles.tabActive]}
          onPress={() => setRelatedOpen(!relatedOpen)}
        >
          <Ionicons
            name="paper-plane-outline"
            size={18}
            color={relatedOpen ? '#ff2d2d' : '#999'}
          />
          <Text style={[styles.tabText, relatedOpen && styles.tabTextActive]}>
            Related Offers
          </Text>
        </TouchableOpacity>

      </View>

      {/* ABOUT */}
      {aboutOpen && <AboutMenu />}

      {/* STATISTICS */}
      {statsOpen && <StatisticsMenu />}

      {/* RELATED OFFERS */}
      {relatedOpen && <RelatedMenu />}

    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 15, paddingHorizontal: 9 },
  infoText: { fontSize: 11, color: '#999', textAlign: 'center', marginBottom: 15, marginTop: 20 },
  tabBar: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#f9f9f9', borderRadius: 12, paddingVertical: 10, borderWidth: 1, borderColor: '#eee' },
  tabItem: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 6 },
  tabText: { fontSize: 13, color: '#999', marginLeft: 5 },
  tabActive: { backgroundColor: '#ffe5e5', borderRadius: 12, borderWidth: 1, borderColor: '#ffcccc' },
  tabTextActive: { color: '#ff2d2d', fontWeight: '700' },
});
