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

// Preguntas inventadas por ahora (después las reemplazas por las reales)
const QUESTIONS_PAREJA = [
  "¿Qué cosa pequeña hago que te hace sentir querido/a?",
  "Si pudiéramos repetir un día juntos, ¿cuál sería y por qué?",
  "¿Qué es algo que todavía no sabes de mí y te gustaría saber?",
  "¿En qué momento sentiste que esto iba en serio?",
  "¿Qué hábito mío te gustaría que cuidáramos para no perderlo?",
  "¿Qué conversación importante hemos evitado?",
  "¿Qué te gustaría que yo entendiera mejor de tu mundo?",
  "¿Qué es lo que más admiras de mí, pero casi nunca dices?",
  "¿Qué te da miedo perder de nuestra relación?",
  "¿Cómo se ve para ti un 'buen amor' en la vida real?",
  "¿Qué te hace sentir seguro/a conmigo?",
  "¿Qué te gustaría que hagamos más seguido como pareja?",
];

export default function ParejaScreen() {
  const [remaining, setRemaining] = useState<string[]>(() => [...QUESTIONS_PAREJA]);
  const [current, setCurrent] = useState<{ text: string; index: number } | null>(null);
  const [open, setOpen] = useState(false);

  const total = useMemo(() => QUESTIONS_PAREJA.length, []);

  const drawCard = () => {
    if (open) return;

    // Si ya no quedan, reinicia el mazo automáticamente
    if (remaining.length === 0) {
      setRemaining([...QUESTIONS_PAREJA]);
      return;
    }

    const i = Math.floor(Math.random() * remaining.length);
    const text = remaining[i];

    // quitar del mazo
    const next = [...remaining];
    next.splice(i, 1);

    setRemaining(next);
    setCurrent({ text, index: total - next.length });
    setOpen(true);
  };

  const closeCard = () => setOpen(false);

  const shuffleDeck = () => {
    setRemaining([...QUESTIONS_PAREJA]);
    setOpen(false);
    setCurrent(null);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Header */}
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backText}>← Volver a mazos</Text>
        </Pressable>

        <Text style={styles.bigTitle}>Conociendo a mi pareja</Text>
        <Text style={styles.desc}>60 preguntas íntimas para conocer a mi pareja</Text>

        <Text style={styles.counter}>
          Cartas restantes: {remaining.length} / {total}
        </Text>

        {/* “Mazo” */}
        <Pressable onPress={drawCard} style={styles.deckWrap}>
          <View style={styles.deck} />
          <View style={styles.deckDot} />
        </Pressable>

        {/* Panel inferior */}
        <View style={styles.bottomCard}>
          <Text style={styles.bottomTitle}>Haz clic en el mazo para sacar una carta</Text>
          <Text style={styles.bottomSub}>
            Haz clic en la carta sacada para descartarla y continuar
          </Text>

          <Pressable style={styles.shuffleBtn} onPress={shuffleDeck}>
            <Text style={styles.shuffleText}>🔀 Barajar Mazo</Text>
          </Pressable>
        </View>

        {/* Modal Carta */}
        <Modal transparent visible={open} animationType="fade">
          <View style={styles.modalOverlay}>
            <Pressable style={styles.modalOverlayPress} onPress={closeCard} />

            <View style={styles.cardModal}>
              {/* Tag + close */}
              <View style={styles.cardTopRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>PREGUNTA</Text>
                </View>

                <Pressable style={styles.closeBtn} onPress={closeCard}>
                  <Text style={styles.closeText}>×</Text>
                </Pressable>
              </View>

              <View style={styles.cardCenter}>
                <Text style={styles.questionText}>{current?.text}</Text>
              </View>

              <Text style={styles.cardIndex}>Carta #{current?.index ?? 1}</Text>
            </View>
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
    fontSize: 42,
    fontWeight: "900",
    color: "rgba(232,167,167,0.70)",
    textAlign: "center",
    letterSpacing: 0.2,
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
  deckDot: {
    position: "absolute",
    width: 70,
    height: 70,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.55)",
  },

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
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
  },
  shuffleText: { fontSize: 16, fontWeight: "900", color: "white" },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 18,
  },
  modalOverlayPress: {
    ...StyleSheet.absoluteFillObject,
  },

  cardModal: {
    width: "100%",
    maxWidth: 360,
    height: 520,
    borderRadius: 26,
    padding: 16,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.45)",
    backgroundColor: "#E8A7A7",
  },

  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  tag: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.18)",
  },
  tagText: { color: "white", fontWeight: "900", letterSpacing: 0.8 },

  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  closeText: { color: "white", fontSize: 26, fontWeight: "900", marginTop: -2 },

  cardCenter: { flex: 1, justifyContent: "center", paddingHorizontal: 10 },
  questionText: {
    color: "white",
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "900",
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.18)",
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 8,
  },

  cardIndex: {
    textAlign: "center",
    color: "rgba(255,255,255,0.85)",
    fontSize: 16,
    fontWeight: "800",
    paddingBottom: 4,
  },
});
