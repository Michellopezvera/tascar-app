import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function DecksScreen() {
  return (
    <LinearGradient
      colors={["#F3E0CF", "#EFD5C1", "#F3E0CF"]}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Selecciona el mazo que desees</Text>
        <Text style={styles.subtitle}>Elige un mazo para comenzar a jugar</Text>

        {/* HIJOS */}
        <Pressable
          style={({ pressed }) => [styles.deckCard, pressed && styles.pressed]}
          onPress={() => router.push("/hijos")}
        >
          <View style={styles.iconWrap}>
            <LinearGradient
              colors={["#EFB2B2", "#E8A7A7"]}
              style={styles.iconCard}
            >
              <Text style={styles.icon}>★</Text>
            </LinearGradient>
          </View>

          <Text style={styles.deckTitle}>Conociendo a mis hijos</Text>
          <Text style={styles.deckDesc}>
            60 preguntas profundas para conectar con tus hijos
          </Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>Edición #1</Text>
          </View>
        </Pressable>

        {/* PAREJA */}
        <Pressable
          style={({ pressed }) => [styles.deckCard, pressed && styles.pressed]}
          onPress={() => router.push("/pareja")}
        >
          <View style={styles.iconWrap}>
            <LinearGradient
              colors={["#EFB2B2", "#E8A7A7"]}
              style={styles.iconCard}
            >
              <Text style={styles.icon}>♡</Text>
            </LinearGradient>
          </View>

          <Text style={styles.deckTitle}>Conociendo a mi pareja</Text>
          <Text style={styles.deckDesc}>
            60 preguntas íntimas para conocer a mi pareja
          </Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>Edición #1</Text>
          </View>
        </Pressable>

        {/* AMIGOS */}
        <Pressable
          style={({ pressed }) => [
            styles.deckCard,
            styles.deckCardBorderPink,
            pressed && styles.pressed,
          ]}
          onPress={() => router.push("/amigos")}
        >
          <View style={styles.iconWrap}>
            <LinearGradient
              colors={["#EFB2B2", "#E8A7A7"]}
              style={[styles.iconCard, { transform: [{ rotate: "-7deg" }] }]}
            >
              <Text style={styles.icon}>☺</Text>
            </LinearGradient>
          </View>

          <Text style={styles.deckTitle}>Conociendo a mis amigos</Text>
          <Text style={styles.deckDesc}>
            60 preguntas para entender a mis amigos
          </Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>Edición #1</Text>
          </View>
        </Pressable>

        {/* PRÓXIMAMENTE */}
        <View style={styles.soonCard}>
          <View style={styles.soonIconWrap}>
            <View style={styles.soonIconCard}>
              <Text style={styles.soonIcon}>?</Text>
            </View>
          </View>

          <Text style={styles.soonTitle}>Próximamente</Text>
          <Text style={styles.soonDesc}>Nuevos mazos disponibles pronto</Text>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  content: {
    paddingHorizontal: 18,
    paddingTop: 22,
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#E8A7A7",
    textAlign: "center",
    letterSpacing: 0.5,
    marginTop: 50,
  },

  subtitle: {
    marginTop: 10,
    fontSize: 18,
    color: "#5B4F4A",
    textAlign: "center",
    marginBottom: 18,
  },

  deckCard: {
    backgroundColor: "#FFF6EE",
    borderRadius: 28,
    paddingVertical: 26,
    paddingHorizontal: 18,
    marginTop: 28,

    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },

  deckCardBorderPink: {
    borderWidth: 2,
    borderColor: "rgba(232,167,167,0.85)",
  },

  pressed: { transform: [{ scale: 0.99 }], opacity: 0.98 },

  iconWrap: { alignItems: "center", marginBottom: 16 },

  iconCard: {
    width: 108,
    height: 138,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
  },

  icon: { fontSize: 48, color: "#FFFFFF", fontWeight: "900" },

  deckTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: "#1F1B1A",
    textAlign: "center",
  },

  deckDesc: {
    marginTop: 10,
    fontSize: 17,
    color: "#6A5D57",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 10,
  },

  badge: {
    marginTop: 16,
    alignSelf: "center",
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: "rgba(232,167,167,0.22)",
    borderWidth: 1,
    borderColor: "rgba(232,167,167,0.20)",
  },

  badgeText: { color: "#E8A7A7", fontWeight: "800", fontSize: 16 },

  // Próximamente
  soonCard: {
    marginTop: 18,
    backgroundColor: "rgba(255,246,238,0.65)",
    borderRadius: 28,
    paddingVertical: 26,
    paddingHorizontal: 18,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "rgba(0,0,0,0.10)",
    alignItems: "center",
  },

  soonIconWrap: { marginBottom: 14 },

  soonIconCard: {
    width: 120,
    height: 120,
    borderRadius: 22,
    backgroundColor: "rgba(220,190,160,0.40)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.10,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
  },

  soonIcon: { fontSize: 52, fontWeight: "900", color: "#1F1B1A" },

  soonTitle: {
    fontSize: 26,
    fontWeight: "900",
    color: "#6A5D57",
    marginTop: 6,
  },

  soonDesc: {
    marginTop: 8,
    fontSize: 16,
    color: "#8A7C74",
    textAlign: "center",
  },
});
