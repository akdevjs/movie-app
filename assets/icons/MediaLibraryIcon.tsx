import Svg, { Path, Rect } from "react-native-svg";

const MediaLibraryIcon = ({ active }: { active: boolean }) => {
  return (
    <Svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <Rect
        y="3.47369"
        width="18"
        height="14.5263"
        rx="0.947368"
        fill={active ? "#FFFFFF" : "#827D88"}
      />
      <Path
        d="M16.1053 1.57895C16.6105 1.57895 16.7368 2.10526 16.7368 2.36842H0.947357C0.947357 1.73684 1.36841 1.57895 1.57894 1.57895H16.1053Z"
        fill={active ? "#FFFFFF" : "#827D88"}
      />
      <Path
        d="M15.2463 0C15.6808 0 15.7895 0.421053 15.7895 0.631579H2.21051C2.21051 0.126316 2.57262 0 2.75367 0H15.2463Z"
        fill={active ? "#FFFFFF" : "#827D88"}
      />
    </Svg>
  );
};

export default MediaLibraryIcon;
