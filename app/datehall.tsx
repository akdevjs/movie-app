import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChevronLeft from "../assets/icons/ChevronLeft";
import HallCard from "../components/HallCard";

const DateHallSelection = () => {
  const [selectedDate, setSelectedDate] = useState("5 Mar");
  const [selectedHall, setSelectedHall] = useState(0);

  const dates = [
    "5 Mar",
    "6 Mar",
    "7 Mar",
    "8 Mar",
    "9 Mar",
    "10 Mar",
    "11 Mar",
  ];

  const halls = [
    {
      time: "12:30",
      hallName: "Cinetech Hall 1",
      priceRange: "From $50 to $2500",
    },
    {
      time: "14:30",
      hallName: "Cinetech Hall 2",
      priceRange: "From $60 to $2800",
    },
    {
      time: "16:30",
      hallName: "Cinetech Hall 3",
      priceRange: "From $55 to $2600",
    },
    {
      time: "18:30",
      hallName: "Cinetech Hall 1",
      priceRange: "From $50 to $2500",
    },
    {
      time: "20:30",
      hallName: "Cinetech Hall 2",
      priceRange: "From $60 to $2800",
    },
  ];

  const handleSelectSeats = () => {
    router.push("/seat-selection");
  };

  return (
    <SafeAreaView className="flex-1 min-h-screen relative border border-red-500 bg-gray-50">
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft fill="#000000" />
        </TouchableOpacity>
        <View className="flex-1 items-center">
          <Text className="text-lg font-poppins-semibold text-gray-900">
            Avengers: Endgame
          </Text>
          <Text className="text-sm font-poppins text-gray-600">
            In Theaters December 22, 2021
          </Text>
        </View>
        <View className="w-6" />
      </View>

      <ScrollView className="relative flex-1 h-full">
        {/* Date Selection */}
        <View className="px-6 py-6">
          <Text className="text-lg font-poppins-semibold text-gray-900 mb-4">
            Date
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row">
              {dates.map((date, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSelectedDate(date)}
                  className={`px-4 py-2 rounded-lg mr-3 ${
                    selectedDate === date ? "bg-primary-blue" : "bg-gray-200"
                  }`}
                >
                  <Text
                    className={`font-poppins ${
                      selectedDate === date ? "text-white" : "text-gray-700"
                    }`}
                  >
                    {date}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Hall Selection */}
        <View className="px-6 py-4 ">
          <Text className="text-lg font-poppins-semibold text-gray-900 mb-4">
            Select Hall
          </Text>
          <FlatList
            data={halls}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item, index }) => (
              <HallCard
                time={item.time}
                hallName={item.hallName}
                priceRange={item.priceRange}
                isSelected={selectedHall === index}
                onPress={() => setSelectedHall(index)}
              />
            )}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={{ paddingRight: 24 }}
          />
        </View>

        {/* Select Seats Button */}
      </ScrollView>
      <View className="px-6 py-6 mt-auto absolute bottom-0 left-0 right-0">
        <TouchableOpacity
          onPress={handleSelectSeats}
          className="bg-primary-blue py-4 rounded-lg"
        >
          <Text className="text-white font-poppins-semibold text-center text-lg">
            Select Seats
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default DateHallSelection;
