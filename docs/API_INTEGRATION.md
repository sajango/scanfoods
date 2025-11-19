# API Integration Guide

## Overview

The VNFoodScan app sends food images to a server for analysis and receives nutritional information in return.

## Current Status

⚠️ **Currently using mock data for testing**

The app is configured to use `mockFoodAnalysis()` function which returns sample Vietnamese food data (Phở Bò). This allows you to test the complete user flow without a backend server.

## Switching to Real API

To connect to your actual food analysis API:

### 1. Update API Endpoint

Open `services/food-analysis.ts` and update the `API_ENDPOINT` constant:

```typescript
const API_ENDPOINT = 'https://your-api-endpoint.com/api/analyze';
```

### 2. Update Camera Screen

In `app/(tabs)/camera.tsx`, replace the mock function call:

**Current (line ~86):**
```typescript
const result = await mockFoodAnalysis(capturedImage);
```

**Change to:**
```typescript
const result = await uploadFoodImage(capturedImage);
```

### 3. Server Requirements

Your server should accept:

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Field name: `image`
- File format: JPEG/PNG

**Response:**
```json
{
  "name": "Phở Bò",
  "ingredients": [
    {
      "name": "Bánh phở",
      "amount": "200g"
    },
    {
      "name": "Thịt bò",
      "amount": "150g"
    }
  ],
  "calories": 450,
  "unit": "kcal"
}
```

### Alternative Response Formats

The app also supports these field names (will be automatically mapped):

```json
{
  "dish_name": "Food name",           // Alternative to "name"
  "ingredients": [
    {
      "ingredient": "Ingredient",     // Alternative to "name"
      "quantity": "100g"              // Alternative to "amount"
    }
  ],
  "nutrition": {
    "calories": 450                   // Nested calories
  }
}
```

## Error Handling

The app handles these error scenarios:

1. **Network errors**: Shows alert "Không thể phân tích món ăn"
2. **Server errors**: Displays HTTP status code
3. **Invalid response**: Graceful fallback to default values

## Testing API Integration

1. Set up your server endpoint
2. Update `API_ENDPOINT` in `services/food-analysis.ts`
3. Change to `uploadFoodImage()` in `camera.tsx`
4. Run the app: `npm start`
5. Test the flow:
   - Navigate to Camera tab
   - Take a photo or select from gallery
   - Tap "Phân tích" (Analyze)
   - Verify results display correctly

## Example Server Implementation (Node.js/Express)

```javascript
const express = require('express');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

app.post('/api/analyze', upload.single('image'), async (req, res) => {
  try {
    const imagePath = req.file.path;

    // Your food recognition logic here
    const analysis = await analyzeFoodImage(imagePath);

    res.json({
      name: analysis.foodName,
      ingredients: analysis.ingredients,
      calories: analysis.calories,
      unit: 'kcal'
    });
  } catch (error) {
    res.status(500).json({ error: 'Analysis failed' });
  }
});
```

## Security Notes

- Use HTTPS in production
- Implement rate limiting on your server
- Validate file types and sizes
- Consider authentication for API access
- Set maximum file upload size (recommended: 5MB)

## Troubleshooting

**Issue**: "Network request failed"
- Check API_ENDPOINT URL is correct
- Verify server is running and accessible
- Check CORS settings if using web platform

**Issue**: Analysis takes too long
- Increase timeout in uploadFoodImage function
- Optimize server-side image processing
- Consider implementing loading progress indicator

**Issue**: Results not displaying correctly
- Verify server response matches expected format
- Check browser/React Native debugger console for errors
- Ensure TypeScript interfaces match API response
