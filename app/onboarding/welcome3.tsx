import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Gender, HealthGoal } from '@/services/onboarding';

type GoalOption = {
  id: HealthGoal;
  title: string;
  subtitle: string;
  icon: string;
  color: readonly [string, string];
};

const goals: GoalOption[] = [
  {
    id: 'lose',
    title: 'Giảm cân 📉',
    subtitle: 'Đốt mỡ, xây cơ, dáng xinh',
    icon: '⬇️',
    color: ['#7DCEA0', '#85C1E9'] as const,
  },
  {
    id: 'maintain',
    title: 'Giữ cân ✨',
    subtitle: 'Duy trì vóc dáng, sống healthy',
    icon: '⭐',
    color: ['#F9E79F', '#F8C471'] as const,
  },
  {
    id: 'gain',
    title: 'Tăng cân 📈',
    subtitle: 'Phát triển cơ bắp, tăng cường sức khỏe',
    icon: '⬆️',
    color: ['#85C1E9', '#A8D8EA'] as const,
  },
];

export default function Welcome3Screen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ gender: Gender; height: string; weight: string }>();
  const [selectedGoal, setSelectedGoal] = useState<HealthGoal | null>(null);

  const handleGoalSelect = (goalId: HealthGoal) => {
    setSelectedGoal(goalId);
  };

  const handleContinue = () => {
    if (!selectedGoal) {
      alert('Vui lòng chọn mục tiêu sức khỏe của bạn');
      return;
    }

    router.push({
      pathname: '/onboarding/welcome4',
      params: {
        gender: params.gender,
        height: params.height,
        weight: params.weight,
        healthGoal: selectedGoal,
      },
    });
  };

  return (
    <LinearGradient
      colors={['#E8F4F8', '#F5F5F5']}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>
            Mục tiêu sức khỏe của{'\n'}bạn là gì? 💪
          </Text>
          <Text style={styles.subtitle}>
            Chúng mình sẽ giúp bạn đạt được nó!
          </Text>
        </View>

        <View style={styles.goalsContainer}>
          {goals.map((goal) => (
            <TouchableOpacity
              key={goal.id}
              style={[
                styles.goalCard,
                selectedGoal === goal.id && styles.selectedGoal,
              ]}
              onPress={() => handleGoalSelect(goal.id)}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={goal.color}
                style={styles.goalGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.goalContent}>
                  <Text style={styles.goalIcon}>{goal.icon}</Text>
                  <View style={styles.goalText}>
                    <Text style={styles.goalTitle}>{goal.title}</Text>
                    <Text style={styles.goalSubtitle}>{goal.subtitle}</Text>
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedGoal && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          activeOpacity={0.8}
          disabled={!selectedGoal}
        >
          <LinearGradient
            colors={selectedGoal ? ['#7DCEA0' as const, '#5DADE2' as const] : ['#D0D0D0' as const, '#B0B0B0' as const]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientButton}
          >
            <Text style={styles.continueButtonText}>Hoàn tất</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.paginationContainer}>
          <View style={styles.paginationDot} />
          <View style={styles.paginationDot} />
          <View style={[styles.paginationDot, styles.activeDot]} />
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
    marginBottom: 48,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 15,
    color: '#7F8C8D',
    textAlign: 'center',
  },
  goalsContainer: {
    gap: 16,
    marginBottom: 32,
  },
  goalCard: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  selectedGoal: {
    shadowOpacity: 0.2,
    transform: [{ scale: 0.98 }],
  },
  goalGradient: {
    padding: 20,
  },
  goalContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  goalIcon: {
    fontSize: 32,
  },
  goalText: {
    flex: 1,
    gap: 4,
  },
  goalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2C3E50',
  },
  goalSubtitle: {
    fontSize: 14,
    color: '#34495E',
  },
  continueButton: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  continueButtonDisabled: {
    shadowOpacity: 0.05,
  },
  gradientButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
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
