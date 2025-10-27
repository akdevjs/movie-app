import { router } from "expo-router";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChevronLeft from "../assets/icons/ChevronLeft";
import SeatGrid from "../components/SeatGrid";

const SeatSelection = () => {
  const [selectedSeats, setSelectedSeats] = useState<
    { row: number; seat: number }[]
  >([]);
  const [scale, setScale] = useState(1);

  // Mock data for unavailable and VIP seats
  const unavailableSeats = [
    { row: 1, seat: 3 },
    { row: 2, seat: 5 },
    { row: 3, seat: 8 },
    { row: 4, seat: 12 },
    { row: 5, seat: 15 },
  ];

  const vipSeats = [
    { row: 1, seat: 6 },
    { row: 1, seat: 7 },
    { row: 2, seat: 6 },
    { row: 2, seat: 7 },
    { row: 3, seat: 6 },
    { row: 3, seat: 7 },
  ];

  const handleSeatSelect = (row: number, seat: number) => {
    const seatKey = { row, seat };
    const isSelected = selectedSeats.some(
      (s) => s.row === row && s.seat === seat
    );

    if (isSelected) {
      setSelectedSeats(
        selectedSeats.filter((s) => !(s.row === row && s.seat === seat))
      );
    } else {
      setSelectedSeats([...selectedSeats, seatKey]);
    }
  };

  const handleUnselectSeat = (row: number, seat: number) => {
    setSelectedSeats(
      selectedSeats.filter((s) => !(s.row === row && s.seat === seat))
    );
  };

  const calculateTotalPrice = () => {
    let total = 0;
    selectedSeats.forEach((seat) => {
      const isVip = vipSeats.some(
        (vs) => vs.row === seat.row && vs.seat === seat.seat
      );
      total += isVip ? 100 : 50; // VIP seats cost more
    });
    return total;
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft fill="#000000" />
        </TouchableOpacity>
        <Text className="text-lg font-poppins-semibold text-gray-900">
          Screen
        </Text>
        <View className="w-6" />
      </View>

      <ScrollView className="flex-1">
        {/* Seat Selection */}
        <View className="px-6 py-6">
          <Text className="text-lg font-poppins-semibold text-gray-900 mb-4">
            Select Seats
          </Text>

          {/* Scrollable Seat Container */}
          <View
            className="relative bg-gray-100 rounded-lg"
            style={{ minHeight: 440 }}
          >
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ padding: 20 }}
            >
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ padding: 20 }}
              >
                <View style={{ transform: [{ scale }] }}>
                  <SeatGrid
                    onSeatSelect={handleSeatSelect}
                    selectedSeats={selectedSeats}
                    unavailableSeats={unavailableSeats}
                    vipSeats={vipSeats}
                  />
                </View>
              </ScrollView>
            </ScrollView>

            {/* Zoom Controls - Bottom Right */}
            <View className="absolute bottom-4 right-4 flex-row gap-2">
              <TouchableOpacity
                onPress={() => setScale(Math.max(0.5, scale - 0.1))}
                className="bg-white rounded-full w-10 h-10 items-center justify-center shadow-lg"
              >
                <Text className="font-poppins-bold text-lg">-</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setScale(Math.min(2, scale + 0.1))}
                className="bg-white rounded-full w-10 h-10 items-center justify-center shadow-lg"
              >
                <Text className="font-poppins-bold text-lg">+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Selected Seats Display */}
          {selectedSeats.length > 0 && (
            <View className="mt-4">
              <Text className="text-base font-poppins-medium text-gray-700 mb-3">
                Selected Seats ({selectedSeats.length})
              </Text>
              <View className="flex-row flex-wrap gap-2">
                {selectedSeats.map((seat, index) => (
                  <View
                    key={index}
                    className="flex-row items-center bg-primary-blue rounded-lg px-3 py-2"
                  >
                    <Text className="text-white font-poppins text-sm mr-2">
                      Row {seat.row}, Seat {seat.seat}
                    </Text>
                    <TouchableOpacity
                      onPress={() => handleUnselectSeat(seat.row, seat.seat)}
                    >
                      <Text className="text-white font-poppins-bold">×</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>

        {/* Bottom Buttons */}
        <View className="px-6 py-6 bg-white border-t border-gray-200">
          <View className="flex-row gap-4">
            <View className="flex-1 bg-gray-100 py-4 px-6 rounded-lg">
              <Text className="text-center font-poppins-semibold text-gray-900">
                Total: ${calculateTotalPrice()}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => router.push("/")}
              className="flex-1 bg-primary-blue py-4 px-6 rounded-lg"
            >
              <Text className="text-white font-poppins-semibold text-center">
                Proceed to Pay
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SeatSelection;
