
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../constants/theme';

export default function StudentTable({
  data = [],
  onEdit,
  onDelete,
  onSelect,
}) {
  if (!data.length) {
    return (
      <View style={styles.empty}>
        <Ionicons
          name="file-tray-outline"
          size={42}
          color={theme.colors.muted}
        />
        <Text style={styles.emptyTitle}>Không tìm thấy sinh viên</Text>
        <Text style={styles.emptyText}>
          Hãy thử thay đổi từ khóa tìm kiếm hoặc bộ lọc lớp.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {data.map((item) => {
        const score = Number(item.score || 0);

        return (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.85}
            style={styles.card}
            onPress={() => onSelect?.(item)}
          >
            <View style={styles.cardTop}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {(item.fullname || '?').trim().charAt(0).toUpperCase()}
                </Text>
              </View>

              <View style={styles.info}>
                <Text style={styles.name}>{item.fullname}</Text>
                <Text style={styles.code}>{item.code}</Text>
              </View>

              <View style={styles.scoreBox}>
                <Text style={styles.scoreLabel}>ĐIỂM</Text>
                <Text
                  style={[
                    styles.score,
                    { color: score >= 8 ? theme.colors.success : theme.colors.accent },
                  ]}
                >
                  {score.toFixed(1)}
                </Text>
              </View>
            </View>

            <View style={styles.details}>
              <View style={styles.detail}>
                <Ionicons
                  name="school-outline"
                  size={15}
                  color={theme.colors.secondary}
                />
                <Text style={styles.detailText} numberOfLines={1}>
                  {item.class_name || 'Chưa có lớp'}
                </Text>
              </View>

              {!!item.email && (
                <View style={styles.detail}>
                  <Ionicons
                    name="mail-outline"
                    size={15}
                    color={theme.colors.muted}
                  />
                  <Text style={styles.detailText} numberOfLines={1}>
                    {item.email}
                  </Text>
                </View>
              )}

              {!!item.phone && (
                <View style={styles.detail}>
                  <Ionicons
                    name="call-outline"
                    size={15}
                    color={theme.colors.muted}
                  />
                  <Text style={styles.detailText}>
                    {item.phone}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.bottom}>
              <Text style={styles.bottomLabel}>STUDENT PROFILE</Text>

              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => onEdit?.(item)}
                >
                  <Ionicons
                    name="create-outline"
                    size={17}
                    color={theme.colors.secondary}
                  />
                  <Text style={styles.editText}>Sửa</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => onDelete?.(item)}
                >
                  <Ionicons
                    name="trash-outline"
                    size={17}
                    color={theme.colors.danger}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 17,
    padding: 15,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: theme.colors.lightTeal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: theme.colors.secondary,
    fontSize: 19,
    fontWeight: '900',
  },
  info: {
    flex: 1,
    marginLeft: 11,
  },
  name: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: '900',
  },
  code: {
    color: theme.colors.muted,
    fontSize: 11,
    marginTop: 4,
    letterSpacing: 0.5,
  },
  scoreBox: {
    minWidth: 48,
    alignItems: 'center',
    padding: 7,
    borderRadius: 10,
    backgroundColor: theme.colors.background,
  },
  scoreLabel: {
    fontSize: 8,
    fontWeight: '900',
    color: theme.colors.muted,
  },
  score: {
    fontSize: 19,
    fontWeight: '900',
    marginTop: 2,
  },
  details: {
    marginTop: 15,
    gap: 8,
  },
  detail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    color: theme.colors.muted,
    fontSize: 11,
    flex: 1,
  },
  bottom: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    marginTop: 15,
    paddingTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomLabel: {
    fontSize: 8,
    letterSpacing: 1,
    color: theme.colors.muted,
    fontWeight: '900',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: theme.colors.lightTeal,
  },
  editText: {
    fontSize: 11,
    fontWeight: '800',
    color: theme.colors.secondary,
  },
  deleteButton: {
    width: 32,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9E9E9',
  },
  empty: {
    backgroundColor: theme.colors.surface,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 35,
    alignItems: 'center',
  },
  emptyTitle: {
    color: theme.colors.primary,
    fontSize: 15,
    fontWeight: '900',
    marginTop: 12,
  },
  emptyText: {
    color: theme.colors.muted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 7,
    lineHeight: 19,
  },
});
