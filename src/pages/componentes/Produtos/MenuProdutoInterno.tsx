import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  LayoutAnimation,
  UIManager,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Habilita animação LayoutAnimation no Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function MenuProdutoInterno() {
  const [activeTab, setActiveTab] = useState('About');
  const [aboutOpen, setAboutOpen] = useState(false);
  const [seeMore, setSeeMore] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  function toggleAbout() {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    const newState = !aboutOpen;
    setAboutOpen(newState);

    if (newState) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
      setSeeMore(false);
    }
  }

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

      {/* MENU INFERIOR */}
      <View style={styles.tabBar}>

        {/* ABOUT */}
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'About' && styles.tabActive]}
          onPress={() => {
            setActiveTab('About');
            toggleAbout();
          }}
        >
          <Ionicons
            name="information-circle-outline"
            size={18}
            color={activeTab === 'About' ? '#ff2d2d' : '#999'}
          />
          <Text style={[styles.tabText, activeTab === 'About' && styles.tabTextActive]}>
            About
          </Text>
        </TouchableOpacity>

        {/* Statistics */}
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'Statistics' && styles.tabActive]}
          onPress={() => {
            setActiveTab('Statistics');
            // ❗ NÃO fecha o About
          }}
        >
          <Ionicons
            name="stats-chart-outline"
            size={18}
            color={activeTab === 'Statistics' ? '#ff2d2d' : '#999'}
          />
          <Text style={[styles.tabText, activeTab === 'Statistics' && styles.tabTextActive]}>
            Statistics
          </Text>
        </TouchableOpacity>

        {/* Related */}
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'Related' && styles.tabActive]}
          onPress={() => {
            setActiveTab('Related');
            // ❗ NÃO fecha o About
          }}
        >
          <Ionicons
            name="paper-plane-outline"
            size={18}
            color={activeTab === 'Related' ? '#ff2d2d' : '#999'}
          />
          <Text style={[styles.tabText, activeTab === 'Related' && styles.tabTextActive]}>
            Related Offers
          </Text>
        </TouchableOpacity>

      </View>


      {/* ABOUT CONTENT */}
      {aboutOpen && (
        <Animated.View
          style={[
            styles.aboutBox,
            {
              opacity: fadeAnim,
              transform: [
                {
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0],
                  })
                }
              ]
            }
          ]}
        >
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
        </Animated.View>
      )}

      {/* STATISTICS CONTENT */}
      {activeTab === 'Statistics' && (
        <View style={styles.contentBox}>
          <Text style={styles.sectionTitle}>Statistics</Text>
          <Text style={styles.contentText}>• 98% approval</Text>
          <Text style={styles.contentText}>• 230 reviews analyzed</Text>
          <Text style={styles.contentText}>• Monthly demand: High</Text>
        </View>
      )}

      {/* RELATED CONTENT */}
      {activeTab === 'Related' && (
        <View style={styles.contentBox}>
          <Text style={styles.sectionTitle}>Related Offers</Text>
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
  },
  tabText: {
    fontSize: 13,
    color: '#999',
    marginLeft: 5,
  },
  tabActive: {
    backgroundColor: '#fff0f0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tabTextActive: {
    color: '#ff2d2d',
    fontWeight: '700',
  },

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
  }
});
