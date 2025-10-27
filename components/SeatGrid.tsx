import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import SeatIcon from "../assets/icons/SeatIcon";

interface SeatGridProps {
  onSeatSelect?: (row: number, seat: number) => void;
  selectedSeats?: { row: number; seat: number }[];
  unavailableSeats?: { row: number; seat: number }[];
  vipSeats?: { row: number; seat: number }[];
}

const SeatGrid: React.FC<SeatGridProps> = ({
  onSeatSelect,
  selectedSeats = [],
  unavailableSeats = [],
  vipSeats = [],
}) => {
  const rows = 10;
  const leftColumns = 5;
  const middleColumns = 14;
  const rightColumns = 5;

  const getSeatColor = (row: number, seat: number) => {
    const seatKey = { row, seat };

    // Check if seat is unavailable
    if (unavailableSeats.some((s) => s.row === row && s.seat === seat)) {
      return "#A6A6A6"; // Not Available
    }

    // Check if seat is VIP
    if (vipSeats.some((s) => s.row === row && s.seat === seat)) {
      return "#564CA3"; // VIP
    }

    // Check if seat is selected
    if (selectedSeats.some((s) => s.row === row && s.seat === seat)) {
      return "#CD9D0F"; // Selected
    }

    return "#61C3F2"; // Regular
  };

  const isSeatAvailable = (row: number, seat: number) => {
    return !unavailableSeats.some((s) => s.row === row && s.seat === seat);
  };

  const renderSeat = (row: number, seat: number) => {
    const color = getSeatColor(row, seat);
    const available = isSeatAvailable(row, seat);

    return (
      <TouchableOpacity
        key={`${row}-${seat}`}
        className="m-1"
        onPress={() => available && onSeatSelect?.(row, seat)}
        disabled={!available}
      >
        <SeatIcon fill={color} width={16} height={16} />
      </TouchableOpacity>
    );
  };

  const renderRow = (rowNumber: number) => {
    const seats = [];

    // Left section (5 columns)
    for (let seat = 1; seat <= leftColumns; seat++) {
      // Skip first 2 seats in first row
      if (rowNumber === 1 && seat <= 2) {
        seats.push(<View key={`empty-left-${seat}`} className="m-1 w-4 h-4" />);
      } else {
        seats.push(renderSeat(rowNumber, seat));
      }
    }

    // Middle gap
    seats.push(<View key={`gap-left-${rowNumber}`} className="w-8" />);

    // Middle section (14 columns)
    for (
      let seat = leftColumns + 1;
      seat <= leftColumns + middleColumns;
      seat++
    ) {
      seats.push(renderSeat(rowNumber, seat));
    }

    // Right gap
    seats.push(<View key={`gap-right-${rowNumber}`} className="w-8" />);

    // Right section (5 columns)
    for (
      let seat = leftColumns + middleColumns + 1;
      seat <= leftColumns + middleColumns + rightColumns;
      seat++
    ) {
      // Skip last 2 seats in first row
      if (rowNumber === 1 && seat > leftColumns + middleColumns + 2) {
        seats.push(
          <View key={`empty-right-${seat}`} className="m-1 w-4 h-4" />
        );
      } else {
        seats.push(renderSeat(rowNumber, seat));
      }
    }

    return (
      <View
        key={rowNumber}
        className="flex-row items-center justify-center mb-2"
      >
        <Text className="text-xs text-gray-500 mr-2 font-poppins">
          {rowNumber}
        </Text>
        {seats}
      </View>
    );
  };

  return (
    <View className="items-center mt-0">
      {/* Screen */}
      <Screen />
      {/* Seat Grid */}
      <View className="">
        {Array.from({ length: rows }, (_, index) => renderRow(index + 1))}
      </View>
    </View>
  );
};

export default SeatGrid;

function Screen() {
  return (
    <View className="mb-6 -mt-32">
      <View className="mb-6">
        <Image
          source={require("../assets/images/screen.png")}
          className="min-w-[80vw] h-20  mb-2"
        />
        <Text className="text-center text-sm font-poppins-medium text-primary-gray mb-8 -mt-16">
          SCREEN
        </Text>
      </View>
    </View>
  );
}
