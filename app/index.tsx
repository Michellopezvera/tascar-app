import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function HomeScreen() {
  // Fade + slide-in del contenido
  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(10)).current;

  // Botón: press + hover
  const pressScale = useRef(new Animated.Value(1)).current;
  const hoverScale = useRef(new Animated.Value(1)).current;
  const [hovered, setHovered] = useState(false);

  const buttonScale = useMemo(() => {
    // mezcla simple de escalas
    // (si hay hover, sube un poquito; si presiona, baja un poquito)
    return Animated.multiply(pressScale, hoverScale);
  }, [pressScale, hoverScale]);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 550,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(slide, {
        toValue: 0,
        duration: 550,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fade, slide]);

  useEffect(() => {
    Animated.timing(hoverScale, {
      toValue: hovered ? 1.02 : 1,
      duration: 160,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, [hovered, hoverScale]);

  const onPressIn = () => {
    Animated.spring(pressScale, {
      toValue: 0.98,
      useNativeDriver: true,
      speed: 30,
      bounciness: 0,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(pressScale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 28,
      bounciness: 0,
    }).start();
  };

  return (
    <LinearGradient
      colors={["#F3E0CF", "#EFD5C1", "#F3E0CF"]}
      style={styles.bg}
    >
      <SafeAreaView style={styles.safe}>
        <Animated.View
          style={[
            styles.container,
            { opacity: fade, transform: [{ translateY: slide }] },
          ]}
        >
          {/* Logo */}
          <View style={styles.logoWrap}>
            <Text style={styles.logo}>Tascar</Text>
            <Text style={styles.spark}>✦</Text>
          </View>

          {/* Título y descripción */}
          <Text style={styles.title}>Conociendo a quienes me rodean</Text>
          <Text style={styles.subtitle}>
            Descubre preguntas reflexivas y aprende a conocer a quienes te rodean
            con cada carta del mazo.
          </Text>

          {/* Chips */}
          <View style={styles.chipsRow}>
            <View style={styles.chip}>
              <Text style={styles.chipText}>🎨 Distintos temas</Text>
            </View>
            <View style={styles.chip}>
              <Text style={styles.chipText}>✨ 60 preguntas por mazo</Text>
            </View>
          </View>

          <View style={styles.chipsRow}>
            <View style={styles.chip}>
              <Text style={styles.chipText}>☁️ Preguntas profundas</Text>
            </View>
            <View style={styles.chip}>
              <Text style={styles.chipText}>🎉 Respuestas únicas</Text>
            </View>
          </View>

          {/* Botón */}
          <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
            <Pressable
              onPress={() => router.push("/decks")}
              onPressIn={onPressIn}
              onPressOut={onPressOut}
              onHoverIn={() => setHovered(true)}
              onHoverOut={() => setHovered(false)}
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
                hovered && Platform.OS === "web" ? styles.buttonHover : null,
              ]}
            >
              <LinearGradient
                colors={["#EFB2B2", "#E8A7A7"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.buttonInner}
              >
                <Text style={styles.buttonText}>▶  Comenzar</Text>
              </LinearGradient>
            </Pressable>
          </Animated.View>

          <Text style={styles.hint}>Haz clic en el mazo para sacar una carta</Text>
        </Animated.View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  safe: { flex: 1 },

  container: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 26,
    alignItems: "center",
  },

  logoWrap: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
    marginBottom: 6,
  },
  logo: {
    fontSize: 64,
    fontWeight: "900",
    color: "rgba(232,167,167,0.55)",
    letterSpacing: 0.6,
  },
  spark: {
    fontSize: 28,
    color: "rgba(232,167,167,0.70)",
    marginLeft: 8,
    marginTop: -22,
  },

  title: {
    marginTop: 28,
    fontSize: 26,
    fontWeight: "900",
    color: "#1F1B1A",
    textAlign: "center",
  },
  subtitle: {
    marginTop: 12,
    fontSize: 18,
    lineHeight: 26,
    color: "#5B4F4A",
    textAlign: "center",
    maxWidth: 340,
  },

  chipsRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 16,
  },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.55)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
  },
  chipText: { fontSize: 15, color: "#3E3431" },

  button: {
    marginTop: 28,
    width: 320,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.14,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
  },
  buttonInner: {
    paddingVertical: 18,
    alignItems: "center",
    borderRadius: 16,
  },
  buttonText: { fontSize: 20, fontWeight: "900", color: "white" },

  buttonPressed: {
    shadowOpacity: 0.10,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },

  // Solo “se nota” cuando lo ves en web (desde el Mac)
  buttonHover: {
    shadowOpacity: 0.20,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 14 },
  },

  hint: {
    marginTop: 18,
    fontSize: 14,
    color: "#6B5E59",
    textAlign: "center",
  },
});
