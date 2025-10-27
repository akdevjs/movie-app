import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity } from "react-native";
import { Movie } from "../utils/apis";

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const imageUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`
    : "https://via.placeholder.com/500x300/333333/FFFFFF?text=No+Image";

  const handlePress = () => {
    router.push(`/movie/${movie.id}`);
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      className="mb-4 rounded-[.625rem] overflow-hidden"
      style={{ width: "100%", height: 180 }}
    >
      <Image
        source={{ uri: imageUrl }}
        className="w-full h-full"
        resizeMode="cover"
      />
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.7)", "rgba(0,0,0,0.9)"]}
        locations={[0, 0.5, 1]}
        className="absolute bottom-0 left-0 right-0 p-3 h-[70px] justify-center"
      >
        <Text className="text-white text-lg " numberOfLines={2}>
          {movie.title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default MovieCard;
