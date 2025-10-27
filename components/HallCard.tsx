import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import SeatGrid from "./SeatGrid";

interface HallCardProps {
  time: string;
  hallName: string;
  priceRange: string;
  isSelected?: boolean;
  onPress?: () => void;
}

const HallCard: React.FC<HallCardProps> = ({
  time,
  hallName,
  priceRange,
  isSelected = false,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={{ width: 249 }}>
      <View className="p-4">
        <View className="flex-row gap-2 items-center">
          <Text className="text-sm font-poppins-semibold text-gray-900 mb-1">
            {time}
          </Text>
          <Text className="text-sm font-poppins text-gray-600 mb-2">
            {hallName}
          </Text>
        </View>

        <View
          className={`relative h-[9.0625rem] items-center pt-4 bg-white  mr-4 rounded-lg overflow-hidden border border-primary-blue"  bg-white${isSelected ? "border-2 border-primary-blue" : "border border-primary-blue "}`}
        >
          {isSelected && (
            <View className="absolute top-2 right-2">
              <View className="w-6 h-6 bg-primary-blue rounded-full items-center justify-center">
                <Text className="text-white text-xs font-poppins-bold">✓</Text>
              </View>
            </View>
          )}
          <View
            className=" h-[6.15rem]"
            style={{ transform: [{ scale: 0.25 }] }}
          >
            <SeatGrid />
          </View>
        </View>
        <Text className="text-sm font-poppins text-gray-500 mt-2.5">
          {priceRange}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default HallCard;
