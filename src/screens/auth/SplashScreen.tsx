import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

export default function SplashScreen() {
  const navigation = useNavigation<any>();
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => {
        navigation.replace('Onboarding');
      }, 2000);
    });
  }, []);

  return (
    <View style={styles.container}>
      {/* Decorative Blur Overlays - simplified for performance */}
      <View style={[styles.blurCircle, { top: -100, left: -100, opacity: 0.1 }]} />
      <View style={[styles.blurCircle, { bottom: -150, right: -150, backgroundColor: '#4069F2', opacity: 0.1 }]} />

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <View style={styles.centerBrand}>
          <View style={styles.logoMarkWrapper}>
            {/* Outer Glow */}
            <View style={styles.outerGlow} />
            {/* Brand Icon Container */}
            <View style={styles.brandIcon}>
              <MaterialCommunityIcons name="shield-lock" size={48} color="#FFFFFF" />
            </View>
            {/* Small Floating Icon */}
            <View style={styles.floatingIcon}>
              <MaterialCommunityIcons name="account-group" size={20} color={colors.primaryDark} />
            </View>
          </View>

          <View style={styles.typographyCluster}>
            <Text style={styles.heading}>Roomie</Text>
            <Text style={styles.tagline}>
              An toàn cho từng chỗ ở,{"\n"}Hợp ý cho mọi người
            </Text>
          </View>
        </View>

        <View style={styles.footerSection}>
          <View style={styles.loadingIndicator}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={[styles.dot, styles.dotInactive]} />
            <View style={[styles.dot, styles.dotInactive]} />
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  blurCircle: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: colors.primary,
  },
  content: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: '35%',
    paddingBottom: 60,
  },
  centerBrand: {
    alignItems: 'center',
    width: 326,
  },
  logoMarkWrapper: {
    width: 128,
    height: 128,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  outerGlow: {
    position: 'absolute',
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: colors.primary,
    opacity: 0.15,
  },
  brandIcon: {
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 8,
  },
  floatingIcon: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  typographyCluster: {
    marginTop: 31,
    paddingHorizontal: 40,
    alignItems: 'center',
    gap: 12,
  },
  heading: {
    fontSize: 48,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 16,
    color: colors.textMuted,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 24,
  },
  footerSection: {
    height: 62,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingIndicator: {
    flexDirection: 'row',
    width: 34,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    backgroundColor: colors.primary,
  },
  dotInactive: {
    backgroundColor: colors.primary,
    opacity: 0.3,
  },
});
