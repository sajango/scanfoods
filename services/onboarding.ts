/**
 * Onboarding Service
 * Manages user onboarding data and first-time app experience
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = '@onboarding_completed';
const USER_PROFILE_KEY = '@user_profile';

export type Gender = 'male' | 'female';
export type HealthGoal = 'lose' | 'maintain' | 'gain';

export interface UserProfile {
  gender: Gender;
  height: number; // in cm
  weight: number; // in kg
  healthGoal: HealthGoal;
  completedAt: string; // ISO date string
}

/**
 * Check if user has completed onboarding
 */
export async function hasCompletedOnboarding(): Promise<boolean> {
  try {
    const value = await AsyncStorage.getItem(ONBOARDING_KEY);
    return value === 'true';
  } catch (error) {
    console.error('Error checking onboarding status:', error);
    return false;
  }
}

/**
 * Mark onboarding as completed
 */
export async function setOnboardingCompleted(): Promise<void> {
  try {
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
  } catch (error) {
    console.error('Error setting onboarding completed:', error);
    throw error;
  }
}

/**
 * Save user profile data
 */
export async function saveUserProfile(profile: UserProfile): Promise<void> {
  try {
    const jsonValue = JSON.stringify(profile);
    await AsyncStorage.setItem(USER_PROFILE_KEY, jsonValue);
  } catch (error) {
    console.error('Error saving user profile:', error);
    throw error;
  }
}

/**
 * Get user profile data
 */
export async function getUserProfile(): Promise<UserProfile | null> {
  try {
    const jsonValue = await AsyncStorage.getItem(USER_PROFILE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
}

/**
 * Calculate BMI from height and weight
 */
export function calculateBMI(height: number, weight: number): number {
  const heightInMeters = height / 100;
  return weight / (heightInMeters * heightInMeters);
}

/**
 * Get BMI category
 */
export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return 'Thiếu cân';
  if (bmi < 25) return 'Bình thường';
  if (bmi < 30) return 'Thừa cân';
  return 'Béo phì';
}

/**
 * Calculate daily calorie goal based on profile
 * Using Mifflin-St Jeor Equation with moderate activity level
 */
export function calculateDailyCalories(profile: UserProfile): number {
  const { gender, height, weight } = profile;

  // BMR calculation
  let bmr: number;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * 30 + 5; // Assuming age 30
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * 30 - 161;
  }

  // Activity factor (moderate activity)
  const tdee = bmr * 1.55;

  // Adjust based on health goal
  switch (profile.healthGoal) {
    case 'lose':
      return Math.round(tdee - 500); // 500 calorie deficit
    case 'gain':
      return Math.round(tdee + 500); // 500 calorie surplus
    case 'maintain':
    default:
      return Math.round(tdee);
  }
}

/**
 * Reset onboarding (for testing or re-onboarding)
 */
export async function resetOnboarding(): Promise<void> {
  try {
    await AsyncStorage.multiRemove([ONBOARDING_KEY, USER_PROFILE_KEY]);
  } catch (error) {
    console.error('Error resetting onboarding:', error);
    throw error;
  }
}
