// src/pages/Home/MenuProdutosPrincipal.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  activeMenu: string;
  setActiveMenu: (value: string) => void;
};

export default function MenuProdutosPrincipal({ activeMenu, setActiveMenu }: Props) {
  const labelMap: Record<string, string> = {
    alerts: 'My Alerts',
    hots: 'Hots',
    news: 'News',
    lowprice: 'Lowest Price',
    liked: 'Most Liked',
  };

  const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
    alerts: 'flag',
    hots: 'flame',
    news: 'alert-circle',
    lowprice: 'pricetag-outline',
    liked: 'heart-outline',
  };

  const menuKeys = Object.keys(labelMap);

  return (
    <View style={styles.menuRow}>
      {menuKeys.map((key) => {
        const isActive = activeMenu === key;

        return (
          <TouchableOpacity
            key={key}
            style={styles.menuItemRow}
            onPress={() => setActiveMenu(key)}
            activeOpacity={0.6}
          >
            <Ionicons
              name={iconMap[key]}
              size={14}
              color={isActive ? 'red' : '#999'}
            />

            <Text
              style={[
                styles.menuItem,
                isActive ? styles.menuItemActive : styles.menuItemGray,
              ]}
            >
              {' '}{labelMap[key]}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    paddingHorizontal: 15,
  },
  menuItem: {
    fontSize: 13,
  },
  menuItemGray: {
    color: '#777',
  },
  menuItemActive: {
    color: 'red',
    fontWeight: '700',
  },
  menuItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
