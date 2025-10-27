import { useInfiniteQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchMovieCard from "../../components/SearchMovieCard";
import SearchResultBar from "../../components/SearchResultBar";
import { searchMulti, SearchResult } from "../../utils/apis";

const Watch = () => {
  const { query } = useLocalSearchParams<{ query: string }>();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useInfiniteQuery({
    queryKey: ["search", query],
    queryFn: ({ pageParam = 1 }) => searchMulti(query || "", pageParam),
    getNextPageParam: (lastPage) => {
      return lastPage.page < lastPage.total_pages
        ? lastPage.page + 1
        : undefined;
    },
    initialPageParam: 1,
    enabled: !!query,
  });

  const results =
    data?.pages.flatMap((page) =>
      page.results.filter(
        (result) => result.media_type === "movie" || result.media_type === "tv"
      )
    ) ?? [];

  const totalResults = data?.pages[0]?.total_results || 0;

  const renderResult = ({ item }: { item: SearchResult }) => (
    <SearchMovieCard result={item} />
  );

  const renderFooter = () => {
    if (!isFetchingNextPage) return null;
    return (
      <View className="py-4">
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  };

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const handleBackPress = () => {
    router.back();
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text className="text-lg mt-4 text-gray-600 font-poppins">
          Searching...
        </Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-gray-50">
        <Text className="text-lg text-red-600 mb-4 font-poppins">
          Failed to search
        </Text>
        <Text className="text-base text-gray-600 text-center px-8 font-poppins">
          Please check your connection and try again
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <SearchResultBar numberOfResults={totalResults} />

      <FlatList
        data={results}
        renderItem={renderResult}
        keyExtractor={(item) => `${item.media_type}-${item.id}`}
        showsVerticalScrollIndicator={false}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            colors={["#3B82F6"]}
            tintColor="#3B82F6"
          />
        }
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
};

export default Watch;
