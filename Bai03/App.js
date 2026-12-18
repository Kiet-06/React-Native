import React, { useState } from 'react';
import { Alert, Platform, StyleSheet, View } from 'react-native';
import Header from './components/Header';
import ActionButton from './components/ActionButton';
import ResultText from './components/ResultText';
import ConfirmDialog from './components/ConfirmDialog';

const PAPER = '#F3EEE2';

export default function App() {
  const [action, setAction] = useState('');
  const [choice, setChoice] = useState('');
  const [dialog, setDialog] = useState(null);

  // Ghi lại thao tác và kết quả để hiển thị trên giao diện
  const record = (actionName, choiceName) => {
    setAction(actionName);
    setChoice(choiceName);
  };

  // Điện thoại (Android/iOS): dùng API Alert của React Native.
  // Web (Snack): Alert không hiển thị nên dùng hộp thoại ConfirmDialog cùng nội dung.
  const showDialog = (title, message, buttons) => {
    if (Platform.OS === 'web') {
      setDialog({ title, message, buttons });
    } else {
      Alert.alert(title, message, buttons, { cancelable: false });
    }
  };

  // Nút Lưu thông tin: thông báo thành công
  const handleSave = () => {
    record('Lưu thông tin', 'Thành công');
    showDialog('Thành công', 'Lưu thông tin thành công!', [{ text: 'OK' }]);
  };

  // Nút Xóa dữ liệu: hộp thoại với hai lựa chọn Đồng ý và Hủy bỏ
  const handleDelete = () => {
    showDialog('Xác nhận xóa', 'Bạn có chắc chắn muốn xóa dữ liệu không?', [
      { text: 'Hủy bỏ', style: 'cancel', onPress: () => record('Xóa dữ liệu', 'Hủy bỏ') },
      { text: 'Đồng ý', style: 'destructive', onPress: () => record('Xóa dữ liệu', 'Đồng ý') },
    ]);
  };

  // Nút Thoát: chỉ hiển thị hộp thoại xác nhận kết thúc phiên làm việc
  const handleExit = () => {
    record('Thoát', 'Đã kết thúc phiên làm việc');
    showDialog('Kết thúc phiên làm việc', 'Phiên làm việc của bạn đã được kết thúc.', [
      { text: 'Đóng' },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Header title="Ứng dụng xác nhận thao tác" />

        <ActionButton label="Lưu thông tin" color="#1F7A6D" onPress={handleSave} />
        <ActionButton label="Xóa dữ liệu" color="#D9472B" onPress={handleDelete} />
        <ActionButton label="Thoát" color="#E9A23B" textColor="#1F1B16" onPress={handleExit} />

        <ResultText action={action} choice={choice} />
      </View>

      <ConfirmDialog dialog={dialog} onClose={() => setDialog(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PAPER },
  content: { flex: 1, padding: 24, paddingTop: 48 },
});