import { router, Tabs } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
import HomeIcon from "../../assets/icons/HomeIcon";
import MediaLibraryIcon from "../../assets/icons/MediaLibraryIcon";
import MenuIcon from "../../assets/icons/MenuIcon";
import WatchIcon from "../../assets/icons/WatchIcon";
import SearchBarHeader from "../../components/SearchBarHeader";

const TabBarIcon = ({
  icon,
  focused,
  title,
}: {
  icon: React.ReactNode;
  focused: boolean;
  title: string;
}) => {
  return (
    <View className="items-center justify-center flex-col gap-2 w-16 h-fit">
      {icon}
      <Text
        className={`text-[0.625rem] whitespace-nowrap ${focused ? "text-white" : "text-primary-gray"}`}
      >
        {title}
      </Text>
    </View>
  );
};

const _Layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          paddingVertical: 0,
          paddingHorizontal: 0,
          marginTop: 17,
        },
        tabBarStyle: {
          backgroundColor: "#2E2739",
          borderWidth: 2,
          height: 75,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 27,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: true,
          header: () => (
            <SearchBarHeader
              title="Home"
              onPress={() => router.push("/search")}
            />
          ),
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              icon={<HomeIcon active={focused} />}
              focused={focused}
              title="Dashboard"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="watch"
        options={{
          title: "Watch",
          headerShown: false,

          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              icon={<WatchIcon active={focused} />}
              focused={focused}
              title="Watch"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              icon={<MediaLibraryIcon active={focused} />}
              focused={focused}
              title="Media Library"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="more"
        options={{
          title: "More",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              icon={<MenuIcon active={focused} />}
              focused={focused}
              title="More"
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default _Layout;
