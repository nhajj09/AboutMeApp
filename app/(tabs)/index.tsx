// @ts-nocheck
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Image,
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

// ─── Chip Component ────────────────────────────────────────────────────────────
const Chip = ({ label = "" }) => (
  <View style={styles.chip}>
    <Text style={styles.chipText}>{label}</Text>
  </View>
);

// ─── Section Card ──────────────────────────────────────────────────────────────
const SectionCard = ({ title = "", children = null }) => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>{title}</Text>
    <View style={styles.divider} />
    {children}
  </View>
);

// ─── Main Screen ───────────────────────────────────────────────────────────────
export default function AboutMeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />

      {/* ── Header Bar ── */}
      <View style={styles.header}>
        <Text style={styles.headerText}>About me</Text>
        <Text style={styles.headerSub}>John Aldrich Mejor</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
        >
          {/* ── Profile Block ── */}
          <View style={styles.profileBlock}>
            {/* 
              Replace the source below with your own image:
                require('./assets/profile.jpg')   ← local file
                { uri: 'https://your-image-url' } ← remote URL
            */}
            <View style={styles.avatarWrapper}>
              <Image
                source={require("../../assets/images/me.png")}
                style={styles.avatar}
              />
              <View style={styles.avatarRing} />
            </View>
            <Text style={styles.profileName}>John Aldrich C. Mejor</Text>
            <Text style={styles.profileSubtitle}>
              Information Technology Student
            </Text>
          </View>

          {/* ── About Me ── */}
          <SectionCard title="About Me">
            <Text style={styles.bodyText}>
              I am an Information Technology student with a strong interest in
              learning Internet of Things (IoT) technologies and how they can be
              applied to solve real-world problems. I chose IT because of my
              passion for creating and exploring digital experiences, which
              started when I was young through game development using Roblox
              Studio.
              {"\n\n"}I maintain a balanced lifestyle — I enjoy playing
              basketball and other sports, while also spending time indoors
              playing online games and exploring new technologies. I am always
              eager to learn, adapt, and grow both technically and personally.
            </Text>
          </SectionCard>

          {/* ── Interests ── */}
          <SectionCard title="Interests">
            <View style={styles.chipRow}>
              {["Gaming", "Playing Sports", "Music"].map((item) => (
                <Chip key={item} label={item} />
              ))}
            </View>
          </SectionCard>

          {/* ── Skills ── */}
          <SectionCard title="Skills">
            <View style={styles.chipRow}>
              {["Adaptability", "Teamwork", "Communication Skills"].map(
                (item) => (
                  <Chip key={item} label={item} />
                ),
              )}
            </View>
          </SectionCard>

          {/* ── Education ── */}
          <SectionCard title="Education">
            <View style={styles.educationRow}>
              <Text style={styles.educationIcon}>🎓</Text>
              <Text style={styles.educationText}>
                University of Science and Technology of Southern Philippines
              </Text>
            </View>
          </SectionCard>

          {/* ── Contact ── */}
          <SectionCard title="Contact">
            <TouchableOpacity
              onPress={() =>
                Linking.openURL("mailto:mejor.johnaldrich111@gmail.com")
              }
              style={styles.emailRow}
            >
              <Text style={styles.emailIcon}>✉️</Text>
              <Text style={styles.emailText}>
                mejor.johnaldrich111@gmail.com
              </Text>
            </TouchableOpacity>
          </SectionCard>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Made with React Native · Expo Go
            </Text>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

// ─── Styles ────────────────────────────────────────────────────────────────────
const DARK_BG = "#0a0a0a";
const CARD_BG = "#141414";
const BORDER = "#222222";
const ACCENT = "#d4d4d4";
const TEXT_PRI = "#f0f0f0";
const TEXT_SEC = "#888888";
const CHIP_BG = "#1e1e1e";
const CHIP_BORDER = "#2e2e2e";

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: DARK_BG,
  },

  // ── Header ──
  header: {
    paddingTop: 54,
    paddingBottom: 16,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    backgroundColor: DARK_BG,
  },
  headerText: {
    fontSize: 11,
    letterSpacing: 3,
    textTransform: "uppercase",
    color: TEXT_SEC,
    fontFamily: "monospace",
  },
  headerSub: {
    fontSize: 20,
    fontWeight: "700",
    color: TEXT_PRI,
    marginTop: 2,
    letterSpacing: 0.3,
  },

  // ── Scroll ──
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 48,
    paddingTop: 28,
  },

  // ── Profile Block ──
  profileBlock: {
    alignItems: "center",
    marginBottom: 28,
  },
  avatarWrapper: {
    position: "relative",
    marginBottom: 14,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 2,
    borderColor: ACCENT,
  },
  avatarRing: {
    position: "absolute",
    top: -5,
    left: -5,
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: BORDER,
  },
  profileName: {
    fontSize: 20,
    fontWeight: "700",
    color: TEXT_PRI,
    letterSpacing: 0.4,
    textAlign: "center",
  },
  profileSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: TEXT_SEC,
    letterSpacing: 1.5,
    textTransform: "uppercase",
    fontFamily: "monospace",
    textAlign: "center",
  },

  // ── Card ──
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 20,
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 10,
    letterSpacing: 2.5,
    textTransform: "uppercase",
    color: TEXT_SEC,
    fontFamily: "monospace",
    marginBottom: 10,
  },
  divider: {
    height: 1,
    backgroundColor: BORDER,
    marginBottom: 14,
  },

  // ── Body Text ──
  bodyText: {
    fontSize: 14,
    lineHeight: 22,
    color: ACCENT,
    letterSpacing: 0.2,
  },

  // ── Chips ──
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: CHIP_BG,
    borderWidth: 1,
    borderColor: CHIP_BORDER,
  },
  chipText: {
    fontSize: 13,
    color: TEXT_PRI,
    letterSpacing: 0.3,
  },

  // ── Education ──
  educationRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  educationIcon: {
    fontSize: 16,
    marginTop: 1,
  },
  educationText: {
    flex: 1,
    fontSize: 14,
    color: ACCENT,
    lineHeight: 20,
  },

  // ── Email ──
  emailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  emailIcon: {
    fontSize: 16,
  },
  emailText: {
    fontSize: 14,
    color: ACCENT,
    textDecorationLine: "underline",
    letterSpacing: 0.2,
  },

  // ── Footer ──
  footer: {
    marginTop: 12,
    alignItems: "center",
  },
  footerText: {
    fontSize: 11,
    color: TEXT_SEC,
    letterSpacing: 1,
    fontFamily: "monospace",
  },
});
