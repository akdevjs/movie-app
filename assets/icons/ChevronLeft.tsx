import Svg, { Path } from "react-native-svg";

const ChevronLeft = ({ fill = "#202C43" }: { fill?: string }) => {
  return (
    <Svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <Path d="M18.75 22.5L11.25 15L18.75 7.5" stroke={fill} stroke-width="2" />
    </Svg>
  );
};

export default ChevronLeft;

