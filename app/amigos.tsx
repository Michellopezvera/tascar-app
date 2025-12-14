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

// Preguntas inventadas por ahora
const QUESTIONS_AMIGOS = [
  "¿Qué es lo que más valoras de nuestra amistad?",
  "¿Cuándo fue la última vez que te sentiste realmente apoyado por un amigo?",
  "¿Qué cosa mía te hace sentir en confianza?",
  "¿Qué momento compartido recuerdas con más cariño?",
  "¿Qué conversación pendiente crees que deberíamos tener?",
  "¿Qué te gustaría que hiciéramos más seguido juntos?",
  "¿Qué aprendiste de una amistad que perdiste?",
  "¿Qué significa para ti ser un buen amigo?",
  "¿En qué momentos sientes que puedes ser tú mismo conmigo?",
  "¿Qué gesto pequeño fortalece una amistad?",
  "¿Qué cosa te cuesta pedirle a un amigo?",
  "¿Qué tipo de amistad te gustaría cultivar en el futuro?",
];

export default function AmigosScreen() {
  const [remaining, setRemaining] = useState<string[]>(() => [...QUESTIONS_AMIGOS]);
  const [current, setCurrent] = useState<{ text: string; index: number } | null>(null);
  const [open, setOpen] = useState(false);

  const total = useMemo(() => QUESTIONS_AMIGOS.length, []);

  const drawCard = () => {
    if (open) return;

    if (remaining.length === 0) {
      setRemaining([...QUESTIONS_AMIGOS]);
      return;
    }

    const i = Math.floor(Math.random() * remaining.length);
    const text = remaining[i];

    const next = [...remaining];
    next.splice(i, 1);

    setRemaining(next);
    setCurrent({ text, index: total - next.length });
    setOpen(true);
  };

  const closeCard = () => setOpen(false);

  const shuffleDeck = () => {
    setRemaining([...QUESTIONS_AMIGOS]);
    setCurrent(null);
    setOpen(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Volver */}
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backText}>← Volver a mazos</Text>
        </Pressable>

        <Text style={styles.bigTitle}>Conociendo a mis amigos</Text>
        <Text style={styles.desc}>
          60 preguntas para entender mejor a mis amigos
        </Text>

        <Text style={styles.counter}>
          Cartas restantes: {remaining.length} / {total}
        </Text>

        {/* Mazo */}
        <Pressable onPress={drawCard} style={styles.deckWrap}>
          <View style={styles.deck} />
          <View style={styles.deckIcon}>
            <Text style={styles.deckIconText}>👥</Text>
          </View>
        </Pressable>

        {/* Panel inferior */}
        <View style={styles.bottomCard}>
          <Text style={styles.bottomTitle}>
            Haz clic en el mazo para sacar una carta
          </Text>
          <Text style={styles.bottomSub}>
            Toca la carta para descartarla y continuar
          </Text>

          <Pressable style={styles.shuffleBtn} onPress={shuffleDeck}>
            <Text style={styles.shuffleText}>🔀 Barajar Mazo</Text>
          </Pressable>
        </View>

        {/* Modal */}
        <Modal transparent visible={open} animationType="fade">
          <View style={styles.modalOverlay}>
            <Pressable style={StyleSheet.absoluteFill} onPress={closeCard} />

            <Pressable style={styles.cardModal} onPress={closeCard}>
              <View style={styles.cardTopRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>PREGUNTA</Text>
                </View>

                <View style={styles.closeBtn}>
                  <Text style={styles.closeText}>×</Text>
                </View>
              </View>

              <View style={styles.cardCenter}>
                <Text style={styles.questionText}>{current?.text}</Text>
              </View>

              <Text style={styles.cardIndex}>
                Carta #{current?.index ?? 1}
              </Text>
            </Pressable>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F3E0CF" },
  container: {
    flex: 1,
    backgroundColor: "#F3E0CF",
    paddingHorizontal: 22,
    paddingTop: 10,
  },

  backBtn: {
    alignSelf: "flex-start",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.45)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
  },
  backText: { fontSize: 14, fontWeight: "700", color: "#1F1B1A" },

  bigTitle: {
    marginTop: 18,
    fontSize: 40,
    fontWeight: "900",
    color: "rgba(232,167,167,0.70)",
    textAlign: "center",
  },
  desc: {
    marginTop: 10,
    fontSize: 18,
    color: "#4B403C",
    textAlign: "center",
    fontWeight: "700",
  },
  counter: {
    marginTop: 10,
    fontSize: 14,
    color: "#6B5E59",
    textAlign: "center",
    fontWeight: "600",
  },

  deckWrap: {
    marginTop: 40,
    alignSelf: "center",
    width: 190,
    height: 240,
    justifyContent: "center",
    alignItems: "center",
  },
  deck: {
    width: 170,
    height: 220,
    borderRadius: 22,
    backgroundColor: "#E8A7A7",
    transform: [{ perspective: 900 }, { rotateX: "12deg" }, { rotateY: "-12deg" }],
    shadowColor: "#000",
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },
  deckIcon: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  deckIconText: { fontSize: 36 },

  bottomCard: {
    marginTop: "auto",
    marginBottom: 18,
    backgroundColor: "rgba(255,255,255,0.35)",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
  },
  bottomTitle: { fontSize: 16, fontWeight: "900", color: "#1F1B1A" },
  bottomSub: { marginTop: 6, fontSize: 14, color: "#6B5E59" },

  shuffleBtn: {
    marginTop: 14,
    alignSelf: "center",
    backgroundColor: "#E8A7A7",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
  },
  shuffleText: { fontSize: 16, fontWeight: "900", color: "white" },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 18,
  },

  cardModal: {
    width: "100%",
    maxWidth: 360,
    height: 520,
    borderRadius: 26,
    padding: 16,
    backgroundColor: "#E8A7A7",
  },

  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tag: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.18)",
  },
  tagText: { color: "white", fontWeight: "900" },

  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  closeText: { color: "white", fontSize: 26, fontWeight: "900" },

  cardCenter: { flex: 1, justifyContent: "center", paddingHorizontal: 10 },
  questionText: {
    color: "white",
    fontSize: 30,
    lineHeight: 38,
    fontWeight: "900",
    textAlign: "center",
  },

  cardIndex: {
    textAlign: "center",
    color: "rgba(255,255,255,0.85)",
    fontSize: 16,
    fontWeight: "800",
  },
});
