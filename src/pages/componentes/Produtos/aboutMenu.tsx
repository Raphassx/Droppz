// aboutMenu.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutMenu() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About This Product</Text>
      <Text style={styles.content}>
        Payment method: Cash 
Free Shipping Amazon Prime: 30 days FREE: https://amzn.to/3WffqUw 
Paying with Subscription: R$ 18.33❗
3 Units, priced at R$ 6.43 each 
Surprising flavor  
Natural whitening  
Protection against impurities  
Volume: 3 units, 90g
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ff2d2d',
    marginBottom: 8,
  },
  content: {
    fontSize: 13,
    color: '#555',
    lineHeight: 18,
  },
});
