import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Flashcard from '../components/Flashcard';
import ProgressBar from '../components/ProgressBar';
import StudyControls from '../components/StudyControls';
import ResultSummary from '../components/ResultSummary';

const INK = '#1B2F7A';
const HAND = 'PatrickHand_400Regular';
const UI_MED = 'BeVietnamPro_600SemiBold';

export default function StudyScreen({ deck, onExit }) {
  const [cards, setCards] = useState(deck.cards);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState({});
  const [finished, setFinished] = useState(false);
  const card = cards[index];

  const restart = (list) => {
    setCards(list);
    setIndex(0);
    setResults({});
    setFinished(false);
  };

  const goNext = () => (index < cards.length - 1 ? setIndex(index + 1) : setFinished(true));
  const goPrev = () => index > 0 && setIndex(index - 1);
  const mark = (status) => {
    setResults((r) => ({ ...r, [card.id]: status }));
    goNext();
  };

  const known = cards.filter((c) => results[c.id] === 'known').length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onExit} style={styles.exit}>
          <Text style={styles.exitText}>‹ Đổi bộ</Text>
        </Pressable>
        <Text style={styles.title}>{deck.title}</Text>
      </View>

      {finished ? (
        <ResultSummary
          total={cards.length}
          known={known}
          onRetryAll={() => restart(deck.cards)}
          onReviewWeak={() => restart(cards.filter((c) => results[c.id] !== 'known'))}
          onExit={onExit}
        />
      ) : (
        <View style={styles.body}>
          <ProgressBar current={index + 1} total={cards.length} color={deck.color} />
          <View style={styles.cardWrap}>
            <Flashcard card={card} color={deck.color} />
          </View>
          <StudyControls
            onPrev={goPrev}
            onNext={goNext}
            onKnown={() => mark('known')}
            onReview={() => mark('review')}
            isFirst={index === 0}
            isLast={index === cards.length - 1}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 8 },
  exit: { paddingVertical: 6 },
  exitText: { fontFamily: UI_MED, fontSize: 15, color: INK, textDecorationLine: 'underline' },
  title: { fontFamily: HAND, fontSize: 32, color: INK },
  body: { flex: 1, paddingHorizontal: 20, paddingTop: 10 },
  cardWrap: { marginVertical: 28 },
});