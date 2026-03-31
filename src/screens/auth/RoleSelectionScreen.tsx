import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

export default function RoleSelectionScreen() {
  const navigation = useNavigation<any>();
  const [selectedRole, setSelectedRole] = useState<string | null>('seeker'); // Pre-select based on design or user action

  const handleNext = () => {
    if (selectedRole) navigation.navigate('Login'); 
  };

  return (
    <View style={styles.container}>
      {/* Top App Bar Header logic */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textMuted} />
        </TouchableOpacity>
        <View style={styles.headerBrand}>
          <MaterialCommunityIcons name="shield-lock" size={20} color={colors.primary} />
          <Text style={styles.headerBrandText}>Roomie</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={24} color={colors.textLight} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.mainContent} showsVerticalScrollIndicator={false}>
        {/* Progress Indicator */}
        <View style={styles.progressMargin}>
          <View style={styles.progressIndicator}>
            <View style={[styles.progressBar, styles.progressActive]} />
            <View style={[styles.progressBar, styles.progressActive]} />
            <View style={[styles.progressBar, styles.progressInactive]} />
            <View style={[styles.progressBar, styles.progressInactive]} />
          </View>
        </View>

        {/* Header Section */}
        <View style={styles.headerSectionMargin}>
          <Text style={styles.title}>Bạn là ai?</Text>
          <Text style={styles.subtitle}>
            Hãy chọn vai trò của bạn để chúng tôi có thể cá nhân hóa trải nghiệm tốt nhất.
          </Text>
        </View>

        {/* Role Selection Cards */}
        <View style={styles.roleCardsContainer}>
          <TouchableOpacity 
            style={[styles.card, selectedRole === 'seeker' && styles.cardActive]} 
            onPress={() => setSelectedRole('seeker')}
            activeOpacity={0.8}
          >
            <View style={styles.cardHeader}>
              <MaterialCommunityIcons 
                name="school" 
                size={28} 
                color={selectedRole === 'seeker' ? colors.primaryDark : colors.textMuted} 
                style={styles.icon} 
              />
              <Text style={styles.cardTitle}>Sinh viên tìm trọ</Text>
              
              {/* Checkbox Icon Indicator */}
              <View style={styles.checkIconWrapper}>
                <Ionicons 
                  name={selectedRole === 'seeker' ? "checkmark-circle" : "ellipse-outline"} 
                  size={24} 
                  color={selectedRole === 'seeker' ? colors.primaryDark : colors.border} 
                />
              </View>
            </View>
            <Text style={styles.cardDesc}>
              Tìm bạn cùng phòng hợp tính, khám phá không gian sống an toàn và xác thực.
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.card, selectedRole === 'host' && styles.cardActive]} 
            onPress={() => setSelectedRole('host')}
            activeOpacity={0.8}
          >
            <View style={styles.cardHeader}>
              <MaterialCommunityIcons 
                name="home-city" 
                size={28} 
                color={selectedRole === 'host' ? colors.primaryDark : colors.textMuted} 
                style={styles.icon} 
              />
              <Text style={styles.cardTitle}>Chủ trọ</Text>

              {/* Checkbox Icon Indicator */}
              <View style={styles.checkIconWrapper}>
                <Ionicons 
                  name={selectedRole === 'host' ? "checkmark-circle" : "ellipse-outline"} 
                  size={24} 
                  color={selectedRole === 'host' ? colors.primaryDark : colors.border} 
                />
              </View>
            </View>
            <Text style={styles.cardDesc}>
              Đăng tin cho thuê, quản lý hợp đồng và tìm kiếm khách thuê uy tín đã xác thực eKYC.
            </Text>
          </TouchableOpacity>
        </View>

        {/* Security Badge */}
        <View style={styles.securityBadgeMargin}>
          <View style={styles.securityBadge}>
            <MaterialCommunityIcons name="shield-check-outline" size={16} color={colors.textLight} />
            <Text style={styles.securityText}>Mọi tài khoản đều bắt buộc xác thực eKYC</Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer Fixed */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.btn, !selectedRole && styles.btnDisabled]} 
          disabled={!selectedRole}
          onPress={handleNext}
        >
          <Text style={styles.btnText}>Tiếp tục</Text>
          <Ionicons name="arrow-forward" size={20} color={colors.surface} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F7F9FB' 
  },
  header: {
    paddingTop: 60,
    height: 100, // accommodate safe area + content
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerBrandText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
  mainContent: {
    paddingTop: 32,
    paddingHorizontal: 20,
    paddingBottom: 150, // Space for fixed footer
  },
  progressMargin: {
    marginBottom: 32,
  },
  progressIndicator: {
    flexDirection: 'row',
    gap: 4,
  },
  progressBar: {
    flex: 1,
    height: 6,
    borderRadius: 9999,
  },
  progressActive: {
    backgroundColor: '#004AC6',
  },
  progressInactive: {
    backgroundColor: '#E0E3E5',
  },
  headerSectionMargin: {
    marginBottom: 40,
  },
  title: { 
    fontSize: 30, 
    fontWeight: '800', 
    color: colors.text, 
    marginBottom: 10,
    letterSpacing: -0.5,
  },
  subtitle: { 
    fontSize: 16, 
    color: colors.textMuted, 
    lineHeight: 24,
    fontWeight: '500',
  },
  roleCardsContainer: {
    gap: 20,
  },
  card: { 
    backgroundColor: '#FFFFFF', 
    padding: 24, 
    borderRadius: 8, 
    borderWidth: 1.5,
    borderColor: 'transparent',
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.04, 
    shadowRadius: 16, 
    elevation: 2,
  },
  cardActive: { 
    borderColor: colors.primary, 
    backgroundColor: '#FFFFFF',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: { 
    marginRight: 16,
  },
  cardTitle: { 
    flex: 1,
    fontSize: 18, 
    fontWeight: '700', 
    color: colors.text, 
  },
  checkIconWrapper: {
    marginLeft: 'auto',
  },
  cardDesc: { 
    fontSize: 14, 
    color: colors.textMuted, 
    lineHeight: 22,
    paddingLeft: 44, // Align with text title
  },
  securityBadgeMargin: {
    marginTop: 76,
    alignItems: 'center',
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  securityText: { 
    fontSize: 12, 
    color: colors.textLight,
    fontWeight: '500',
  },
  footer: { 
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    paddingTop: 24,
    paddingHorizontal: 20,
    paddingBottom: 40, // Standard safe area bottom
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F2F4F6',
  },
  btn: { 
    backgroundColor: '#004AC6', 
    paddingVertical: 14, 
    borderRadius: 14, 
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#004AC6', 
    shadowOffset: { width: 0, height: 8 }, 
    shadowOpacity: 0.3, 
    shadowRadius: 16,
    elevation: 6,
  },
  btnDisabled: { 
    backgroundColor: colors.border, 
    shadowOpacity: 0, 
    elevation: 0,
  },
  btnText: { 
    color: colors.surface, 
    fontSize: 16, 
    fontWeight: '600' 
  }
});
