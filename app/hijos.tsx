import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
    Modal,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from "react-native";

// Preguntas inventadas por ahora (después las reemplazas por tus 60)
const QUESTIONS_HIJOS = [
  "¿Cuál es el recuerdo más feliz que tienes de nuestra familia?",
  "¿Qué te gustaría que hiciéramos más seguido juntos?",
  "¿Qué cosa te gustaría decirme más seguido, pero a veces te da vergüenza?",
  "¿En qué momento te has sentido más orgulloso/a de ti últimamente?",
  "¿Qué es lo que más te gusta de estar en casa?",
  "Si pudieras cambiar una sola regla de la casa, ¿cuál sería y por qué?",
  "¿Qué es algo que yo hago y que te hace sentir seguro/a?",
  "¿Qué te gustaría que yo entendiera mejor sobre ti?",
  "¿Cuál es tu día perfecto en familia?",
  "¿Qué es lo más bonito que alguien te ha dicho y nunca se te olvidó?",
];

export default function HijosDeck() {
  const total = QUESTIONS_HIJOS.length;

  // Guardamos IDs (índices) para no repetir cartas
  const initialRemaining = useMemo(() => QUESTIONS_HIJOS.map((_, i) => i), []);
  const [remaining, setRemaining] = useState<number[]>(initialRemaining);

  const [modalVisible, setModalVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [cardNumber, setCardNumber] = useState(0);

  const remainingCount = remaining.length;

  const shuffleDeck = () => {
    setRemaining(initialRemaining);
    setCurrentIndex(null);
    setCardNumber(0);
    setModalVisible(false);
  };

  const drawCard = () => {
    // Si se acabó, barajamos automáticamente
    if (remaining.length === 0) {
      shuffleDeck();
      return;
    }

    const randPos = Math.floor(Math.random() * remaining.length);
    const pickedIndex = remaining[randPos];

    const nextRemaining = remaining.filter((_, pos) => pos !== randPos);

    setRemaining(nextRemaining);
    setCurrentIndex(pickedIndex);
    setCardNumber((prev) => prev + 1);
    setModalVisible(true);
  };

  const closeCard = () => setModalVisible(false);

  const question =
    currentIndex === null ? "" : QUESTIONS_HIJOS[currentIndex];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Volver */}
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Volver a mazos</Text>
        </Pressable>

        {/* Título */}
        <Text style={styles.title}>Conociendo a mis hijos</Text>
        <Text style={styles.subtitle}>
          60 preguntas profundas para conectar con tus hijos
        </Text>

        <Text style={styles.counter}>
          Cartas restantes: {remainingCount} / {total}
        </Text>

        {/* MAZO (tocable) */}
        <View style={styles.deckArea}>
          <Pressable onPress={drawCard} style={styles.deck} />

          <View style={styles.bottomBox}>
            <Text style={styles.bottomTitle}>
              Haz clic en el mazo para sacar una carta
            </Text>
            <Text style={styles.bottomSub}>
              Haz clic en la carta sacada para descartarla y continuar
            </Text>

            <Pressable onPress={shuffleDeck} style={styles.shuffleBtn}>
              <Text style={styles.shuffleText}>🔀 Barajar Mazo</Text>
            </Pressable>
          </View>
        </View>

        {/* MODAL CARTA */}
        <Modal
          visible={modalVisible}
          transparent
          animationType="fade"
          onRequestClose={closeCard}
        >
          {/* Fondo oscuro (clic para cerrar) */}
          <Pressable style={styles.overlay} onPress={closeCard}>
            {/* Evita que el toque dentro cierre sin querer */}
            <Pressable style={styles.cardModal} onPress={closeCard}>
              {/* Header */}
              <View style={styles.cardHeader}>
                <View style={styles.pill}>
                  <Text style={styles.pillText}>PREGUNTA</Text>
                </View>

                <Pressable onPress={closeCard} style={styles.closeBtn}>
                  <Text style={styles.closeText}>×</Text>
                </Pressable>
              </View>

              {/* Pregunta */}
              <View style={styles.questionWrap}>
                <Text style={styles.questionText}>{question}</Text>
              </View>

              {/* Footer */}
              <Text style={styles.cardFooter}>Carta #{cardNumber}</Text>
            </Pressable>
          </Pressable>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F1D7C6" },
  container: { flex: 1, padding: 24 },

  backBtn: { marginBottom: 14 },
  backText: { fontSize: 16, color: "#1F1B1A" },

  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#E8A7A7",
    textAlign: "center",
    marginTop: 10,
  },
  subtitle: {
    marginTop: 18,
    fontSize: 16,
    color: "#4B403C",
    textAlign: "center",
    lineHeight: 22,
  },
  counter: {
    marginTop: 10,
    fontSize: 14,
    color: "#6B5E59",
    textAlign: "center",
    marginBottom: 22,
  },

  deckArea: { flex: 1, justifyContent: "flex-end" },

  // Mazo (rectángulo grande tipo carta/mazo)
  deck: {
    alignSelf: "center",
    width: 220,
    height: 280,
    borderRadius: 22,
    backgroundColor: "rgba(26, 222, 117, 0.35)",
    borderWidth: 2,
    borderColor: "rgba(0,0,0,0.08)",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    marginBottom: 18,
  },

  bottomBox: {
    backgroundColor: "rgba(255,255,255,0.35)",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    padding: 16,
    marginBottom: 10,
  },
  bottomTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1F1B1A",
    textAlign: "center",
  },
  bottomSub: {
    marginTop: 6,
    fontSize: 14,
    color: "#6B5E59",
    textAlign: "center",
  },

  shuffleBtn: {
    marginTop: 14,
    alignSelf: "center",
    backgroundColor: "#E8A7A7",
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 14,
  },
  shuffleText: { color: "white", fontSize: 16, fontWeight: "800" },

  // Modal overlay
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
    padding: 18,
  },

  // Carta modal
  cardModal: {
    width: "100%",
    maxWidth: 420,
    height: "88%",
    borderRadius: 30,
    backgroundColor: "#E8A7A7",
    padding: 18,
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.6)",
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  pill: {
    backgroundColor: "rgba(255,255,255,0.35)",
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  pillText: { color: "white", fontWeight: "900", letterSpacing: 1 },

  closeBtn: {
    width: 48,
    height: 48,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  closeText: { color: "white", fontSize: 30, lineHeight: 30, marginTop: -2 },

  questionWrap: { flex: 1, justifyContent: "center", paddingHorizontal: 14 },
  questionText: {
    color: "white",
    fontSize: 36,
    fontWeight: "900",
    textAlign: "center",
    lineHeight: 44,
  },

  cardFooter: {
    textAlign: "center",
    color: "rgba(255,255,255,0.85)",
    fontWeight: "800",
    fontSize: 16,
    paddingBottom: 6,
  },
});
