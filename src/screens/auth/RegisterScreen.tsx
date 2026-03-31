import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

export default function RegisterScreen() {
  const navigation = useNavigation<any>();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color={colors.textMuted} />
          </TouchableOpacity>
        </View>

        {/* Welcome Header */}
        <View style={styles.welcomeSection}>
          <Text style={styles.title}>Bắt đầu{"\n"}hành trình</Text>
          <Text style={styles.subtitle}>
            Tạo tài khoản để tìm kiếm người bạn cùng phòng lý tưởng và an toàn.
          </Text>
        </View>

        {/* Trust Indicator Banner */}
        <View style={styles.trustBanner}>
          <MaterialCommunityIcons name="shield-check" size={24} color={colors.primary} />
          <Text style={styles.trustText}>
            Xác thực sinh viên .edu để tăng độ tin cậy và nhận huy hiệu Verified ngay khi đăng ký.
          </Text>
        </View>

        {/* Registration Form */}
        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Họ tên</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={20} color={colors.textLight} style={styles.inputIcon} />
              <TextInput style={styles.input} placeholder="Nguyễn Văn A" placeholderTextColor={colors.textLight} />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color={colors.textLight} style={styles.inputIcon} />
              <TextInput style={styles.input} placeholder="vi-du@sinhvien.edu.vn" keyboardType="email-address" autoCapitalize="none" placeholderTextColor={colors.textLight} />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Số điện thoại</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="call-outline" size={20} color={colors.textLight} style={styles.inputIcon} />
              <TextInput style={styles.input} placeholder="09xx xxx xxx" keyboardType="phone-pad" placeholderTextColor={colors.textLight} />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Mật khẩu</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color={colors.textLight} style={styles.inputIcon} />
              <TextInput 
                style={styles.input} 
                placeholder="••••••••" 
                secureTextEntry={!showPassword} 
                placeholderTextColor={colors.textLight} 
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons 
                  name={showPassword ? "eye-outline" : "eye-off-outline"} 
                  size={20} 
                  color={colors.textLight} 
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.actionSection}>
            <TouchableOpacity style={styles.btnPrimary} onPress={() => navigation.navigate('HomeTabs')}>
              <Text style={styles.btnPrimaryText}>Đăng ký</Text>
              <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Divider */}
        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>HOẶC ĐĂNG KÝ VỚI</Text>
          <View style={styles.divider} />
        </View>

        {/* Social Register */}
        <View style={styles.socialContainer}>
          <TouchableOpacity style={styles.socialBtn}>
            <MaterialCommunityIcons name="google" size={20} color={colors.text} style={styles.socialIcon} />
            <Text style={styles.socialText}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <MaterialCommunityIcons name="facebook" size={20} color="#1877F2" style={styles.socialIcon} />
            <Text style={styles.socialText}>Facebook</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.loginLink} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginText}>Đã có tài khoản? <Text style={styles.linkBold}>Đăng nhập ngay</Text></Text>
        </TouchableOpacity>

        {/* Security Footer */}
        <View style={styles.securityFooter}>
          <View style={styles.securityBadge}>
            <Ionicons name="lock-closed" size={14} color={colors.textLight} />
            <Text style={styles.securityBadgeText}>Kết nối được mã hóa 256-bit</Text>
          </View>
          <Text style={styles.noteText}>
            Bằng cách đăng ký, bạn xác nhận rằng bạn là sinh viên và cam kết tuân thủ các quy tắc cộng đồng của RoomieMatch.
          </Text>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F7F9FB', 
  },
  scrollContent: {
    paddingTop: 60, // Top safe area padding
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  header: {
    marginBottom: 24,
    marginLeft: -8, // Offset padding for icon alignment
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeSection: {
    marginBottom: 32,
    gap: 8,
  },
  title: { 
    fontSize: 30, 
    fontWeight: '800', 
    color: '#191C1E', 
    lineHeight: 38,
  },
  subtitle: { 
    fontSize: 16, 
    fontWeight: '500',
    color: colors.textMuted, 
    lineHeight: 24, 
  },
  trustBanner: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#DBE1FF', 
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12, 
    marginBottom: 32,
    gap: 12,
  },
  trustText: { 
    flex: 1, 
    fontSize: 13, 
    fontWeight: '500',
    color: colors.primaryDark, 
    lineHeight: 20,
  },
  formContainer: {
    marginBottom: 16,
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: { 
    fontSize: 14, 
    color: colors.textMuted, 
    fontWeight: '500', 
  },
  inputContainer: { 
    backgroundColor: '#FFFFFF', 
    borderRadius: 8, 
    paddingHorizontal: 16, 
    height: 52, 
    alignItems: 'center', 
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.border,
  },
  inputIcon: { 
    marginRight: 10,
  },
  input: { 
    flex: 1, 
    fontSize: 16, 
    color: colors.text, 
  },
  actionSection: {
    paddingTop: 8,
  },
  btnPrimary: { 
    backgroundColor: colors.primary, 
    paddingVertical: 14, 
    borderRadius: 8, 
    alignItems: 'center', 
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  btnPrimaryText: { 
    color: colors.surface, 
    fontSize: 16, 
    fontWeight: '600', 
  },
  dividerContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginVertical: 32, 
  },
  divider: { 
    flex: 1, 
    height: 1, 
    backgroundColor: '#C3C6D7', 
  },
  dividerText: { 
    marginHorizontal: 16, 
    color: colors.textLight, 
    fontSize: 12, 
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  socialContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 32,
    gap: 16,
  },
  socialBtn: { 
    flex: 1, 
    flexDirection: 'row', 
    backgroundColor: '#FFFFFF', 
    paddingVertical: 14, 
    borderRadius: 8, 
    alignItems: 'center', 
    justifyContent: 'center', 
    borderWidth: 1, 
    borderColor: colors.border,
  },
  socialIcon: {
    marginRight: 8,
  },
  socialText: { 
    fontSize: 16, 
    color: colors.textMuted, 
    fontWeight: '600', 
  },
  loginLink: { 
    alignItems: 'center', 
    marginBottom: 0, 
  },
  loginText: { 
    color: colors.textMuted, 
    fontSize: 16,
    fontWeight: '500',
  },
  linkBold: { 
    color: colors.primary, 
    fontWeight: '600', 
  },
  securityFooter: {
    marginTop: 48,
    alignItems: 'center',
    gap: 8,
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  securityBadgeText: {
    fontSize: 13,
    color: colors.textLight,
    fontWeight: '500',
  },
  noteText: { 
    textAlign: 'center', 
    fontSize: 12, 
    color: '#475668', 
    lineHeight: 18,
    paddingHorizontal: 16,
  }
});
