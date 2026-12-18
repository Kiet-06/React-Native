import React, { useRef, useState } from 'react';
import { Keyboard, ScrollView, StyleSheet, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import ClipHeader from './components/ClipHeader';
import NoteInput from './components/NoteInput';
import KeyButton from './components/KeyButton';
import StatusMessage from './components/StatusMessage';
import PasteBox from './components/PasteBox';

export default function App() {
  const [text, setText] = useState('');
  const [pasted, setPasted] = useState('');
  const [status, setStatus] = useState({
    type: 'info',
    message: 'Nhập nội dung rồi nhấn Sao chép.',
  });
  const pasteRef = useRef(null);
  const lastCopied = useRef('');

  const handleCopy = async () => {
    if (text.trim() === '') {
      setStatus({ type: 'error', message: 'Bạn chưa nhập nội dung để sao chép.' });
      return;
    }
    lastCopied.current = text;
    try {
      await Clipboard.setStringAsync(text);
      Keyboard.dismiss();
      setStatus({ type: 'success', message: `Đã sao chép ${text.length} ký tự vào Clipboard.` });
    } catch (e) {
      Keyboard.dismiss();
      setStatus({
        type: 'info',
        message: 'Trình duyệt chặn Clipboard hệ thống. Nội dung được lưu tạm trong ứng dụng, nhấn Dán để xem.',
      });
    }
  };

  const handlePaste = async () => {
    let content = '';
    try {
      content = await Clipboard.getStringAsync();
    } catch (e) {
      if (lastCopied.current) {
        setPasted(lastCopied.current);
        setStatus({
          type: 'info',
          message: 'Trình duyệt chặn đọc Clipboard hệ thống, đã dán nội dung vừa sao chép trong ứng dụng.',
        });
      } else {
        setStatus({
          type: 'error',
          message: 'Chưa có nội dung để dán. Hãy nhấn Sao chép trước, hoặc nhấn Ctrl + V trong khung dán.',
        });
        if (pasteRef.current) pasteRef.current.focus();
      }
      return;
    }
    if (!content || content.trim() === '') {
      setStatus({ type: 'error', message: 'Clipboard đang trống, chưa có gì để dán.' });
      return;
    }
    setPasted(content);
    setStatus({ type: 'success', message: 'Đã dán nội dung từ Clipboard.' });
  };

  const handleClear = () => {
    if (text === '' && pasted === '') {
      setStatus({ type: 'error', message: 'Không có nội dung để xóa.' });
      return;
    }
    setText('');
    setPasted('');
    setStatus({ type: 'info', message: 'Đã xóa nội dung.' });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.board}>
          <ClipHeader title="Ứng dụng sao chép văn bản" />

          <NoteInput value={text} onChangeText={setText} />

          <View style={styles.keys}>
            <KeyButton label="Sao chép" color="#F2B134" edge="#B8841C" textColor="#2A2110" onPress={handleCopy} />
            <KeyButton label="Dán" color="#5EC8A8" edge="#3A917A" textColor="#0F2F27" onPress={handlePaste} />
            <KeyButton label="Xóa" color="#F06A6A" edge="#B33D3D" textColor="#3A0F0F" onPress={handleClear} />
          </View>

          <StatusMessage type={status.type} message={status.message} />

          <PasteBox content={pasted} onChangeText={setPasted} inputRef={pasteRef} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#14181C' },
  scroll: { padding: 20, paddingTop: 48 },
  board: {
    backgroundColor: '#2A3038',
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingBottom: 22,
    overflow: 'hidden',
  },
  keys: { flexDirection: 'row', marginTop: 22, marginHorizontal: -4 },
});