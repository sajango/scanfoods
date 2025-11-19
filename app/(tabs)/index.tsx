import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import Svg, { Circle } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { getUserProfile, calculateDailyCalories } from '@/services/onboarding';
import { getTodayCalories } from '@/services/food-tracker';

export default function HomeScreen() {
  const router = useRouter();
  const [currentCalories, setCurrentCalories] = useState(0);
  const [targetCalories, setTargetCalories] = useState(2000);
  const [greeting, setGreeting] = useState('Chào buổi sáng');

  useEffect(() => {
    loadData();
    updateGreeting();
  }, []);

  const loadData = async () => {
    try {
      const profile = await getUserProfile();
      if (profile) {
        const target = calculateDailyCalories(profile);
        setTargetCalories(target);
      }

      const today = await getTodayCalories();
      setCurrentCalories(today);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const updateGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Chào buổi sáng');
    } else if (hour < 18) {
      setGreeting('Chào buổi chiều');
    } else {
      setGreeting('Chào buổi tối');
    }
  };

  const handleTakePhoto = async () => {
    try {
      // Request camera permissions
      const { status } = await ImagePicker.requestCameraPermissionsAsync();

      if (status !== 'granted') {
        alert('Cần cấp quyền truy cập camera để chụp ảnh món ăn');
        return;
      }

      // Launch camera
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled) {
        // Navigate to food confirmation screen with image
        router.push({
          pathname: '/food-result',
          params: {
            imageUri: result.assets[0].uri,
          },
        });
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      alert('Có lỗi xảy ra khi chụp ảnh');
    }
  };

  // Calculate progress (0-100)
  const progress = Math.min((currentCalories / targetCalories) * 100, 100);
  const progressAngle = (progress / 100) * 360;

  // SVG circle parameters
  const size = 240;
  const strokeWidth = 16;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <LinearGradient colors={['#E8F4F8', '#F5F5F5']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>{greeting}, bạn! 👋</Text>
          <TouchableOpacity style={styles.settingsButton}>
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Calorie Tracker Circle */}
        <View style={styles.trackerContainer}>
          <View style={styles.circleContainer}>
            <Svg width={size} height={size}>
              {/* Background circle */}
              <Circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke="#E0E0E0"
                strokeWidth={strokeWidth}
                fill="none"
              />
              {/* Progress circle */}
              <Circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke="#85C1E9"
                strokeWidth={strokeWidth}
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                rotation="-90"
                origin={`${size / 2}, ${size / 2}`}
              />
            </Svg>

            {/* Center content */}
            <View style={styles.centerContent}>
              <Text style={styles.caloriesCurrent}>{currentCalories}</Text>
              <Text style={styles.caloriesSeparator}>/</Text>
              <Text style={styles.caloriesTarget}>{targetCalories} cal</Text>
              <Text style={styles.caloriesLabel}>Đã nạp hôm nay</Text>
            </View>
          </View>
        </View>

        {/* Suggestions */}
        <View style={styles.suggestionsContainer}>
          <TouchableOpacity style={[styles.suggestionCard, styles.waterCard]}>
            <Text style={styles.suggestionText}>Nên uống thêm nước đó! 💧</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.suggestionCard, styles.tryCard]}>
            <Text style={styles.suggestionText}>Thử món này xem! 🍜</Text>
          </TouchableOpacity>
        </View>

        {/* Camera Button */}
        <View style={styles.cameraSection}>
          <TouchableOpacity style={styles.cameraButton} onPress={handleTakePhoto} activeOpacity={0.8}>
            <LinearGradient
              colors={['#7DCEA0', '#85C1E9']}
              style={styles.cameraGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.cameraIcon}>📷</Text>
            </LinearGradient>
          </TouchableOpacity>
          <Text style={styles.cameraLabel}>Chụp món ăn 📸</Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2C3E50',
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  settingsIcon: {
    fontSize: 20,
  },
  trackerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  circleContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerContent: {
    position: 'absolute',
    alignItems: 'center',
  },
  caloriesCurrent: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2C3E50',
    lineHeight: 54,
  },
  caloriesSeparator: {
    fontSize: 32,
    color: '#7F8C8D',
    marginVertical: -8,
  },
  caloriesTarget: {
    fontSize: 32,
    fontWeight: '600',
    color: '#7F8C8D',
    lineHeight: 38,
  },
  caloriesLabel: {
    fontSize: 14,
    color: '#95A5A6',
    marginTop: 8,
  },
  suggestionsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 50,
  },
  suggestionCard: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  waterCard: {
    backgroundColor: '#FFF9C4',
  },
  tryCard: {
    backgroundColor: '#C8E6C9',
  },
  suggestionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
  },
  cameraSection: {
    alignItems: 'center',
  },
  cameraButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
    marginBottom: 12,
  },
  cameraGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraIcon: {
    fontSize: 32,
  },
  cameraLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
});
