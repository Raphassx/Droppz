// 📁 src/pages/Config/termos.tsx

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function Termos() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* -------------------- HEADER -------------------- */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={26} color="#111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Terms and Conditions</Text>

        {/* espaço vazio para centralizar o título */}
        <View style={{ width: 26 }} />
      </View>

      {/* -------------------- CONTEÚDO -------------------- */}
      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.text}>
          {/* 👉 Aqui você vai colar o texto que deseja enviar */}
         Introduction
Pechinchou values the privacy and protection of its users’ personal data. This Policy explains how we collect, store, share, and protect your information when you access or use our website, app, and services.  Our commitment follows the Brazilian General Data Protection Law – LGPD (Law No. 13,709/2018).

Who We Are
We at Pechinchou act as the controllers of the personal data we collect.  If you have any questions, please contact us at: contato@pechinchou.com.br

Data We Collect
Registration data: name, email, phone number, password.Browsing data: IP address, cookies, device information, accessed pages.
Communication data: messages sent through the app, website, social media, or email.
Profile data: preferences, interactions, and browsing history.
Purposes of Data Processing
Create and manage your account;
Allow access to website and app features;
Improve the user experience;
Comply with legal and regulatory obligations;
Send notifications, promotions, and personalized content (with your consent).

Legal Basis
We process your data based on:
Contract performance (provision of services offered by the platform);
Consent (marketing and communications);
Legitimate interest (usage analysis and platform improvement);
Legal or regulatory obligation (compliance with applicable laws).

Cookies
We use cookies and similar technologies to:
Ensure the essential functioning of the platform;
Analyze traffic and statistics;
Personalize content and advertisements. You may configure your browser to refuse cookies, but some features may not function properly.
Data Sharing
Your data may be shared with:
Technology providers (hosting, email, analytics, marketing);
Public authorities, when required by law;
Business partners, with your consent.We do not sell personal data.
Data Retention
We will retain your data only for as long as necessary to fulfill the purposes described, in accordance with legal requirements. After this period, your data will be deleted or anonymized.
Security
We adopt technical and organizational measures to protect your information, including encryption, access controls, backups, and audits. In the event of a data incident, we will notify you and the ANPD (Brazilian National Data Protection Authority) as required by law.
Data Subject Rights
You may, at any time:
Confirm whether we process your data;
Access, correct, or delete information;
Request data portability;
Withdraw consent;
Object to certain processing activities. Requests should be sent to: contato@pechinchou.com.br
Changes
We may update this Policy at any time. In the event of significant changes, we will notify you via email or through a notice on our website/app.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  /* HEADER */
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    top:25,
  },

  backButton: {
    padding: 10,
    borderColor:'#eee',
    borderWidth:1,
    borderRadius:10,
  },

  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
    color: "#7F7F7F",
  },

  /* CONTEÚDO */
  content: {
    padding: 20,
    top:10,
  },

  text: {
    fontSize: 16,
    color: "#444",
    lineHeight: 24,
  },
});
