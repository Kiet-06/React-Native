import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

export default function PermissionGate({
  status,
  canAskAgain,
  detail,
  onRequest,
  onRecheck,
}) {
  const denied = status === 'denied';

  const openSettings = () => {
    if (Platform.OS !== 'web') Linking.openSettings();
  };

  return (
    <View style={[styles.card, denied && styles.cardDenied]}>
      <View style={[styles.badge, denied && { backgroundColor: colors.stop }]}>
        <Text style={styles.badgeIcon}>{denied ? '⊘' : '⌖'}</Text>
      </View>

      <Text style={styles.title}>
        {denied ? 'Bạn đã từ chối quyền vị trí' : 'Cần quyền truy cập vị trí'}
      </Text>
      <Text style={styles.text}>
        {denied
          ? 'Không có quyền vị trí nên ứng dụng không thể hiển thị tọa độ, theo dõi hành trình hay tính quãng đường.'
          : 'GPSApp dùng vị trí thiết bị để ghi tọa độ, vẽ đường đi và tính quãng đường bạn đã di chuyển.'}
      </Text>

      <View style={styles.list}>
        <Text style={styles.item}>• Hiển thị tọa độ và độ chính xác</Text>
        <Text style={styles.item}>• Ghi lại hành trình và quãng đường</Text>
        <Text style={styles.item}>• Chỉ dùng khi ứng dụng đang mở</Text>
      </View>

      {detail ? (
        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>CHI TIẾT LỖI</Text>
          <Text style={styles.detailText}>{detail}</Text>
        </View>
      ) : null}

      {!denied || canAskAgain ? (
        <Pressable style={styles.btn} onPress={onRequest}>
          <Text style={styles.btnText}>
            {denied ? 'Thử cấp quyền lại' : 'Cho phép truy cập vị trí'}
          </Text>
        </Pressable>
      ) : (
        <>
          <Pressable style={styles.btn} onPress={openSettings}>
            <Text style={styles.btnText}>
              {Platform.OS === 'web' ? 'Hướng dẫn bật quyền' : 'Mở Cài đặt để cấp quyền'}
            </Text>
          </Pressable>
          {Platform.OS === 'web' ? (
            <Text style={styles.hint}>
              Bấm biểu tượng bên trái thanh địa chỉ, đặt "Vị trí" thành "Cho phép", rồi
              bấm "Kiểm tra lại". Nếu vẫn lỗi, mở bản Web ra tab riêng bằng biểu tượng ↗
              cạnh các nút My Device, Android, iOS, Web.
            </Text>
          ) : (
            <Text style={styles.hint}>
              Vào Cài đặt, mở GPSApp hoặc Expo Go, bật quyền Vị trí rồi quay lại đây.
            </Text>
          )}
        </>
      )}

      {denied ? (
        <Pressable style={styles.ghost} onPress={onRecheck}>
          <Text style={styles.ghostText}>Kiểm tra lại</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: 24,
    alignItems: 'center',
  },
  cardDenied: { borderColor: colors.stop },
  badge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.forest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeIcon: { color: colors.white, fontSize: 38 },
  title: {
    fontSize: 21,
    fontWeight: '800',
    color: colors.ink,
    marginTop: 16,
    textAlign: 'center',
  },
  text: {
    fontSize: 14,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 21,
  },
  list: { alignSelf: 'stretch', marginTop: 14, gap: 4 },
  item: { fontSize: 14, color: colors.ink, fontWeight: '600' },
  detailBox: {
    alignSelf: 'stretch',
    backgroundColor: '#FBE4DE',
    borderRadius: 12,
    padding: 12,
    marginTop: 14,
  },
  detailLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 1.5, color: colors.stop },
  detailText: { fontSize: 13, color: colors.ink, marginTop: 4 },
  btn: {
    alignSelf: 'stretch',
    backgroundColor: colors.trail,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  btnText: { color: colors.white, fontWeight: '800', fontSize: 16 },
  hint: {
    fontSize: 13,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 19,
  },
  ghost: {
    alignSelf: 'stretch',
    borderWidth: 2,
    borderColor: colors.line,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  ghostText: { color: colors.muted, fontWeight: '800', fontSize: 15 },
});