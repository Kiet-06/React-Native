import { useState } from 'react';
import { Text, View } from 'react-native';
import ProgressCard from './components/ProgressCard';
import ActionButton from './components/ActionButton';
import AnimatedMessage from './components/AnimatedMessage';

const TOTAL = 4;

export default function App() {
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(0);
  const finished = done === TOTAL;

  const press = () => {
    if (!started) setStarted(true);
    else if (!finished) setDone(done + 1);
    else {
      setStarted(false);
      setDone(0);
    }
  };

  const label = !started ? 'BẮT ĐẦU HỌC' : finished ? 'SANG TRANG MỚI' : 'XONG 1 PHIÊN';
  const message = finished ? 'Hoàn thành mục tiêu! Giỏi lắm 🏆' : 'Tập trung nhé, bạn làm được!';

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20, gap: 24, backgroundColor: '#a7c4a0' }}>
      <Text style={{ fontSize: 28, fontWeight: '900', color: '#14532d' }}>Sổ tay học tập ✏️</Text>
      <ProgressCard done={done} total={TOTAL} />
      <ActionButton label={label} onPress={press} />
      {started && <AnimatedMessage key={message} text={message} />}
    </View>
  );
}