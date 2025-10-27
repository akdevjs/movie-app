import React from "react";
import { StatusBar, Text, TouchableOpacity, View } from "react-native";
import SearchIcon from "../assets/icons/SearchIcon";

interface SearchBarHeaderProps {
  title: string;
  onPress: () => void;
}

const SearchBarHeader = ({ title, onPress }: SearchBarHeaderProps) => {
  return (
    <View className="bg-white px-5 border-b border-tertiary-gray justify-between items-center flex-row w-full h-24 pt-10">
      <StatusBar barStyle="dark-content" backgroundColor="#2E2739" />
      <Text className="font-medium">{title}</Text>

      <TouchableOpacity onPress={onPress}>
        <SearchIcon />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBarHeader;
