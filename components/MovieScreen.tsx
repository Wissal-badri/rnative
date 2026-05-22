 import React, { useState, useEffect } from 'react';
import { 
  View, Text, StyleSheet, ScrollView, SafeAreaView, Dimensions, 
  TextInput, TouchableOpacity, ActivityIndicator, Image, Alert,
  FlatList, Modal
} from 'react-native';
import { Colors, Spacing, BorderRadius } from './Theme';
import { 
  Search, Film, Star, Calendar, Clock, Info, 
  Users, Clapperboard, Globe, Award, TrendingUp,
  X, ChevronRight, Play
} from 'lucide-react-native';

const { width } = Dimensions.get('window');
const API_KEY = '833b379d'; // Standard OMDb API Key

const InfoWidget = ({ icon: Icon, label, value, color = Colors.primary }: any) => (
  <View style={styles.widget}>
    <View style={[styles.widgetIcon, { backgroundColor: color + '15' }]}>
      <Icon color={color} size={18} />
    </View>
    <View>
      <Text style={styles.widgetLabel}>{label}</Text>
      <Text style={styles.widgetValue}>{value}</Text>
    </View>
  </View>
);

const MovieScreen = () => {
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [movies, setMovies] = useState<any[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<any>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const searchMovies = async (query: string) => {
    if (!query || query.trim() === '') return;
    setLoading(true);
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
      );
      const data = await response.json();
      
      if (data.Response === 'True') {
        setMovies(data.Search);
      } else {
        Alert.alert('No Results', 'No movies found for this search.');
        setMovies([]);
      }
    } catch {
      Alert.alert('Network Error', 'Could not connect to OMDb service.');
    } finally {
      setLoading(false);
    }
  };

  const fetchMovieDetail = async (imdbID: string) => {
    setDetailLoading(true);
    setModalVisible(true);
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?i=${imdbID}&plot=full&apikey=${API_KEY}`
      );
      const data = await response.json();
      if (data.Response === 'True') {
        setSelectedMovie(data);
      }
    } catch {
      Alert.alert('Error', 'Could not fetch movie details.');
      setModalVisible(false);
    } finally {
      setDetailLoading(false);
    }
  };

  useEffect(() => {
    searchMovies('Avengers'); // Initial load
  }, []);

  const renderMovieItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.movieCard}
      onPress={() => fetchMovieDetail(item.imdbID)}
      activeOpacity={0.8}
    >
      <Image 
        source={{ uri: item.Poster !== 'N/A' ? item.Poster : 'https://via.placeholder.com/300x450?text=No+Poster' }} 
        style={styles.poster}
        resizeMode="cover"
      />
      <View style={styles.movieInfo}>
        <Text style={styles.movieTitle} numberOfLines={2}>{item.Title}</Text>
        <View style={styles.movieMeta}>
          <Calendar color={Colors.primary} size={14} />
          <Text style={styles.movieYear}>{item.Year}</Text>
          <View style={styles.typeTag}>
            <Text style={styles.typeText}>{item.Type.toUpperCase()}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.viewBtn} onPress={() => fetchMovieDetail(item.imdbID)}>
            <Text style={styles.viewBtnText}>DETAILS</Text>
            <ChevronRight color={Colors.background} size={14} strokeWidth={3} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );



  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
            <View>
                <Text style={styles.headerTitle}>Cine Pulse</Text>
                <Text style={styles.headerSubtitle}>OMDb Hub • Badri Wissal</Text>
            </View>
            <View style={styles.headerIcon}>
                <Film color={Colors.primary} size={28} />
            </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchGlass}>
            <Search color={Colors.primary} size={22} />
            <TextInput 
              style={styles.searchInput}
              placeholder="Search movies, series..."
              placeholderTextColor={Colors.textSecondary}
              value={search}
              onChangeText={setSearch}
              onSubmitEditing={() => searchMovies(search)}
            />
            {loading ? (
              <ActivityIndicator color={Colors.primary} size="small" />
            ) : (
              <TouchableOpacity onPress={() => searchMovies(search)} style={styles.searchBtn}>
                <Text style={styles.searchBtnText}>FIND</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {loading && movies.length === 0 ? (
          <View style={styles.centered}>
            <ActivityIndicator size="large" color={Colors.primary} />
            <Text style={styles.loadingText}>Scouring the database...</Text>
          </View>
        ) : (
          <FlatList
            data={movies}
            renderItem={renderMovieItem}
            keyExtractor={item => item.imdbID}
            numColumns={2}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            columnWrapperStyle={styles.columnWrapper}
          />
        )}

        {/* Movie Detail Modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              {detailLoading ? (
                <View style={styles.modalCentered}>
                  <ActivityIndicator size="large" color={Colors.primary} />
                </View>
              ) : selectedMovie && (
                <ScrollView showsVerticalScrollIndicator={false}>
                  <View style={styles.modalHeader}>
                    <TouchableOpacity 
                        style={styles.closeBtn} 
                        onPress={() => setModalVisible(false)}
                    >
                      <X color={Colors.textPrimary} size={24} />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.detailHero}>
                    <Image 
                      source={{ uri: selectedMovie.Poster !== 'N/A' ? selectedMovie.Poster : 'https://via.placeholder.com/300x450' }} 
                      style={styles.detailPoster}
                      resizeMode="cover"
                    />
                    <View style={styles.detailTitleContainer}>
                        <Text style={styles.detailTitle}>{selectedMovie.Title}</Text>
                        <View style={styles.ratingBadge}>
                            <Star color="#FFD700" size={16} fill="#FFD700" />
                            <Text style={styles.ratingText}>{selectedMovie.imdbRating}</Text>
                        </View>
                    </View>
                  </View>

                  <View style={styles.detailBody}>
                    {/* Horizontal Widgets */}
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalWidgets}>
                        <InfoWidget icon={Calendar} label="RELEASED" value={selectedMovie.Released} color={Colors.primary} />
                        <InfoWidget icon={Clock} label="RUNTIME" value={selectedMovie.Runtime} color={Colors.secondary} />
                        <InfoWidget icon={Globe} label="LANGUAGE" value={selectedMovie.Language.split(',')[0]} color={Colors.success} />
                        <InfoWidget icon={Award} label="IMDB VOTES" value={selectedMovie.imdbVotes} color="#A855F7" />
                    </ScrollView>

                    {/* Plot Section */}
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Info color={Colors.primary} size={18} />
                            <Text style={styles.sectionTitle}>SYNOPSIS</Text>
                        </View>
                        <Text style={styles.plotText}>{selectedMovie.Plot}</Text>
                    </View>

                    {/* Grid Widgets */}
                    <View style={styles.statsGrid}>
                        <View style={styles.statBox}>
                            <Clapperboard color={Colors.primary} size={20} />
                            <Text style={styles.statLabel}>DIRECTOR</Text>
                            <Text style={styles.statValue} numberOfLines={2}>{selectedMovie.Director}</Text>
                        </View>
                        <View style={styles.statBox}>
                            <Users color={Colors.secondary} size={20} />
                            <Text style={styles.statLabel}>CAST</Text>
                            <Text style={styles.statValue} numberOfLines={2}>{selectedMovie.Actors}</Text>
                        </View>
                        <View style={styles.statBox}>
                            <TrendingUp color={Colors.success} size={20} />
                            <Text style={styles.statLabel}>GENRE</Text>
                            <Text style={styles.statValue} numberOfLines={2}>{selectedMovie.Genre}</Text>
                        </View>
                        <View style={styles.statBox}>
                            <Play color="#F472B6" size={20} />
                            <Text style={styles.statLabel}>BOX OFFICE</Text>
                            <Text style={styles.statValue}>{selectedMovie.BoxOffice || 'N/A'}</Text>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.playBtn}>
                        <Play color={Colors.background} size={20} fill={Colors.background} />
                        <Text style={styles.playBtnText}>WATCH TRAILER</Text>
                    </TouchableOpacity>
                  </View>
                </ScrollView>
              )}
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

export default MovieScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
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
  headerIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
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
    fontSize: 16,
    marginLeft: Spacing.md,
    fontWeight: '600',
  },
  searchBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  searchBtnText: {
    color: Colors.background,
    fontWeight: '900',
    fontSize: 12,
  },
  loadingText: {
    color: Colors.textSecondary,
    marginTop: Spacing.md,
    fontWeight: '700',
  },
  listContent: {
    padding: Spacing.md,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  movieCard: {
    width: (width - Spacing.md * 3) / 2,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  poster: {
    width: '100%',
    height: 220,
  },
  movieInfo: {
    padding: Spacing.md,
  },
  movieTitle: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '800',
    height: 40,
  },
  movieMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  movieYear: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginLeft: 6,
    fontWeight: '600',
  },
  typeTag: {
    backgroundColor: Colors.background,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 'auto',
  },
  typeText: {
    color: Colors.primary,
    fontSize: 8,
    fontWeight: '900',
  },
  viewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    marginTop: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  viewBtnText: {
    color: Colors.background,
    fontSize: 10,
    fontWeight: '900',
    marginRight: 4,
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    height: '90%',
    borderTopWidth: 2,
    borderColor: Colors.primary,
  },
  modalCentered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalHeader: {
    padding: Spacing.lg,
    alignItems: 'flex-end',
  },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  detailHero: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  detailPoster: {
    width: 120,
    height: 180,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  detailTitleContainer: {
    flex: 1,
    marginLeft: Spacing.lg,
    justifyContent: 'center',
  },
  detailTitle: {
    color: Colors.textPrimary,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#FFD70030',
  },
  ratingText: {
    color: '#FFD700',
    fontWeight: '900',
    marginLeft: 6,
    fontSize: 16,
  },
  detailBody: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  horizontalWidgets: {
    marginBottom: Spacing.xl,
  },
  widget: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginRight: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  widgetIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  widgetLabel: {
    color: Colors.textSecondary,
    fontSize: 9,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  widgetValue: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '900',
    marginLeft: 10,
    letterSpacing: 2,
  },
  plotText: {
    color: Colors.textSecondary,
    fontSize: 15,
    lineHeight: 24,
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: Spacing.xl,
  },
  statBox: {
    width: '48%',
    backgroundColor: Colors.surface,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statLabel: {
    color: Colors.textSecondary,
    fontSize: 9,
    fontWeight: '800',
    marginTop: 8,
    marginBottom: 4,
  },
  statValue: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  playBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 18,
    borderRadius: BorderRadius.lg,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  playBtnText: {
    color: Colors.background,
    fontWeight: '900',
    fontSize: 16,
    marginLeft: 10,
    letterSpacing: 1,
  },
});
