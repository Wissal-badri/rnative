import React, { useState, useEffect } from 'react';
import { 
  View, Text, StyleSheet, ScrollView, SafeAreaView, Dimensions, 
  TextInput, TouchableOpacity, ActivityIndicator, Image, Alert
} from 'react-native';
import { Colors, Spacing, BorderRadius } from './Theme';
import { 
  Cloud, Sun, Droplets, Wind,
   
  Search, Sunrise, Sunset, MapPin, Navigation, CloudRain, CloudLightning
} from 'lucide-react-native';

const { width } = Dimensions.get('window');
const API_KEY = 'a2b016036874cee322150e0e3fcb6673';

const WeatherScreen = () => {
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState<any>(null);

  const fetchWeather = async (cityName: string) => {
    if (!cityName || cityName.trim() === '') return;
    
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();
      
      if (data.cod === 200) {
        setWeatherData(data);
      } else {
        Alert.alert('Error', 'City not found. Please check the spelling.');
      }
    } catch {
      Alert.alert('Network Error', 'Could not connect to the weather service.');
    } finally {
      setLoading(false);
      setSearch('');
    }
  };

  useEffect(() => {
    fetchWeather('Casablanca');
  }, []);

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getWeatherIcon = (condition: string, size = 120) => {
    const c = condition.toLowerCase();
    if (c.includes('rain')) return <CloudRain color={Colors.primary} size={size} strokeWidth={0.5} />;
    if (c.includes('cloud')) return <Cloud color={Colors.textSecondary} size={size} strokeWidth={0.5} />;
    if (c.includes('storm') || c.includes('lightning')) return <CloudLightning color={Colors.accent} size={size} strokeWidth={0.5} />;
    return <Sun color={Colors.primary} size={size} strokeWidth={0.5} />;
  };

  if (!weatherData && loading) {
    return (
      <View style={[styles.safeArea, styles.centered]}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
            <View>
                <Text style={styles.headerTitle}>Sky Pulse</Text>
                <Text style={styles.headerSubtitle}>By Badri Wissal • Real Flow</Text>
            </View>
            {weatherData && (
                 <Image 
                    source={{ uri: `https://flagcdn.com/w80/${weatherData.sys.country.toLowerCase()}.png` }}
                    style={styles.flagIcon}
                    resizeMode="contain"
                />
            )}
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchGlass}>
            <Search color={Colors.primary} size={22} />
            <TextInput 
              style={styles.searchInput}
              placeholder="Search location..."
              placeholderTextColor={Colors.textSecondary}
              value={search}
              onChangeText={setSearch}
              onSubmitEditing={() => fetchWeather(search)}
            />
            {loading ? (
              <ActivityIndicator color={Colors.primary} size="small" />
            ) : (
              <TouchableOpacity onPress={() => fetchWeather(search)} style={styles.navBtn}>
                <Navigation color={Colors.background} size={18} strokeWidth={3} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {weatherData && (
          <>
            {/* Main Weather Card */}
            <View style={styles.mainCard}>
              <View style={styles.cardGlass} />
              <View style={styles.locationContainer}>
                <MapPin color={Colors.primary} size={18} />
                <Text style={styles.location}>{weatherData.name}</Text>
              </View>
              <Text style={styles.date}>{new Date().toDateString()} • Today</Text>
              
              <View style={styles.tempSection}>
                {getWeatherIcon(weatherData.weather[0].main)}
                <Text style={styles.mainTemp}>{Math.round(weatherData.main.temp)}°</Text>
              </View>
              
              <Text style={styles.condition}>{weatherData.weather[0].description.toUpperCase()}</Text>
              
              <View style={styles.astroContainer}>
                <View style={styles.astroItem}>
                  <Sunrise color={Colors.secondary} size={24} />
                  <View style={styles.astroText}>
                    <Text style={styles.astroLabel}>SUNRISE</Text>
                    <Text style={styles.astroValue}>{formatTime(weatherData.sys.sunrise)}</Text>
                  </View>
                </View>
                <View style={styles.astroDivider} />
                <View style={styles.astroItem}>
                  <Sunset color="#F59E0B" size={24} />
                  <View style={styles.astroText}>
                    <Text style={styles.astroLabel}>SUNSET</Text>
                    <Text style={styles.astroValue}>{formatTime(weatherData.sys.sunset)}</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Stats Grid */}
            <View style={styles.statsGrid}>
              <View style={styles.statBox}>
                <View style={[styles.statIcon, { backgroundColor: Colors.primary + '15' }]}>
                    <Droplets color={Colors.primary} size={24} />
                </View>
                <Text style={styles.statValue}>{weatherData.main.humidity}%</Text>
                <Text style={styles.statLabel}>Humidity</Text>
              </View>
              <View style={styles.statBox}>
                <View style={[styles.statIcon, { backgroundColor: Colors.secondary + '15' }]}>
                    <Wind color={Colors.secondary} size={24} />
                </View>
                <Text style={styles.statValue}>{Math.round(weatherData.wind.speed * 3.6)} km/h</Text>
                <Text style={styles.statLabel}>Wind Speed</Text>
              </View>
            </View>
          </>
        )}

        <View style={styles.footerInfo}>
          <Text style={styles.footerText}>Sky Pulse Real Data • Badri Wissal</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default WeatherScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
  },
  content: {
    padding: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    marginTop: Spacing.md,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: -2,
  },
  headerSubtitle: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  flagIcon: {
    width: 48,
    height: 32,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchContainer: {
    marginBottom: Spacing.xxl,
  },
  searchGlass: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.lg,
    height: 64,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: 18,
    marginLeft: Spacing.md,
    fontWeight: '600',
  },
  navBtn: {
    backgroundColor: Colors.primary,
    padding: 8,
    borderRadius: 10,
  },
  mainCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.xxl,
    overflow: 'hidden',
    position: 'relative',
  },
  cardGlass: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  location: {
    color: Colors.textPrimary,
    fontSize: 32,
    fontWeight: '900',
    marginLeft: 10,
    letterSpacing: -1,
  },
  date: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  tempSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.xl,
  },
  mainTemp: {
    color: Colors.textPrimary,
    fontSize: 110,
    fontWeight: '100',
    letterSpacing: -5,
  },
  condition: {
    color: Colors.primary,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 4,
    marginBottom: Spacing.xl,
  },
  astroContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.background + '80',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    width: '100%',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  astroItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  astroDivider: {
    width: 1,
    height: '100%',
    backgroundColor: Colors.border,
  },
  astroText: {
    marginLeft: 12,
  },
  astroLabel: {
    color: Colors.textSecondary,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  astroValue: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: Spacing.xl,
  },
  statBox: {
    width: (width - Spacing.lg * 3) / 2,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'flex-start',
  },
  statIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  statValue: {
    color: Colors.textPrimary,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  statLabel: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  footerInfo: {
    paddingVertical: Spacing.xxl,
    alignItems: 'center',
  },
  footerText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
