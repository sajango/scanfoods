/**
 * Food Tracker Service
 * Manages food entries, calorie tracking, and daily intake data
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { getUserProfile } from './onboarding';

const FOOD_ENTRIES_KEY = '@food_entries';
const DAILY_INTAKE_KEY = '@daily_intake';

export interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  portion: number; // Number of servings/bowls
  portionUnit: string; // 'bát', 'phần', etc.
  ingredients: string;
  imageUri?: string;
  timestamp: string; // ISO date string
}

export interface DailyIntake {
  date: string; // YYYY-MM-DD format
  totalCalories: number;
  entries: FoodEntry[];
}

/**
 * Generate unique ID for food entry
 */
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Get today's date in YYYY-MM-DD format
 */
function getTodayDate(): string {
  const now = new Date();
  return now.toISOString().split('T')[0];
}

/**
 * Add new food entry
 */
export async function addFoodEntry(
  name: string,
  calories: number,
  portion: number,
  ingredients: string,
  imageUri?: string
): Promise<FoodEntry> {
  try {
    const entry: FoodEntry = {
      id: generateId(),
      name,
      calories,
      portion,
      portionUnit: 'bát',
      ingredients,
      imageUri,
      timestamp: new Date().toISOString(),
    };

    // Get existing entries
    const entries = await getAllFoodEntries();
    entries.unshift(entry); // Add to beginning

    // Save updated entries
    await AsyncStorage.setItem(FOOD_ENTRIES_KEY, JSON.stringify(entries));

    // Update today's intake
    await updateDailyIntake(entry);

    return entry;
  } catch (error) {
    console.error('Error adding food entry:', error);
    throw error;
  }
}

/**
 * Get all food entries
 */
export async function getAllFoodEntries(): Promise<FoodEntry[]> {
  try {
    const jsonValue = await AsyncStorage.getItem(FOOD_ENTRIES_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error getting food entries:', error);
    return [];
  }
}

/**
 * Update food entry
 */
export async function updateFoodEntry(
  id: string,
  updates: Partial<FoodEntry>
): Promise<void> {
  try {
    const entries = await getAllFoodEntries();
    const index = entries.findIndex((e) => e.id === id);

    if (index === -1) {
      throw new Error('Food entry not found');
    }

    const oldEntry = entries[index];
    const updatedEntry = { ...oldEntry, ...updates };
    entries[index] = updatedEntry;

    await AsyncStorage.setItem(FOOD_ENTRIES_KEY, JSON.stringify(entries));

    // Recalculate daily intake for the affected date
    const entryDate = new Date(updatedEntry.timestamp).toISOString().split('T')[0];
    await recalculateDailyIntake(entryDate);
  } catch (error) {
    console.error('Error updating food entry:', error);
    throw error;
  }
}

/**
 * Delete food entry
 */
export async function deleteFoodEntry(id: string): Promise<void> {
  try {
    const entries = await getAllFoodEntries();
    const entryToDelete = entries.find((e) => e.id === id);

    if (!entryToDelete) {
      throw new Error('Food entry not found');
    }

    const entryDate = new Date(entryToDelete.timestamp).toISOString().split('T')[0];
    const filteredEntries = entries.filter((e) => e.id !== id);

    await AsyncStorage.setItem(FOOD_ENTRIES_KEY, JSON.stringify(filteredEntries));

    // Recalculate daily intake for the affected date
    await recalculateDailyIntake(entryDate);
  } catch (error) {
    console.error('Error deleting food entry:', error);
    throw error;
  }
}

/**
 * Get today's total calories
 */
export async function getTodayCalories(): Promise<number> {
  try {
    const today = getTodayDate();
    const intake = await getDailyIntake(today);
    return intake?.totalCalories || 0;
  } catch (error) {
    console.error('Error getting today calories:', error);
    return 0;
  }
}

/**
 * Get daily intake for a specific date
 */
export async function getDailyIntake(date: string): Promise<DailyIntake | null> {
  try {
    const key = `${DAILY_INTAKE_KEY}_${date}`;
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Error getting daily intake:', error);
    return null;
  }
}

/**
 * Get weekly calorie data (last 7 days)
 */
export async function getWeeklyCalories(): Promise<{ date: string; calories: number }[]> {
  try {
    const result = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];

      const intake = await getDailyIntake(dateStr);
      result.push({
        date: dateStr,
        calories: intake?.totalCalories || 0,
      });
    }

    return result;
  } catch (error) {
    console.error('Error getting weekly calories:', error);
    return [];
  }
}

/**
 * Get average daily calories
 */
export async function getAverageDailyCalories(): Promise<number> {
  try {
    const weeklyData = await getWeeklyCalories();
    const total = weeklyData.reduce((sum, day) => sum + day.calories, 0);
    return Math.round(total / weeklyData.length);
  } catch (error) {
    console.error('Error getting average calories:', error);
    return 0;
  }
}

/**
 * Get most frequent foods (top 3)
 */
export async function getTopFoods(): Promise<{ name: string; count: number }[]> {
  try {
    const entries = await getAllFoodEntries();
    const foodCounts: { [key: string]: number } = {};

    entries.forEach((entry) => {
      foodCounts[entry.name] = (foodCounts[entry.name] || 0) + 1;
    });

    const sorted = Object.entries(foodCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    return sorted.slice(0, 3);
  } catch (error) {
    console.error('Error getting top foods:', error);
    return [];
  }
}

/**
 * Get days with calorie overconsumption
 */
export async function getOverconsumptionDays(): Promise<string[]> {
  try {
    const profile = await getUserProfile();
    if (!profile) return [];

    const weeklyData = await getWeeklyCalories();
    const targetCalories = await import('./onboarding').then((m) =>
      m.calculateDailyCalories(profile)
    );

    return weeklyData
      .filter((day) => day.calories > targetCalories)
      .map((day) => {
        const date = new Date(day.date);
        return date.toLocaleDateString('vi-VN', { weekday: 'short' });
      });
  } catch (error) {
    console.error('Error getting overconsumption days:', error);
    return [];
  }
}

/**
 * Update daily intake when new entry added
 */
async function updateDailyIntake(entry: FoodEntry): Promise<void> {
  try {
    const date = new Date(entry.timestamp).toISOString().split('T')[0];
    await recalculateDailyIntake(date);
  } catch (error) {
    console.error('Error updating daily intake:', error);
    throw error;
  }
}

/**
 * Recalculate daily intake for a specific date
 */
async function recalculateDailyIntake(date: string): Promise<void> {
  try {
    const allEntries = await getAllFoodEntries();

    // Filter entries for this date
    const dateEntries = allEntries.filter((entry) => {
      const entryDate = new Date(entry.timestamp).toISOString().split('T')[0];
      return entryDate === date;
    });

    const totalCalories = dateEntries.reduce((sum, entry) => sum + entry.calories, 0);

    const intake: DailyIntake = {
      date,
      totalCalories,
      entries: dateEntries,
    };

    const key = `${DAILY_INTAKE_KEY}_${date}`;
    await AsyncStorage.setItem(key, JSON.stringify(intake));
  } catch (error) {
    console.error('Error recalculating daily intake:', error);
    throw error;
  }
}

/**
 * Get BMI trend status
 */
export async function getBMITrend(): Promise<string> {
  try {
    const profile = await getUserProfile();
    if (!profile) return 'Không có dữ liệu';

    const { calculateBMI, getBMICategory } = await import('./onboarding');
    const bmi = calculateBMI(profile.height, profile.weight);
    const category = getBMICategory(bmi);

    // Simple trend based on goal and current BMI
    if (profile.healthGoal === 'lose' && bmi > 25) {
      return 'Đang giảm nhẹ ✨';
    } else if (profile.healthGoal === 'gain' && bmi < 18.5) {
      return 'Đang tăng dần ✨';
    } else if (category === 'Bình thường') {
      return 'Ổn định ✨';
    }

    return category;
  } catch (error) {
    console.error('Error getting BMI trend:', error);
    return 'Không có dữ liệu';
  }
}
