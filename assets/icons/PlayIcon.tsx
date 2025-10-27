import React from "react";
import { Path, Svg } from "react-native-svg";

interface PlayIconProps {
  active?: boolean;
}

const PlayIcon: React.FC<PlayIconProps> = ({ active = false }) => {
  return (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <Path
        d="M8 5V19L19 12L8 5Z"
        fill="#ffffff"
        stroke="none"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default PlayIcon;
