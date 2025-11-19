import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { addFoodEntry } from '@/services/food-tracker';

export default function FoodResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ imageUri?: string; name?: string; calories?: string; ingredients?: string }>();

  // Simulated AI recognition (in real app, this would come from AI service)
  const [foodData] = useState({
    name: params.name || 'Bún Chả Hà Nội',
    calories: parseInt(params.calories || '550'),
    portion: 1,
    ingredients: params.ingredients || 'Bún, thịt nướng, rau sống, nước chấm',
    imageUri: params.imageUri || '',
  });

  const handleConfirm = async () => {
    try {
      await addFoodEntry(
        foodData.name,
        foodData.calories,
        foodData.portion,
        foodData.ingredients,
        foodData.imageUri
      );

      // Navigate back to home
      router.replace('/(tabs)');
    } catch (error) {
      console.error('Error saving food entry:', error);
      alert('Có lỗi xảy ra khi lưu món ăn');
    }
  };

  const handleEdit = () => {
    router.push({
      pathname: '/edit-food' as any,
      params: {
        imageUri: foodData.imageUri,
        name: foodData.name,
        calories: foodData.calories.toString(),
        portion: foodData.portion.toString(),
        ingredients: foodData.ingredients,
      },
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Xác nhận món ăn</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Food Image */}
        <View style={styles.imageContainer}>
          {foodData.imageUri ? (
            <Image source={{ uri: foodData.imageUri }} style={styles.foodImage} />
          ) : (
            <View style={styles.placeholderImage}>
              <Text style={styles.placeholderText}>📸</Text>
            </View>
          )}
        </View>

        {/* Food Information */}
        <View style={styles.infoContainer}>
          <Text style={styles.aiLabel}>AI nhận diện: {foodData.name} 🍜</Text>

          <View style={styles.calorieInfo}>
            <Text style={styles.calorieLabel}>Ước tính:</Text>
            <Text style={styles.calorieValue}>
              {foodData.portion} bát ~ {foodData.calories} calo
            </Text>
          </View>

          <View style={styles.ingredientsContainer}>
            <Text style={styles.ingredientsLabel}>Thành phần chính:</Text>
            <Text style={styles.ingredientsText}>{foodData.ingredients}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm} activeOpacity={0.8}>
          <LinearGradient
            colors={['#7DCEA0' as const, '#85C1E9' as const]}
            style={styles.confirmGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.confirmText}>Chính xác! ✨</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.editButton} onPress={handleEdit} activeOpacity={0.8}>
          <Text style={styles.editText}>Chỉnh sửa ✏️</Text>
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
  scrollContent: {
    paddingBottom: 160,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#2C3E50',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2C3E50',
  },
  placeholder: {
    width: 40,
  },
  imageContainer: {
    width: '100%',
    height: 300,
    backgroundColor: '#F5F5F5',
  },
  foodImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8F4F8',
  },
  placeholderText: {
    fontSize: 64,
  },
  infoContainer: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  aiLabel: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 16,
  },
  calorieInfo: {
    marginBottom: 20,
  },
  calorieLabel: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 4,
  },
  calorieValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C3E50',
  },
  ingredientsContainer: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
  },
  ingredientsLabel: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 8,
  },
  ingredientsText: {
    fontSize: 16,
    color: '#2C3E50',
    lineHeight: 24,
  },
  actionContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
    gap: 12,
  },
  confirmButton: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  confirmGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  confirmText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  editButton: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#85C1E9',
    backgroundColor: '#FFFFFF',
  },
  editText: {
    color: '#85C1E9',
    fontSize: 18,
    fontWeight: '600',
  },
});
