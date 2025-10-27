import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import GenreCard from "../components/GenreCard";
import SearchBar from "../components/SearchBar";
import SearchMovieCard from "../components/SearchMovieCard";
import {
  fetchGenres,
  fetchMoviesByGenre,
  Genre,
  searchMulti,
  SearchResult,
} from "../utils/apis";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);

  // Fetch genres
  const { data: genresData, isLoading: genresLoading } = useQuery({
    queryKey: ["genres"],
    queryFn: fetchGenres,
  });

  // Fetch banner movie for each genre
  const { data: genreMoviesData, isLoading: genreMoviesLoading } = useQuery({
    queryKey: ["genreMovies"],
    queryFn: async () => {
      if (!genresData?.genres) return {};

      const genreMovies: { [key: number]: any } = {};
      const promises = genresData.genres.slice(0, 10).map(async (genre) => {
        try {
          const movies = await fetchMoviesByGenre(genre.id, 1);
          genreMovies[genre.id] = movies.results[0];
        } catch (error) {
          console.error(`Failed to fetch movies for genre ${genre.id}:`, error);
        }
      });

      await Promise.all(promises);
      return genreMovies;
    },
    enabled: !!genresData?.genres,
  });

  // Live search effect
  useEffect(() => {
    if (searchQuery.trim()) {
      const timeoutId = setTimeout(async () => {
        try {
          const results = await searchMulti(searchQuery, 1);
          setSearchResults(
            results.results.filter(
              (result) =>
                result.media_type === "movie" || result.media_type === "tv"
            )
          );
        } catch (error) {
          console.error("Search error:", error);
          setSearchResults([]);
        }
      }, 300);

      return () => clearTimeout(timeoutId);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const renderGenreCard = ({ item }: { item: Genre }) => (
    <GenreCard
      genre={item}
      bannerMovie={genreMoviesData?.[item.id]}
      onPress={() => {
        // TODO: Navigate to genre-specific movie list
        console.log("Navigate to genre:", item.name);
      }}
    />
  );

  const renderSearchResult = ({ item }: { item: SearchResult }) => (
    <SearchMovieCard result={item} />
  );

  if (genresLoading || genreMoviesLoading) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text className="text-lg mt-4 text-gray-600">Loading...</Text>
      </SafeAreaView>
    );
  }

  if (searchQuery.trim()) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <SearchBar onSearchChange={setSearchQuery} />
        <View className="flex-1 px-4">
          <Text className="text-xs pb-2.5 border-b border-black/10 font-semibold text-gray-800 mt-4 mb-3">
            Top Results
          </Text>
          <FlatList
            key="search-results"
            data={searchResults}
            renderItem={renderSearchResult}
            keyExtractor={(item) => `${item.media_type}-${item.id}`}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <SearchBar onSearchChange={setSearchQuery} />
      <View className="flex-1 px-4">
        <FlatList
          key="genre-grid"
          data={genresData?.genres || []}
          renderItem={renderGenreCard}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </SafeAreaView>
  );
};

export default Search;
