import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { getUserProfile, calculateBMI, getBMICategory, calculateDailyCalories, resetOnboarding } from '@/services/onboarding';
import type { UserProfile } from '@/services/onboarding';

export default function ProfileScreen() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [bmi, setBmi] = useState(0);
  const [bmiCategory, setBmiCategory] = useState('');
  const [dailyCalories, setDailyCalories] = useState(0);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const userProfile = await getUserProfile();
      if (userProfile) {
        setProfile(userProfile);

        const calculatedBMI = calculateBMI(userProfile.height, userProfile.weight);
        setBmi(calculatedBMI);

        const category = getBMICategory(calculatedBMI);
        setBmiCategory(category);

        const calories = calculateDailyCalories(userProfile);
        setDailyCalories(calories);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const getHealthGoalText = (goal: string) => {
    switch (goal) {
      case 'lose':
        return 'Giảm cân';
      case 'maintain':
        return 'Giữ cân';
      case 'gain':
        return 'Tăng cân';
      default:
        return goal;
    }
  };

  const getGenderText = (gender: string) => {
    return gender === 'male' ? 'Nam' : 'Nữ';
  };

  const handleSignOut = () => {
    Alert.alert(
      'Đăng xuất',
      'Bạn có chắc chắn muốn đăng xuất? Tất cả dữ liệu sẽ bị xóa.',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Đăng xuất',
          style: 'destructive',
          onPress: async () => {
            try {
              await resetOnboarding();
              router.replace('/onboarding/welcome1' as any);
            } catch (error) {
              console.error('Error signing out:', error);
              alert('Có lỗi xảy ra khi đăng xuất');
            }
          },
        },
      ]
    );
  };

  if (!profile) {
    return (
      <LinearGradient colors={['#E8F4F8', '#F5F5F5']} style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Đang tải thông tin...</Text>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#E8F4F8', '#F5F5F5']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Hồ sơ của bạn</Text>
          <TouchableOpacity style={styles.settingsButton}>
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarEmoji}>{profile.gender === 'male' ? '👨' : '👩'}</Text>
          </View>
          <Text style={styles.userName}>Người dùng VNFoodScan</Text>
        </View>

        {/* Basic Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Thông tin cơ bản</Text>

          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Giới tính</Text>
              <View style={styles.infoValueContainer}>
                <Text style={styles.infoValue}>{getGenderText(profile.gender)}</Text>
              </View>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Mục tiêu</Text>
              <View style={styles.infoValueContainer}>
                <Text style={styles.infoValue}>{getHealthGoalText(profile.healthGoal)}</Text>
              </View>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Chiều cao</Text>
              <View style={styles.infoValueContainer}>
                <Text style={styles.infoValue}>{profile.height} cm</Text>
              </View>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Cân nặng</Text>
              <View style={styles.infoValueContainer}>
                <Text style={styles.infoValue}>{profile.weight} kg</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Health Metrics Card */}
        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Chỉ số sức khỏe</Text>

          <View style={styles.metricRow}>
            <Text style={styles.metricLabel}>BMI</Text>
            <View style={styles.metricValueContainer}>
              <Text style={styles.metricValue}>{bmi.toFixed(1)}</Text>
              <Text style={styles.metricCategory}>({bmiCategory})</Text>
            </View>
          </View>

          <View style={styles.metricRow}>
            <Text style={styles.metricLabel}>Calo khuyến nghị/ngày</Text>
            <View style={styles.metricValueContainer}>
              <Text style={styles.metricValue}>{dailyCalories} cal</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={['#7DCEA0' as const, '#85C1E9' as const]}
              style={styles.actionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.actionText}>Chỉnh sửa hồ sơ</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Cài đặt ứng dụng</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
            <Text style={styles.signOutButtonText}>Đăng xuất</Text>
          </TouchableOpacity>
        </View>

        {/* Additional Info */}
        <View style={styles.footerInfo}>
          <Text style={styles.footerText}>
            Tham gia từ {new Date(profile.completedAt).toLocaleDateString('vi-VN')}
          </Text>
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
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#7F8C8D',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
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
  avatarSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  avatarEmoji: {
    fontSize: 48,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2C3E50',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  infoItem: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 8,
  },
  infoValueContainer: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  metricLabel: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  metricValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C3E50',
  },
  metricCategory: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  actionsContainer: {
    marginTop: 8,
    gap: 12,
  },
  actionButton: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  actionGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#85C1E9',
    backgroundColor: '#FFFFFF',
  },
  secondaryButtonText: {
    color: '#85C1E9',
    fontSize: 16,
    fontWeight: '600',
  },
  footerInfo: {
    marginTop: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  signOutButton: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E74C3C',
    backgroundColor: '#FFFFFF',
  },
  signOutButtonText: {
    color: '#E74C3C',
    fontSize: 16,
    fontWeight: '600',
  },
});
