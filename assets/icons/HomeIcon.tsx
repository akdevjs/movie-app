import Svg, { Circle } from "react-native-svg";

const HomeIcon = ({ active }: { active: boolean }) => {
  return (
    <Svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <Circle cx="13" cy="3" r="3" fill={active ? "#FFFFFF" : "#827D88"} />
      <Circle cx="13" cy="13" r="3" fill={active ? "#FFFFFF" : "#827D88"} />
      <Circle cx="3" cy="13" r="3" fill={active ? "#FFFFFF" : "#827D88"} />
      <Circle cx="3" cy="3" r="3" fill={active ? "#FFFFFF" : "#827D88"} />
    </Svg>
  );
};

export default HomeIcon;
