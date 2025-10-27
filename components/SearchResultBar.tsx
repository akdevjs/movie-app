import { router } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import ChevronLeft from "../assets/icons/ChevronLeft";

interface SearchResultBarProps {
  numberOfResults: number;
}

const SearchResultBar = ({ numberOfResults }: SearchResultBarProps) => {
  return (
    <View className="flex-row items-center bg-white px-5  border-b border-gray-200 min-h-[4rem] mb-6">
      <TouchableOpacity onPress={() => router.back()}>
        <ChevronLeft />
      </TouchableOpacity>
      <Text className="text-lg font-medium ml-4">
        {numberOfResults} Results Found
      </Text>
    </View>
  );
};

export default SearchResultBar;
