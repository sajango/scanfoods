import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef } from 'react';
import { Gender, HealthGoal, saveUserProfile } from '@/services/onboarding';

export default function Welcome4Screen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    gender: Gender;
    height: string;
    weight: string;
    healthGoal: HealthGoal;
  }>();

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate checkmark
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleStart = async () => {
    try {
      // Save user profile
      const profile = {
        gender: params.gender,
        height: parseInt(params.height),
        weight: parseInt(params.weight),
        healthGoal: params.healthGoal,
        completedAt: new Date().toISOString(),
      };

      await saveUserProfile(profile);
      // Note: Not setting onboarding as completed - welcome screens will always show on app start

      // Navigate to main app
      router.replace('/(tabs)');
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Có lỗi xảy ra. Vui lòng thử lại.');
    }
  };

  return (
    <LinearGradient
      colors={['#E8F4F8', '#F5F5F5']}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>
            Tuyệt vời, bạn đã sẵn{'\n'}sàng! 🎉
          </Text>
          <Text style={styles.subtitle}>
            Khám phá hành trình Calo cùng chúng mình{'\n'}nhé!
          </Text>
        </View>

        <View style={styles.checkmarkContainer}>
          <Animated.View
            style={[
              styles.checkmarkCircle,
              {
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <LinearGradient
              colors={['#F9E79F', '#85C1E9']}
              style={styles.checkmarkGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.checkmarkIcon}>✓</Text>
            </LinearGradient>
          </Animated.View>
        </View>

        <Animated.View
          style={[
            styles.buttonContainer,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <TouchableOpacity
            style={styles.startButton}
            onPress={handleStart}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#7DCEA0', '#5DADE2']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradientButton}
            >
              <Text style={styles.startButtonText}>Vào ứng dụng! ✨</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 100,
    paddingBottom: 60,
  },
  headerSection: {
    marginBottom: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 15,
    color: '#7F8C8D',
    textAlign: 'center',
    lineHeight: 22,
  },
  checkmarkContainer: {
    alignItems: 'center',
    marginBottom: 80,
  },
  checkmarkCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
  },
  checkmarkGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkIcon: {
    fontSize: 72,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  buttonContainer: {
    marginTop: 'auto',
  },
  startButton: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  gradientButton: {
    paddingVertical: 18,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
