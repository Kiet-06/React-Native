
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import AssetExample from './AssetExample';
import theme from '../constants/theme';

const menus = [
  {
    id: 'dashboard',
    title: 'Tổng quan',
    icon: 'grid-outline',
  },
  {
    id: 'students',
    title: 'Sinh viên',
    icon: 'people-outline',
  },
  {
    id: 'classes',
    title: 'Lớp học',
    icon: 'school-outline',
  },
  {
    id: 'analytics',
    title: 'Thống kê',
    icon: 'bar-chart-outline',
  },
];

function SidebarContent({
  activeScreen,
  onNavigate,
  onClose,
}) {
  return (
    <View style={styles.sidebar}>
      {/* LOGO */}
      <View style={styles.brand}>
        <AssetExample />
      </View>

      {/* TIÊU ĐỀ MENU */}
      <Text style={styles.section}>
        MENU CHÍNH
      </Text>

      {/* DANH SÁCH MENU */}
      {menus.map((item) => {
        const active = activeScreen === item.id;

        return (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.8}
            style={[
              styles.menuItem,
              active && styles.activeMenu,
            ]}
            onPress={() => {
              onNavigate(item.id);
              onClose?.();
            }}
          >
            <Ionicons
              name={item.icon}
              size={20}
              color={
                active
                  ? '#FFFFFF'
                  : theme.colors.muted
              }
            />

            <Text
              style={[
                styles.menuText,
                active && styles.activeText,
              ]}
            >
              {item.title}
            </Text>

            {active && (
              <View style={styles.activeDot} />
            )}
          </TouchableOpacity>
        );
      })}

      {/* FOOTER */}
      <View style={styles.footer}>
        <View style={styles.footerIcon}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={theme.colors.secondary}
          />
        </View>

        <Text style={styles.footerText}>
          StudentApp
        </Text>

        <Text style={styles.version}>
          VERSION 1.0.0
        </Text>
      </View>
    </View>
  );
}

export default function Sidebar({
  activeScreen,
  onNavigate,
  visible = false,
  onClose,
  showDesktop = false,
}) {
  return (
    <>
      {/* SIDEBAR CỐ ĐỊNH TRÊN WEB RỘNG */}
      {showDesktop && (
        <View style={styles.desktop}>
          <SidebarContent
            activeScreen={activeScreen}
            onNavigate={onNavigate}
          />
        </View>
      )}

      {/* SIDEBAR TRƯỢT TRÊN MÀN HÌNH NHỎ */}
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={onClose}
      >
        <View style={styles.overlay}>
          {/* VÙNG BÊN NGOÀI ĐỂ ĐÓNG MENU */}
          <TouchableOpacity
            style={styles.backdrop}
            activeOpacity={1}
            onPress={onClose}
          />

          {/* NỘI DUNG SIDEBAR */}
          <View style={styles.mobilePanel}>
            <SidebarContent
              activeScreen={activeScreen}
              onNavigate={onNavigate}
              onClose={onClose}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  // SIDEBAR DESKTOP
  desktop: {
    width: 235,
    flexShrink: 0,
    backgroundColor: theme.colors.surface,
    borderRightWidth: 1,
    borderRightColor: theme.colors.border,
  },

  sidebar: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    padding: 18,
  },

  // LOGO
  brand: {
    paddingVertical: 12,
    marginBottom: 35,
  },

  // TIÊU ĐỀ MENU
  section: {
    color: theme.colors.muted,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.7,
    marginBottom: 13,
    marginLeft: 8,
  },

  // MENU ITEM
  menuItem: {
    height: 48,
    paddingHorizontal: 13,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 7,
  },

  activeMenu: {
    backgroundColor: theme.colors.primary,
  },

  menuText: {
    fontSize: 13,
    color: theme.colors.muted,
    fontWeight: '700',
    flex: 1,
  },

  activeText: {
    color: '#FFFFFF',
  },

  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.accent,
  },

  // FOOTER
  footer: {
    marginTop: 'auto',
    padding: 14,
    backgroundColor: theme.colors.background,
    borderRadius: 14,
  },

  footerIcon: {
    marginBottom: 8,
  },

  footerText: {
    fontWeight: '900',
    color: theme.colors.primary,
  },

  version: {
    fontSize: 9,
    color: theme.colors.muted,
    marginTop: 5,
    letterSpacing: 1,
  },

  // MENU TRƯỢT
  overlay: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  backdrop: {
    flex: 1,
  },

  mobilePanel: {
    width: 255,
    maxWidth: '85%',
    backgroundColor: '#FFFFFF',
  },
});
