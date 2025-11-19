import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { addFoodEntry } from '@/services/food-tracker';

export default function EditFoodScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    imageUri?: string;
    name?: string;
    calories?: string;
    portion?: string;
    ingredients?: string;
  }>();

  const [foodName, setFoodName] = useState(params.name || 'Bún Chả Hà Nội');
  const [portion, setPortion] = useState(params.portion || '1');
  const [calories, setCalories] = useState(params.calories || '550');
  const [ingredients, setIngredients] = useState(
    params.ingredients || 'Thịt nướng, bún, rau sống, nước chấm'
  );

  const handleSave = async () => {
    // Validation
    const portionNum = parseInt(portion);
    const caloriesNum = parseInt(calories);

    if (!foodName.trim()) {
      alert('Vui lòng nhập tên món ăn');
      return;
    }

    if (isNaN(portionNum) || portionNum < 1) {
      alert('Vui lòng nhập khối lượng hợp lệ (tối thiểu 1)');
      return;
    }

    if (isNaN(caloriesNum) || caloriesNum < 1) {
      alert('Vui lòng nhập số calo hợp lệ (tối thiểu 1)');
      return;
    }

    if (!ingredients.trim()) {
      alert('Vui lòng nhập thành phần chính');
      return;
    }

    try {
      await addFoodEntry(
        foodName,
        caloriesNum,
        portionNum,
        ingredients,
        params.imageUri
      );

      // Navigate back to home
      router.replace('/(tabs)');
    } catch (error) {
      console.error('Error saving food entry:', error);
      alert('Có lỗi xảy ra khi lưu món ăn');
    }
  };

  const handleDelete = () => {
    // Navigate back without saving
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Chỉnh sửa món ăn 📝</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Food Image Preview */}
        {params.imageUri && (
          <View style={styles.imagePreview}>
            <Image source={{ uri: params.imageUri }} style={styles.previewImage} />
          </View>
        )}

        {/* Form Fields */}
        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Tên món ăn:</Text>
            <TextInput
              style={styles.input}
              value={foodName}
              onChangeText={setFoodName}
              placeholder="Nhập tên món ăn"
              placeholderTextColor="#B0B0B0"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Khối lượng:</Text>
            <View style={styles.portionInput}>
              <TextInput
                style={[styles.input, styles.portionNumber]}
                value={portion}
                onChangeText={setPortion}
                keyboardType="numeric"
                placeholder="1"
                placeholderTextColor="#B0B0B0"
              />
              <View style={styles.unitSelector}>
                <Text style={styles.unitText}>bát</Text>
                <Text style={styles.dropdownIcon}>▼</Text>
              </View>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Ước tính Calo:</Text>
            <View style={styles.calorieInput}>
              <TextInput
                style={[styles.input, styles.calorieNumber]}
                value={calories}
                onChangeText={setCalories}
                keyboardType="numeric"
                placeholder="550"
                placeholderTextColor="#B0B0B0"
              />
              <Text style={styles.calorieUnit}>calo</Text>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Thành phần chính:</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={ingredients}
              onChangeText={setIngredients}
              placeholder="Nhập thành phần chính"
              placeholderTextColor="#B0B0B0"
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.8}>
          <LinearGradient
            colors={['#85C1E9' as const, '#7DCEA0' as const]}
            style={styles.saveGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.saveText}>Cập nhật</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete} activeOpacity={0.8}>
          <Text style={styles.deleteText}>Xóa món ăn</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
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
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: 12,
    overflow: 'hidden',
    alignSelf: 'flex-end',
    marginRight: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  formContainer: {
    paddingHorizontal: 20,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#2C3E50',
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  portionInput: {
    flexDirection: 'row',
    gap: 12,
  },
  portionNumber: {
    flex: 1,
  },
  unitSelector: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minWidth: 100,
  },
  unitText: {
    fontSize: 16,
    color: '#2C3E50',
    fontWeight: '600',
  },
  dropdownIcon: {
    fontSize: 10,
    color: '#7F8C8D',
  },
  calorieInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    paddingRight: 16,
  },
  calorieNumber: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  calorieUnit: {
    fontSize: 16,
    color: '#7F8C8D',
    fontWeight: '600',
  },
  textArea: {
    minHeight: 80,
    paddingTop: 14,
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
  saveButton: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  saveGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  deleteButton: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  deleteText: {
    color: '#E74C3C',
    fontSize: 16,
    fontWeight: '600',
  },
});
