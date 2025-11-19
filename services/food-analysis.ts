/**
 * Food Analysis Service
 * Handles image upload and food recognition API integration
 */

export interface FoodAnalysisResult {
  name: string;
  ingredients: {
    name: string;
    amount?: string;
  }[];
  nutrition: {
    calories: number;
    unit: string;
  };
}

export interface AnalysisError {
  message: string;
  code?: string;
}

/**
 * Upload food image to server for analysis
 * @param imageUri - Local URI of the captured/selected image
 * @returns Promise with food analysis result
 */
export async function uploadFoodImage(
  imageUri: string
): Promise<FoodAnalysisResult> {
  try {
    // Create FormData for image upload
    const formData = new FormData();

    // Extract filename from URI
    const filename = imageUri.split('/').pop() || 'photo.jpg';
    const match = /\.(\w+)$/.exec(filename);
    const type = match ? `image/${match[1]}` : 'image/jpeg';

    // Append image file to FormData
    formData.append('image', {
      uri: imageUri,
      name: filename,
      type,
    } as any);

    // TODO: Replace with your actual API endpoint
    const API_ENDPOINT = 'https://your-api-endpoint.com/api/analyze';

    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const result = await response.json();

    // Transform API response to our interface
    return {
      name: result.name || result.dish_name || 'Unknown Food',
      ingredients: result.ingredients?.map((ing: any) => ({
        name: ing.name || ing.ingredient,
        amount: ing.amount || ing.quantity,
      })) || [],
      nutrition: {
        calories: result.calories || result.nutrition?.calories || 0,
        unit: result.unit || 'kcal',
      },
    };
  } catch (error) {
    console.error('Error uploading food image:', error);
    throw {
      message: error instanceof Error ? error.message : 'Failed to analyze food',
      code: 'UPLOAD_ERROR',
    } as AnalysisError;
  }
}

/**
 * Mock function for testing without API
 * Remove this when you have a real API endpoint
 */
export async function mockFoodAnalysis(
  imageUri: string
): Promise<FoodAnalysisResult> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  return {
    name: 'Phở Bò',
    ingredients: [
      { name: 'Bánh phở', amount: '200g' },
      { name: 'Thịt bò', amount: '150g' },
      { name: 'Hành lá', amount: '20g' },
      { name: 'Giá đỗ', amount: '50g' },
      { name: 'Nước dùng', amount: '500ml' },
    ],
    nutrition: {
      calories: 450,
      unit: 'kcal',
    },
  };
}
