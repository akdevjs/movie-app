import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { Genre, Movie } from "../utils/apis";

interface GenreCardProps {
  genre: Genre;
  bannerMovie?: Movie;
  onPress?: () => void;
}

const GenreCard: React.FC<GenreCardProps> = ({
  genre,
  bannerMovie,
  onPress,
}) => {
  const imageUrl = bannerMovie?.backdrop_path
    ? `https://image.tmdb.org/t/p/w500${bannerMovie.backdrop_path}`
    : "https://via.placeholder.com/130x100/333333/FFFFFF?text=No+Image";

  return (
    <TouchableOpacity
      onPress={onPress}
      className="mb-2.5 rounded-[.625rem] overflow-hidden"
      style={{ width: "48%", height: 100 }}
    >
      <Image
        source={{ uri: imageUrl }}
        className="w-full h-full"
        resizeMode="cover"
      />
      <View className="absolute inset-0 justify-end items-start bg-black/30 py-5 px-2.5">
        <Text className="text-white text-base font-semibold text-center ">
          {genre.name}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default GenreCard;
