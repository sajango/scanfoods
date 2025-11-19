import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useEffect, useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { BarChart } from 'react-native-chart-kit';
import {
  getWeeklyCalories,
  getAverageDailyCalories,
  getTopFoods,
  getOverconsumptionDays,
  getBMITrend,
} from '@/services/food-tracker';

export default function HistoryScreen() {
  const [weeklyData, setWeeklyData] = useState<number[]>([0, 0, 0, 0, 0, 0, 0]);
  const [averageCalories, setAverageCalories] = useState(0);
  const [topFoods, setTopFoods] = useState<{ name: string; count: number }[]>([]);
  const [overconsumptionDays, setOverconsumptionDays] = useState<string[]>([]);
  const [bmiTrend, setBmiTrend] = useState('Không có dữ liệu');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const weekly = await getWeeklyCalories();
      setWeeklyData(weekly.map((d) => d.calories));

      const avg = await getAverageDailyCalories();
      setAverageCalories(avg);

      const top = await getTopFoods();
      setTopFoods(top);

      const overDays = await getOverconsumptionDays();
      setOverconsumptionDays(overDays);

      const trend = await getBMITrend();
      setBmiTrend(trend);
    } catch (error) {
      console.error('Error loading history data:', error);
    }
  };

  const screenWidth = Dimensions.get('window').width;

  return (
    <LinearGradient colors={['#E8F4F8', '#F5F5F5']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Báo cáo tuần của bạn! 📊</Text>
          <TouchableOpacity style={styles.settingsButton}>
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Weekly Chart */}
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Calo hàng ngày</Text>
          <BarChart
            data={{
              labels: ['Th 2', 'Th 3', 'Th 4', 'Th 5', 'Th 6', 'Th 7', 'CN'],
              datasets: [
                {
                  data: weeklyData.length > 0 ? weeklyData : [0, 0, 0, 0, 0, 0, 0],
                },
              ],
            }}
            width={screenWidth - 48}
            height={220}
            yAxisLabel=""
            yAxisSuffix=""
            chartConfig={{
              backgroundColor: '#FFFFFF',
              backgroundGradientFrom: '#FFFFFF',
              backgroundGradientTo: '#FFFFFF',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(133, 193, 233, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(44, 62, 80, ${opacity})`,
              style: {
                borderRadius: 16,
              },
              propsForBackgroundLines: {
                strokeWidth: 1,
                stroke: '#E8E8E8',
                strokeDasharray: '0',
              },
              propsForLabels: {
                fontSize: 12,
              },
            }}
            style={styles.chart}
            showValuesOnTopOfBars
            fromZero
          />
        </View>

        {/* Statistics Card */}
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>Số liệu nổi bật</Text>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Calo trung bình/ngày:</Text>
            <Text style={styles.statValue}>{averageCalories} cal</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Món ăn hay dùng:</Text>
            <Text style={styles.statValue}>
              {topFoods.length > 0 ? topFoods[0].name : 'Chưa có dữ liệu'}{' '}
              {topFoods.length > 0 && `(${topFoods[0].count} lần)`}
            </Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Ngày ăn quá calo:</Text>
            <Text style={styles.statValue}>
              {overconsumptionDays.length > 0 ? overconsumptionDays.join(', ') : 'Không có 🎉'}
            </Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Xu hướng BMI:</Text>
            <Text style={styles.statValue}>{bmiTrend}</Text>
          </View>
        </View>

        {/* Top Foods */}
        {topFoods.length > 0 && (
          <View style={styles.topFoodsContainer}>
            <Text style={styles.sectionTitle}>Top 3 món ăn yêu thích</Text>
            <View style={styles.topFoodsList}>
              {topFoods.map((food, index) => (
                <View key={index} style={styles.topFoodCard}>
                  <View style={styles.foodImagePlaceholder}>
                    <Text style={styles.foodEmoji}>
                      {index === 0 ? '🧋' : index === 1 ? '🍲' : '🍗'}
                    </Text>
                  </View>
                  <Text style={styles.foodName} numberOfLines={1}>
                    {food.name}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2C3E50',
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  settingsIcon: {
    fontSize: 20,
  },
  chartContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 12,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 16,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  statLabel: {
    fontSize: 14,
    color: '#7F8C8D',
    flex: 1,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'right',
    flex: 1,
  },
  topFoodsContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 16,
  },
  topFoodsList: {
    flexDirection: 'row',
    gap: 12,
  },
  topFoodCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  foodImagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  foodEmoji: {
    fontSize: 32,
  },
  foodName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
  },
});
