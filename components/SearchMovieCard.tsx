import { router } from "expo-router";
import React, { useState } from "react";
import { Image, Modal, Text, TouchableOpacity, View } from "react-native";
import { SearchResult } from "../utils/apis";

interface SearchMovieCardProps {
  result: SearchResult;
}

const SearchMovieCard: React.FC<SearchMovieCardProps> = ({ result }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const imageUrl = result.backdrop_path
    ? `https://image.tmdb.org/t/p/w500${result.backdrop_path}`
    : "https://via.placeholder.com/130x100/333333/FFFFFF?text=No+Image";

  const title = result.title || result.name || "Unknown";
  const releaseYear = result.release_date
    ? new Date(result.release_date).getFullYear()
    : result.first_air_date
      ? new Date(result.first_air_date).getFullYear()
      : "N/A";

  const handlePress = () => {
    router.push(`/movie/${result.id}`);
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      className="flex-row items-center mb-4 shadow-sm"
    >
      <Image
        source={{ uri: imageUrl }}
        className="rounded-lg"
        style={{ width: 130, height: 100 }}
        resizeMode="cover"
      />

      <View className="flex-1 ml-3">
        <Text
          className="text-lg font-bold text-gray-900 mb-1"
          numberOfLines={2}
        >
          {title}
        </Text>
        <Text className="text-sm text-gray-500">
          {result.media_type === "movie"
            ? "Movie"
            : result.media_type === "tv"
              ? "TV Show"
              : "Person"}{" "}
          • {releaseYear}
        </Text>
      </View>

      <TouchableOpacity onPress={() => setShowDropdown(true)} className="p-2">
        <Text className="text-xl text-gray-500">⋮</Text>
      </TouchableOpacity>

      <Modal
        visible={showDropdown}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowDropdown(false)}
      >
        <TouchableOpacity
          className="flex-1 justify-center items-center bg-black/50"
          onPress={() => setShowDropdown(false)}
        >
          <View className=" p-4 mx-8">
            <TouchableOpacity
              onPress={() => {
                setShowDropdown(false);
                // TODO: Add to wishlist functionality
                console.log("Add to wishlist:", result.id);
              }}
              className="py-2"
            >
              <Text className="text-base text-gray-900">Add to Wishlist</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </TouchableOpacity>
  );
};

export default SearchMovieCard;
