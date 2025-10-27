import { router } from "expo-router";
import React, { useState } from "react";
import { TextInput, TouchableOpacity, View } from "react-native";
import SearchIcon from "../assets/icons/SearchIcon";
import XIcon from "../assets/icons/XIcon";

interface SearchBarProps {
  onSearchChange?: (query: string) => void;
  showBackButton?: boolean;
  onBackPress?: () => void;
}

const SearchBar = ({
  onSearchChange,
  showBackButton = false,
  onBackPress,
}: SearchBarProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push({
        pathname: "/watch",
        params: { query: searchQuery.trim() },
      });
    }
  };

  const handleTextChange = (text: string) => {
    setSearchQuery(text);
    onSearchChange?.(text);
  };

  return (
    <View className="flex-row items-end pb-6 bg-white px-5  border-b border-gray-200 min-h-24 mb-6">
      <View className="flex-row bg-tertiary-gray rounded-[30px] items-center px-5 h-[3.25rem] w-full">
        <View className="mr-3">
          <SearchIcon />
        </View>
        <TextInput
          className="flex-1 text-base text-gray-900"
          placeholder="TV Shows, Movies and More"
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={handleTextChange}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          autoFocus={!showBackButton}
        />

        <TouchableOpacity
          onPress={() => {
            setSearchQuery("");
            onSearchChange?.("");
            router.back();
          }}
          className="ml-3"
        >
          <XIcon active={true} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SearchBar;
