import React from "react";
import Svg, { Rect } from "react-native-svg";

interface SeatIconProps {
  fill?: string;
  width?: number;
  height?: number;
}

const SeatIcon: React.FC<SeatIconProps> = ({
  fill = "#61C3F2",
  width = 20,
  height = 20,
}) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 20 20" fill="none">
      <Rect
        width="18"
        height="14"
        rx="2"
        x="1"
        y="2"
        fill={fill}
        fillOpacity="0.8"
      />
      <Rect
        width="14"
        height="3"
        rx="1.5"
        x="3"
        y="16"
        fill={fill}
        fillOpacity="0.6"
      />
    </Svg>
  );
};

export default SeatIcon;
