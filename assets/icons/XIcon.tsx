import Svg, { Path } from "react-native-svg";

const HomeIcon = ({ active }: { active: boolean }) => {
  return (
    <Svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <Path
        d="M7.5 7.5L22.5 22.5"
        stroke="#202C43"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M7.5 22.5L22.5 7.5"
        stroke="#202C43"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
};

export default HomeIcon;
