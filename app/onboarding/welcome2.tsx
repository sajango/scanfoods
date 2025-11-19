import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Gender } from '@/services/onboarding';

export default function Welcome2Screen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ gender: Gender }>();
  const [height, setHeight] = useState('170');
  const [weight, setWeight] = useState('60');

  const handleContinue = () => {
    const heightNum = parseInt(height);
    const weightNum = parseInt(weight);

    if (heightNum < 100 || heightNum > 250) {
      alert('Vui lòng nhập chiều cao hợp lệ (100-250 cm)');
      return;
    }

    if (weightNum < 30 || weightNum > 200) {
      alert('Vui lòng nhập cân nặng hợp lệ (30-200 kg)');
      return;
    }

    router.push({
      pathname: '/onboarding/welcome3',
      params: {
        gender: params.gender,
        height: height,
        weight: weight,
      },
    });
  };

  return (
    <LinearGradient
      colors={['#E8F4F8', '#F5F5F5']}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          <View style={styles.headerSection}>
            <Text style={styles.title}>
              Vài con số về bạn, để{'\n'}ứng dụng hiểu bạn hơn!{'\n'}✨
            </Text>
          </View>

          <View style={styles.inputsContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Chiều cao của bạn (cm)</Text>
              <TextInput
                style={styles.input}
                value={height}
                onChangeText={setHeight}
                keyboardType="numeric"
                maxLength={3}
                placeholder="170"
                placeholderTextColor="#B0B0B0"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Cân nặng hiện tại (kg)</Text>
              <TextInput
                style={styles.input}
                value={weight}
                onChangeText={setWeight}
                keyboardType="numeric"
                maxLength={3}
                placeholder="60"
                placeholderTextColor="#B0B0B0"
              />
            </View>
          </View>

          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleContinue}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#7DCEA0', '#5DADE2']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradientButton}
            >
              <Text style={styles.continueButtonText}>Tiếp tục</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.paginationContainer}>
            <View style={styles.paginationDot} />
            <View style={[styles.paginationDot, styles.activeDot]} />
            <View style={styles.paginationDot} />
          </View>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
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
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2C3E50',
    textAlign: 'center',
    lineHeight: 34,
  },
  inputsContainer: {
    gap: 24,
    marginBottom: 32,
  },
  inputGroup: {
    gap: 12,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#34495E',
  },
  input: {
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    fontSize: 20,
    fontWeight: '500',
    color: '#2C3E50',
    textAlign: 'center',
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
