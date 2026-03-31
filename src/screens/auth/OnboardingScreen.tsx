import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image, ScrollView, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textMuted} />
        </TouchableOpacity>
        
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, styles.progressActive]} />
          <View style={[styles.progressBar, styles.progressActive]} />
          <View style={[styles.progressBar, styles.progressInactive]} />
        </View>
        <TouchableOpacity style={styles.verifiedBadge}>
          <MaterialCommunityIcons name="shield-check" size={14} color={colors.text} />
          <Text style={styles.verifiedText}>eKYC Verified</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.contentArea} showsVerticalScrollIndicator={false}>
        {/* Verification App Hero Graphic (Placeholder layout) */}
        <View style={styles.heroSpacer}>
          <View style={styles.heroContainer}>
            <View style={styles.heroBackground} />
            <View style={styles.heroIconWrapper}>
              <MaterialCommunityIcons name="shield-check-outline" size={48} color="#FFFFFF" />
            </View>
            <View style={styles.heroLabel}>
              <MaterialCommunityIcons name="face-recognition" size={16} color={colors.primary} />
              <Text style={styles.heroLabelText}>AI Face ID</Text>
            </View>
          </View>
        </View>

        {/* Headlines */}
        <View style={styles.headlineContainer}>
          <Text style={styles.title}>Chống lừa đảo & Định danh an toàn</Text>
          <Text style={styles.description}>
            An tâm tuyệt đối với quy trình eKYC và xác thực khuôn mặt 24/7. Loại bỏ hoàn toàn rủi ro lừa đảo cọc phòng.
          </Text>
        </View>

        {/* Feature Highlights (Bento-lite) */}
        <View style={styles.bentoGrid}>
          <View style={styles.bentoBox}>
            <MaterialCommunityIcons name="shield-lock" size={20} color={colors.primary} style={styles.bentoIcon} />
            <Text style={styles.bentoTitle}>Xác thực eKYC</Text>
            <Text style={styles.bentoDesc}>Đối chiếu CCCD thật với dữ liệu dân cư.</Text>
          </View>
          <View style={styles.bentoBox}>
            <MaterialCommunityIcons name="face-recognition" size={20} color={colors.primary} style={styles.bentoIcon} />
            <Text style={styles.bentoTitle}>Live Face ID</Text>
            <Text style={styles.bentoDesc}>Công nghệ AI nhận diện người thật 24/7.</Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer Actions */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.btnPrimary} 
          onPress={() => navigation.navigate('RoleSelection')}
        >
          <Text style={styles.btnPrimaryText}>Tiếp theo</Text>
          <MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.btnOutline} 
          onPress={() => navigation.navigate('RoleSelection')}
        >
          <Text style={styles.btnOutlineText}>Bỏ qua bước này</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFFFFF', 
  },
  header: {
    paddingTop: 60, // Adjust for safe area
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginRight: 10,
  },
  progressContainer: {
    flexDirection: 'row',
    gap: 6,
    flex: 1,
    justifyContent: 'center',
  },
  progressBar: {
    height: 6,
    width: 48,
    borderRadius: 9999,
  },
  progressActive: {
    backgroundColor: colors.primaryDark,
  },
  progressInactive: {
    backgroundColor: colors.border,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    position: 'absolute',
    right: 24,
    top: 60,
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.text,
  },
  contentArea: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 24, // extra padding so it doesn't collide with absolute/fixed footer
  },
  heroSpacer: {
    alignItems: 'center',
    marginBottom: 48,
    marginTop: 20,
  },
  heroContainer: {
    width: 320,
    height: 320,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    borderRadius: 40,
    position: 'relative',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 30,
    elevation: 10,
  },
  heroBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 40,
    backgroundColor: 'rgba(37,99,235,0.4)',
  },
  heroIconWrapper: {
    padding: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 40,
  },
  heroLabel: {
    position: 'absolute',
    bottom: -15,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  heroLabelText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
  },
  headlineContainer: {
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 15,
    marginBottom: 40,
  },
  title: { 
    fontSize: 28, 
    fontWeight: '800', 
    color: colors.text, 
    textAlign: 'center',
    lineHeight: 36,
  },
  description: { 
    fontSize: 15, 
    color: colors.textMuted, 
    lineHeight: 24, 
    textAlign: 'center',
  },
  bentoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 12,
  },
  bentoBox: { 
    flex: 1,
    backgroundColor: colors.surfaceVariant, 
    padding: 16, 
    borderRadius: 12,
  },
  bentoIcon: {
    marginBottom: 12,
  },
  bentoTitle: { 
    fontSize: 14, 
    fontWeight: '700', 
    color: colors.text, 
    marginBottom: 4 
  },
  bentoDesc: { 
    fontSize: 12, 
    color: colors.textLight,
    lineHeight: 18,
  },
  footer: { 
    paddingTop: 32,
    paddingBottom: 64,
    paddingHorizontal: 32,
    gap: 16,
  },
  btnPrimary: { 
    backgroundColor: colors.primary, 
    paddingVertical: 14, 
    borderRadius: 8, 
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center', 
    gap: 8,
    shadowColor: '#2563EB', 
    shadowOffset: { width: 0, height: 8 }, 
    shadowOpacity: 0.25, 
    shadowRadius: 16, 
    elevation: 8,
  },
  btnPrimaryText: { 
    color: colors.surface, 
    fontSize: 16, 
    fontWeight: '600' 
  },
  btnOutline: { 
    paddingVertical: 12, 
    alignItems: 'center' 
  },
  btnOutlineText: { 
    color: colors.textMuted, 
    fontSize: 15, 
    fontWeight: '500' 
  }
});
