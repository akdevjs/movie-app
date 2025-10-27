import { useQuery } from "@tanstack/react-query";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChevronLeft from "../../assets/icons/ChevronLeft";
import PlayIcon from "../../assets/icons/PlayIcon";
import { fetchMovieDetails, fetchTVDetails } from "../../utils/apis";

const MovieDetailsScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [mediaType, setMediaType] = React.useState<"movie" | "tv">("movie");

  const { data: movieData, isLoading: movieLoading } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => fetchMovieDetails(parseInt(id!)),
    enabled: !!id && mediaType === "movie",
  });

  const { data: tvData, isLoading: tvLoading } = useQuery({
    queryKey: ["tv", id],
    queryFn: () => fetchTVDetails(parseInt(id!)),
    enabled: !!id && mediaType === "tv",
  });

  const isLoading = movieLoading || tvLoading;
  const data = movieData || tvData;
  const isMovie = !!movieData;

  const backdropUrl = data?.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${data.backdrop_path}`
    : "https://via.placeholder.com/1280x720/333333/FFFFFF?text=No+Image";

  const title = isMovie ? movieData?.title : tvData?.name;
  const releaseDate = isMovie
    ? movieData?.release_date
    : tvData?.first_air_date;
  const year = releaseDate ? new Date(releaseDate).getFullYear() : "N/A";

  const genreColors = [
    "bg-blue-500",
    "bg-purple-500",
    "bg-green-500",
    "bg-red-500",
    "bg-yellow-500",
    "bg-pink-500",
  ];

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text className="text-lg mt-4 text-gray-600">Loading...</Text>
      </SafeAreaView>
    );
  }

  if (!data) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-gray-50">
        <Text className="text-lg text-red-600">Failed to load details</Text>
      </SafeAreaView>
    );
  }

  return (
    <ScrollView className="flex-1 bg-gray-50">
      {/* Banner Section */}
      <View className="relative h-[500px]">
        <Image
          source={{ uri: backdropUrl }}
          className="w-full h-full object-center"
          resizeMode="cover"
        />
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.7)", "rgba(0,0,0,0.9)"]}
          locations={[0, 0.5, 1]}
          className="absolute inset-0"
        />

        {/* Top Navigation */}
        <View className="absolute top-10 left-0 right-0 p-6 flex-row justify-start items-center ">
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft fill="#ffffff" />
          </TouchableOpacity>
          <Text className="text-white text-lg font-medium ml-4 font-poppins-medium">
            Watch
          </Text>
        </View>

        {/* Content Overlay */}
        <View className="absolute bottom-0 left-0 right-0 p-6 items-center">
          <Text className="text-white text-base mb-4 font-poppins">
            {title} • {year} • {isMovie ? "Movie" : "TV Show"}
          </Text>

          {/* Action Buttons - Stacked Vertically */}
          <View className="gap-3">
            <TouchableOpacity
              className="bg-primary-blue py-4 px-6 rounded-lg w-[15.1875rem]"
              onPress={() => router.push("/datehall")}
            >
              <Text className="text-white font-semibold text-center font-poppins-semibold">
                Get Tickets
              </Text>
            </TouchableOpacity>

            <TouchableOpacity className="border border-primary-blue py-4 px-6 rounded-lg flex-row items-center justify-center w-[15.1875rem] ">
              <PlayIcon active={true} />
              <Text className="text-white ml-2 font-poppins">
                Watch Trailer
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Content Section */}
      <View className="px-10 py-7">
        {/* Genres Section */}
        <View className="pb-[1.375rem] border-b border-gray-200 mb-4">
          <Text className="text-base font-poppins-medium text-gray-800 mb-4">
            Genres
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {data.genres?.map((genre, index) => (
              <View
                key={genre.id}
                className={`px-3 py-1 rounded-full ${genreColors[index % genreColors.length]}`}
              >
                <Text className="text-white text-sm font-poppins-medium">
                  {genre.name}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Overview Section */}
        <View>
          <Text className="text-base font-poppins-medium text-gray-800 mb-3">
            Overview
          </Text>
          <Text className="text-primary-gray text-sm leading-6 font-poppins">
            {data.overview}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default MovieDetailsScreen;
