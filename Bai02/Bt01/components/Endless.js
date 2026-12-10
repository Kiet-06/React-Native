import { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable } from 'react-native';

const LIST = 'https://raw.githubusercontent.com/first20hours/google-10000-english/master/google-10000-english-no-swears.txt';
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);

export default function Endless() {
  const queue = useRef([]);
  const meanings = useRef(['quyển sách', 'dòng sông', 'bạn bè', 'máy tính']);
  const [q, setQ] = useState(null);
  const [picked, setPicked] = useState(null);
  const [count, setCount] = useState(0);
  const [score, setScore] = useState(0);
  const [error, setError] = useState('');

  const load = async () => {
    setQ(null);
    setPicked(null);
    setError('');
    try {
      if (!queue.current.length) {
        const text = await (await fetch(LIST)).text();
        queue.current = shuffle(text.split('\n').filter((w) => w.length > 3));
      }
      for (let i = 0; i < 5; i++) {
        const en = queue.current.pop(); // lấy ra khỏi danh sách nên không lặp
        const res = await fetch(`https://api.mymemory.translated.net/get?q=${en}&langpair=en|vi`);
        const data = await res.json();
        if (Number(data.responseStatus) !== 200) break;
        const vi = data.responseData.translatedText.toLowerCase();
        if (vi === en) continue; // bỏ từ không dịch được
        const wrong = shuffle(meanings.current.filter((m) => m !== vi)).slice(0, 2);
        meanings.current.push(vi);
        setCount((c) => c + 1);
        setQ({ en, vi, options: shuffle([vi, ...wrong]) });
        return;
      }
      setError('Chưa lấy được từ mới (có thể hết lượt dịch hôm nay).');
    } catch (e) {
      setError('Lỗi mạng, hãy thử lại.');
    }
  };

  useEffect(() => { load(); }, []);

  const choose = (o) => {
    if (picked) return;
    setPicked(o);
    if (o === q.vi) setScore(score + 1);
  };

  const button = (label, color, onPress) => (
    <Pressable key={label} onPress={onPress} style={{ backgroundColor: color, padding: 14, borderRadius: 10 }}>
      <Text style={{ color: '#fff', textAlign: 'center', fontWeight: 'bold' }}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={{ gap: 12, backgroundColor: '#fff', padding: 16, borderRadius: 16 }}>
      <Text style={{ textAlign: 'center' }}>Từ thứ {count} | Đúng {score}</Text>
      {error !== '' && <Text style={{ textAlign: 'center', color: '#b91c1c' }}>{error}</Text>}
      {!q && !error && <Text style={{ textAlign: 'center' }}>Đang tải từ mới...</Text>}
      {q && <Text style={{ fontSize: 32, fontWeight: 'bold', textAlign: 'center' }}>{q.en}</Text>}
      {q && q.options.map((o) =>
        button(o, picked && o === q.vi ? '#15803d' : picked === o ? '#b91c1c' : '#4338ca', () => choose(o))
      )}
      {(picked || error !== '') && button('Tiếp tục ▶', '#374151', load)}
    </View>
  );
}