import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function MenuProdutoInterno() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [relatedOpen, setRelatedOpen] = useState(false);

  const [seeMore, setSeeMore] = useState(false);

  const aboutContent = [
    "Payment method: Cash",
    "Free Shipping Amazon Prime: 30 days FREE",
    "Paying with Subscription: R$ 18.33",
    "3 Units, priced at R$ 6.43 each",
    "Surprising flavor",
    "Natural whitening",
    "Protection against impurities",
    "Volume: 3 units, 90g",
  ];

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
          onPress={() => {
            setAboutOpen(!aboutOpen);
            if (aboutOpen) setSeeMore(false);
          }}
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

        {/* RELATED */}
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

      {/* ABOUT BOX */}
      {aboutOpen && (
        <View style={styles.aboutBox}>

          {/* TÍTULO ADICIONADO */}
          <Text style={styles.contentTitle}>About</Text>
          <View style={styles.separator} />

          {(seeMore ? aboutContent : aboutContent.slice(0, 4)).map((item, i) => (
            <Text key={i} style={styles.aboutText}>{item}</Text>
          ))}

          <TouchableOpacity
            onPress={() => setSeeMore(!seeMore)}
            style={styles.seeMoreBtn}
          >
            <Text style={styles.seeMoreText}>
              {seeMore ? "See less" : "See more"}
            </Text>
            <Ionicons
              name={seeMore ? "chevron-up" : "chevron-down"}
              size={14}
              color="#ff2d2d"
            />
          </TouchableOpacity>
        </View>
      )}

      {/* STATISTICS */}
      {statsOpen && (
        <View style={styles.statsBox}>

          {/* TÍTULO ADICIONADO */}
          <Text style={styles.contentTitle}>Statistics</Text>
  <View style={styles.separator} />
          <View style={styles.statsRow}>

            <View style={styles.statColumn}>
              <Text style={styles.statTitle}>Views</Text>
              <Text style={styles.statNumber}>32.4K</Text>
            </View>

            <View style={styles.statColumn}>
              <Text style={styles.statTitle}>Views</Text>
              <Text style={styles.statNumber}>32.4K</Text>
            </View>

            <View style={styles.statColumn}>
              <Text style={styles.statTitle}>Views</Text>
              <Text style={styles.statNumber}>32.4K</Text>
            </View>

            {/* ÚLTIMA COLUNA SEM BORDA */}
            <View style={[styles.statColumn, { borderRightWidth: 0 }]}>
              <Text style={styles.statTitle}>Views</Text>
              <Text style={styles.statNumber}>32.4K</Text>
            </View>

          </View>
        </View>
      )}

      {/* RELATED OFFERS */}
      {relatedOpen && (
        <View style={styles.contentBox}>

          {/* TÍTULO ADICIONADO */}
          <Text style={styles.contentTitle}>Related Offers</Text>
  <View style={styles.separator} />
          <Text style={styles.contentText}>• Whitening Kit</Text>
          <Text style={styles.contentText}>• Oral care pack</Text>
        </View>
      )}

    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    marginTop: 15,
    paddingHorizontal: 9,
  },

  infoText: {
    fontSize: 11,
    color: '#999',
    textAlign: 'center',
    marginBottom: 15,
    marginTop: 20,
  },

  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },

  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  tabText: {
    fontSize: 13,
    color: '#999',
    marginLeft: 5,
  },

  tabActive: {
    backgroundColor: '#ffe5e5',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ffcccc',
  },

  tabTextActive: {
    color: '#ff2d2d',
    fontWeight: '700',
  },

  /* TÍTULO DO CONTEÚDO */
  contentTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ff2d2d',
    marginBottom: 10,
  },

  /* ABOUT */
  aboutBox: {
    marginTop: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },

  aboutText: {
    fontSize: 13,
    marginBottom: 6,
    color: '#555',
  },

  seeMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    alignSelf: 'flex-start',
  },

  seeMoreText: {
    color: '#ff2d2d',
    fontWeight: '600',
    marginRight: 4,
  },

  /* RELATED */
  contentBox: {
    marginTop: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ff2d2d',
    marginBottom: 10,
  },

  contentText: {
    fontSize: 13,
    color: '#555',
    marginBottom: 6,
  },

  /* STATISTICS */
  statsBox: {
    marginTop: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#eee',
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
  separator: {
  height: 1,
  backgroundColor: '#eee',
  width: '100%',
  marginBottom: 12,
  marginTop: 4,
},
});
