import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

export default function LoginScreen() {
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Decorative Background Elements */}
        <View style={styles.blurCircleTop} />
        <View style={styles.brandBadge}>
          <MaterialCommunityIcons name="shield-lock" size={24} color={colors.surface} />
        </View>

        <View style={styles.headerBrand}>
          <Text style={styles.brandText}>Roomie</Text>
        </View>

        {/* Visual Anchor / Illustration Placeholder */}
        <View style={styles.illustrationContainer}>
          <View style={styles.illustrationPlaceholder}>
            <MaterialCommunityIcons name="home-group" size={64} color={colors.primary} style={{opacity: 0.5}} />
          </View>
        </View>

        {/* Header Section */}
        <View style={styles.headerSection}>
          <Text style={styles.title}>Chào mừng{"\n"}trở lại!</Text>
          <Text style={styles.subtitle}>Tìm người ở ghép phù hợp và an toàn ngay hôm nay.</Text>
        </View>

        {/* Login Form */}
        <View style={styles.formContainer}>
          {/* Email Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color={colors.textLight} style={styles.inputIcon} />
              <TextInput 
                style={styles.input} 
                placeholder="example@email.com" 
                placeholderTextColor={colors.textLight} 
                value={email} 
                onChangeText={setEmail} 
                autoCapitalize="none" 
                keyboardType="email-address"
              />
            </View>
          </View>

          {/* Password Input */}
          <View style={styles.inputGroup}>
            <View style={styles.passwordHeader}>
              <Text style={styles.label}>Mật khẩu</Text>
              <TouchableOpacity>
                <Text style={styles.forgot}>Quên mật khẩu?</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color={colors.textLight} style={styles.inputIcon} />
              <TextInput 
                style={styles.input} 
                placeholder="••••••••" 
                placeholderTextColor={colors.textLight} 
                value={password} 
                onChangeText={setPassword} 
                secureTextEntry={!showPassword} 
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

          {/* Login Button */}
          <TouchableOpacity 
            style={styles.btnPrimary} 
            onPress={() => navigation.navigate('HomeTabs')}
          >
            <Text style={styles.btnPrimaryText}>Đăng nhập</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>HOẶC TIẾP TỤC VỚI</Text>
          <View style={styles.divider} />
        </View>

        {/* Social Login Grid */}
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

        {/* Footer Link */}
        <View style={styles.footerLinkContainer}>
          <Text style={styles.footerText}>Chưa có tài khoản? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.registerLink}>Đăng ký ngay</Text>
          </TouchableOpacity>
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
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  blurCircleTop: {
    position: 'absolute',
    top: -100,
    left: -50,
    width: 256,
    height: 256,
    borderRadius: 128,
    backgroundColor: colors.primaryLight,
    opacity: 0.1,
  },
  brandBadge: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    display: 'none', // Hidden to match figma screen layout explicitly
  },
  brandText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
  illustrationContainer: { 
    alignItems: 'center', 
    marginVertical: 24,
  },
  illustrationPlaceholder: { 
    width: 280, 
    height: 200, // Slightly shorter than Figma to afford keyboard space
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 2,
  },
  headerSection: {
    marginBottom: 32,
    gap: 8,
  },
  title: { 
    fontSize: 30, 
    fontWeight: '600', 
    color: '#191C1E', 
    lineHeight: 40,
  },
  subtitle: { 
    fontSize: 16, 
    fontWeight: '500',
    color: colors.textMuted, 
    lineHeight: 24,
  },
  formContainer: {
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
  passwordHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
  },
  forgot: { 
    fontSize: 13, 
    color: colors.primary, 
    fontWeight: '600', 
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
    fontSize: 16, 
    color: colors.text, 
    flex: 1,
  },
  btnPrimary: { 
    backgroundColor: colors.primary, 
    paddingVertical: 14, 
    borderRadius: 8, 
    alignItems: 'center', 
    justifyContent: 'center',
    marginTop: 8, 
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
  footerLinkContainer: { 
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40, 
  },
  footerText: { 
    color: colors.textMuted, 
    fontSize: 16,
    fontWeight: '500',
  },
  registerLink: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  }
});
