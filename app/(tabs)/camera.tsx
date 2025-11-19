import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useState, useRef } from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View, Image, Alert, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { mockFoodAnalysis } from '@/services/food-analysis';

export default function CameraScreen() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const cameraRef = useRef<CameraView>(null);
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={[styles.container, styles.permissionContainer]}>
        <Text style={styles.permissionMessage}>
          Chúng tôi cần quyền truy cập camera để chụp ảnh món ăn
        </Text>
        <Button onPress={requestPermission} title="Cấp quyền truy cập" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  async function takePicture() {
    if (!cameraRef.current) return;

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
      });

      if (photo?.uri) {
        setCapturedImage(photo.uri);
      }
    } catch (error) {
      console.error('Error taking picture:', error);
      Alert.alert('Lỗi', 'Không thể chụp ảnh. Vui lòng thử lại.');
    }
  }

  async function pickImage() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setCapturedImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Lỗi', 'Không thể chọn ảnh. Vui lòng thử lại.');
    }
  }

  async function uploadAndAnalyze() {
    if (!capturedImage) return;

    setIsUploading(true);

    try {
      // Use mock function for testing - replace with uploadFoodImage(capturedImage) when API is ready
      const result = await mockFoodAnalysis(capturedImage);

      // Navigate to results screen with the analysis data
      router.push({
        pathname: '/food-result',
        params: {
          imageUri: capturedImage,
          foodName: result.name,
          calories: result.nutrition.calories.toString(),
          ingredients: JSON.stringify(result.ingredients),
        },
      });

      // Reset captured image
      setCapturedImage(null);
    } catch (error: any) {
      Alert.alert(
        'Lỗi phân tích',
        error.message || 'Không thể phân tích món ăn. Vui lòng thử lại.'
      );
    } finally {
      setIsUploading(false);
    }
  }

  function retake() {
    setCapturedImage(null);
  }

  if (capturedImage) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: capturedImage }} style={styles.preview} />

        {isUploading ? (
          <View style={styles.uploadingContainer}>
            <ActivityIndicator size="large" color={colors.tint} />
            <Text style={[styles.uploadingText, { color: colors.text }]}>
              Đang phân tích món ăn...
            </Text>
          </View>
        ) : (
          <View style={styles.previewActions}>
            <TouchableOpacity style={[styles.actionButton, styles.retakeButton]} onPress={retake}>
              <IconSymbol name="arrow.counterclockwise" size={24} color="#fff" />
              <Text style={styles.actionButtonText}>Chụp lại</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.analyzeButton]}
              onPress={uploadAndAnalyze}
            >
              <IconSymbol name="checkmark.circle.fill" size={24} color="#fff" />
              <Text style={styles.actionButtonText}>Phân tích</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing}>
        <View style={styles.overlay}>
          <View style={styles.topBar}>
            <Text style={styles.title}>Chụp ảnh món ăn</Text>
          </View>

          <View style={styles.frameGuide} />

          <View style={styles.bottomBar}>
            <TouchableOpacity style={styles.iconButton} onPress={pickImage}>
              <IconSymbol name="photo.on.rectangle" size={32} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
              <View style={styles.captureButtonInner} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconButton} onPress={toggleCameraFacing}>
              <IconSymbol name="arrow.triangle.2.circlepath.camera" size={32} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  permissionContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  permissionMessage: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#fff',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  topBar: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 3,
  },
  frameGuide: {
    flex: 1,
    marginHorizontal: 30,
    marginVertical: 40,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 20,
    borderStyle: 'dashed',
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  iconButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#fff',
  },
  captureButtonInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
  },
  preview: {
    flex: 1,
    resizeMode: 'contain',
  },
  previewActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    gap: 8,
  },
  retakeButton: {
    backgroundColor: '#666',
  },
  analyzeButton: {
    backgroundColor: '#0a7ea4',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  uploadingContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 30,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    alignItems: 'center',
  },
  uploadingText: {
    marginTop: 12,
    fontSize: 16,
  },
});
