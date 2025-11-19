import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Gender } from '@/services/onboarding';

export default function Welcome1Screen() {
  const router = useRouter();
  const [selectedGender, setSelectedGender] = useState<Gender | null>(null);

  const handleGenderSelect = (gender: Gender) => {
    setSelectedGender(gender);
    // Navigate to next screen with gender data
    setTimeout(() => {
      router.push({
        pathname: '/onboarding/welcome2',
        params: { gender },
      });
    }, 300);
  };

  return (
    <LinearGradient
      colors={['#E8F4F8', '#F5F5F5']}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>
            Chào bạn, chúng ta cùng{'\n'}bắt đầu nhé! 👋
          </Text>
          <Text style={styles.subtitle}>
            Để cá nhân hóa trải nghiệm, chúng mình{'\n'}cần biết một chút về bạn.
          </Text>
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[
              styles.genderButton,
              styles.maleButton,
              selectedGender === 'male' && styles.selectedButton,
            ]}
            onPress={() => handleGenderSelect('male')}
            activeOpacity={0.8}
          >
            <Text style={styles.genderIcon}>🚶</Text>
            <Text style={[styles.genderText, styles.maleText]}>
              Mình là nam 🚶
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.genderButton,
              styles.femaleButton,
              selectedGender === 'female' && styles.selectedButton,
            ]}
            onPress={() => handleGenderSelect('female')}
            activeOpacity={0.8}
          >
            <Text style={styles.genderIcon}>💃</Text>
            <Text style={[styles.genderText, styles.femaleText]}>
              Mình là nữ 💃
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.paginationContainer}>
          <View style={[styles.paginationDot, styles.activeDot]} />
          <View style={styles.paginationDot} />
          <View style={styles.paginationDot} />
        </View>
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
    paddingTop: 80,
    paddingBottom: 40,
  },
  headerSection: {
    marginBottom: 60,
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
  buttonsContainer: {
    gap: 16,
  },
  genderButton: {
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  maleButton: {
    backgroundColor: '#A8D8EA',
  },
  femaleButton: {
    backgroundColor: '#FFB6C1',
  },
  selectedButton: {
    transform: [{ scale: 0.98 }],
    shadowOpacity: 0.15,
  },
  genderIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  genderText: {
    fontSize: 18,
    fontWeight: '600',
  },
  maleText: {
    color: '#2C3E50',
  },
  femaleText: {
    color: '#2C3E50',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 'auto',
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D0D0D0',
  },
  activeDot: {
    backgroundColor: '#5DADE2',
    width: 24,
  },
});
