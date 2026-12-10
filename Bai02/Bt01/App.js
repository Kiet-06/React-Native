import { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';
import * as Speech from 'expo-speech';
import Endless from './components/Endless';

const make = (topic, list) => list.map(([en, vi]) => ({ en, vi, topic }));
const FIRST_WORDS = [
  ...make('Trường học', [['book', 'quyển sách'], ['school', 'trường học'], ['teacher', 'giáo viên'], ['pencil', 'bút chì']]),
  ...make('Thiên nhiên', [['water', 'nước'], ['tree', 'cái cây'], ['river', 'dòng sông'], ['mountain', 'ngọn núi']]),
  ...make('Đồ ăn', [['apple', 'quả táo'], ['bread', 'bánh mì'], ['milk', 'sữa'], ['rice', 'cơm']]),
];
const speak = (word) => Speech.speak(word, { language: 'en-US' });
const shuffle = (list) => [...list].sort(() => Math.random() - 0.5);

function Btn({ title, onPress, color = '#4338ca' }) {
  return (
    <Pressable style={[styles.button, { backgroundColor: color }]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}

const toggle = (list, item) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);

function Flashcard({ words, learned, setLearned, favorites, setFavorites }) {
  const [topic, setTopic] = useState('Tất cả');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const topics = ['Tất cả', 'Yêu thích', ...new Set(words.map((w) => w.topic))];
  const list = words.filter((w) =>
    topic === 'Tất cả' ? true : topic === 'Yêu thích' ? favorites.includes(w.en) : w.topic === topic
  );
  const i = list.length ? index % list.length : 0;
  const word = list[i];
  const go = (n) => {
    setIndex(n);
    setFlipped(false);
  };

  return (
    <View style={styles.section}>
      <View style={styles.row}>
        {topics.map((t) => (
          <Btn key={t} title={t} color={t === topic ? '#4338ca' : '#9ca3af'} onPress={() => { setTopic(t); go(0); }} />
        ))}
      </View>
      {!word ? (
        <Text style={styles.box}>Chưa có từ nào trong mục này.</Text>
      ) : (
        <>
          <Pressable style={[styles.flash, flipped && { backgroundColor: '#fde68a' }]} onPress={() => setFlipped(!flipped)}>
            <Text>{i + 1}/{list.length}</Text>
            <Text style={styles.word}>{flipped ? word.vi : word.en}</Text>
            <Text>Chạm để lật thẻ</Text>
          </Pressable>
          <View style={styles.row}>
            <Btn title="🔊 Nghe" onPress={() => speak(word.en)} />
            <Btn title={favorites.includes(word.en) ? '❤️ Đã thích' : '🤍 Thích'} color="#be185d"
              onPress={() => setFavorites(toggle(favorites, word.en))} />
            <Btn title={learned.includes(word.en) ? '✅ Đã thuộc' : 'Đánh dấu thuộc'} color="#15803d"
              onPress={() => setLearned(toggle(learned, word.en))} />
          </View>
          <View style={styles.row}>
            <Btn title="◀ Trước" onPress={() => go((i - 1 + list.length) % list.length)} />
            <Btn title="🔀 Ngẫu nhiên" onPress={() => go(Math.floor(Math.random() * list.length))} />
            <Btn title="Sau ▶" onPress={() => go(i + 1)} />
          </View>
        </>
      )}
    </View>
  );
}

function makeQuestion(words) {
  const three = shuffle(words).slice(0, 3);
  return { answer: three[0], options: shuffle(three) };
}

function Quiz({ words, best, setBest }) {
  const [reverse, setReverse] = useState(false);
  const [q, setQ] = useState(() => makeQuestion(words));
  const [picked, setPicked] = useState(null);
  const [count, setCount] = useState(1);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const ask = reverse ? 'vi' : 'en';
  const reply = reverse ? 'en' : 'vi';

  const choose = (o) => {
    if (picked) return;
    setPicked(o);
    if (o === q.answer) setScore(score + 1);
  };
  const restart = () => {
    setQ(makeQuestion(words));
    setPicked(null);
    setCount(1);
    setScore(0);
    setFinished(false);
  };
  const next = () => {
    if (count === 5) {
      setFinished(true);
      setBest(Math.max(best, score));
      return;
    }
    setQ(makeQuestion(words));
    setPicked(null);
    setCount(count + 1);
  };

  if (finished)
    return (
      <View style={styles.section}>
        <Text style={styles.box}>Kết quả: {score}/5 {score >= 4 ? '🎉' : '💪'}</Text>
        <Btn title="Làm lại" onPress={restart} />
      </View>
    );

  return (
    <View style={styles.section}>
      <Btn title={reverse ? 'Chiều: Việt → Anh' : 'Chiều: Anh → Việt'} color="#374151"
        onPress={() => { setReverse(!reverse); restart(); }} />
      <Text style={styles.box}>Câu {count}/5, đúng {score}</Text>
      <Text style={[styles.box, styles.word]}>{q.answer[ask]}</Text>
      {q.options.map((o) => (
        <Btn key={o.en} title={o[reply]} onPress={() => choose(o)}
          color={picked && o === q.answer ? '#15803d' : picked === o ? '#b91c1c' : '#4338ca'} />
      ))}
      {picked && <Btn title={count === 5 ? 'Xem kết quả' : 'Câu tiếp'} color="#374151" onPress={next} />}
    </View>
  );
}

function Spelling({ words }) {
  const [word, setWord] = useState(() => shuffle(words)[0]);
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');
  const check = () =>
    setMessage(text.trim().toLowerCase() === word.en ? '✅ Chính xác!' : '❌ Chưa đúng, thử lại');
  const next = () => {
    setWord(shuffle(words.filter((w) => w !== word))[0]);
    setText('');
    setMessage('');
  };

  return (
    <View style={styles.section}>
      <Text style={[styles.box, styles.word]}>{word.vi}</Text>
      <TextInput style={styles.box} placeholder="Gõ từ tiếng Anh" value={text} onChangeText={setText}
        autoCapitalize="none" onSubmitEditing={check} />
      <Btn title="Kiểm tra" onPress={check} />
      <View style={styles.row}>
        <Btn title="💡 Gợi ý" color="#b45309"
          onPress={() => setMessage(`Bắt đầu bằng "${word.en[0]}", có ${word.en.length} chữ cái`)} />
        <Btn title="🔊 Nghe" onPress={() => speak(word.en)} />
        <Btn title="Từ khác" color="#374151" onPress={next} />
      </View>
      {message !== '' && <Text style={styles.box}>{message}</Text>}
    </View>
  );
}

function Dictionary({ words, setWords }) {
  const [search, setSearch] = useState('');
  const [en, setEn] = useState('');
  const [vi, setVi] = useState('');
  const [message, setMessage] = useState('');

  const add = () => {
    const newEn = en.trim().toLowerCase();
    if (!newEn || !vi.trim()) return setMessage('Hãy nhập đủ từ và nghĩa');
    if (words.some((w) => w.en === newEn)) return setMessage('Từ này đã có');
    setWords([...words, { en: newEn, vi: vi.trim(), topic: 'Của tôi' }]);
    setEn('');
    setVi('');
    setMessage('Đã thêm từ mới');
  };
  const remove = (w) => {
    if (words.length <= 3) return setMessage('Cần giữ ít nhất 3 từ');
    setWords(words.filter((x) => x !== w));
  };
  const key = search.trim().toLowerCase();
  const shown = words.filter((w) => w.en.includes(key) || w.vi.toLowerCase().includes(key));

  return (
    <View style={styles.section}>
      <TextInput style={styles.box} placeholder="Từ tiếng Anh" value={en} onChangeText={setEn} />
      <TextInput style={styles.box} placeholder="Nghĩa tiếng Việt" value={vi} onChangeText={setVi} />
      <Btn title="Thêm từ" onPress={add} />
      {message !== '' && <Text style={styles.box}>{message}</Text>}
      <TextInput style={styles.box} placeholder="🔍 Tìm kiếm" value={search} onChangeText={setSearch} />
      {shown.map((w) => (
        <View key={w.en} style={[styles.box, styles.row]}>
          <Text style={{ flex: 1 }}>{w.en}: {w.vi}</Text>
          <Pressable onPress={() => speak(w.en)}><Text>🔊</Text></Pressable>
          <Pressable onPress={() => remove(w)}><Text>🗑️</Text></Pressable>
        </View>
      ))}
    </View>
  );
}

export default function App() {
  const [tab, setTab] = useState('Thẻ từ');
  const [words, setWords] = useState(FIRST_WORDS);
  const [learned, setLearned] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [best, setBest] = useState(0);
  const [dark, setDark] = useState(false);
  const done = words.filter((w) => learned.includes(w.en)).length;

  return (
    <View style={{ flex: 1, backgroundColor: dark ? '#111827' : '#eef2ff' }}>
      <View style={styles.header}>
        <Text style={styles.title}>📚 Học Từ Vựng</Text>
        <Pressable onPress={() => setDark(!dark)}>
          <Text style={styles.title}>{dark ? '☀️' : '🌙'}</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Text style={styles.box}>
          Đã thuộc {done}/{words.length} | Yêu thích {favorites.length} | Kỷ lục {best}/5
        </Text>
        <View style={styles.track}>
          <View style={{ height: 8, backgroundColor: '#15803d', width: `${(done / words.length) * 100}%` }} />
        </View>
        <View style={{ display: tab === 'Thẻ từ' ? 'flex' : 'none' }}>
          <Endless />
        </View>
        {tab === 'Trắc nghiệm' && <Quiz words={words} best={best} setBest={setBest} />}
        {tab === 'Luyện viết' && <Spelling words={words} />}
        {tab === 'Từ điển' && <Dictionary words={words} setWords={setWords} />}
      </ScrollView>
      <View style={styles.tabs}>
        {['Thẻ từ', 'Trắc nghiệm', 'Luyện viết', 'Từ điển'].map((t) => (
          <Btn key={t} title={t} color={tab === t ? '#4338ca' : '#9ca3af'} onPress={() => setTab(t)} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#312e81', padding: 16, paddingTop: 48 },
  title: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  section: { gap: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', alignItems: 'center' },
  box: { backgroundColor: '#fff', padding: 12, borderRadius: 10, textAlign: 'center' },
  flash: { height: 200, backgroundColor: '#fff', borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  word: { fontSize: 30, fontWeight: 'bold', marginVertical: 8 },
  button: { padding: 10, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  track: { height: 8, backgroundColor: '#d1d5db', borderRadius: 4, overflow: 'hidden' },
  tabs: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'center', padding: 10, backgroundColor: '#fff' },
});