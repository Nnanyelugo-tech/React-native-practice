import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";



export default function BookmarksScreen() {
  const {top} = useSafeAreaInsets();


  return (
    <View className="flex-1 bg-[#F8F9FA]"
    style={{padding:top }}>
      <View className="px-5 py-5 bg-white">
        <Text className="text-[28px] font-black text-[#0A1128] -tracking-[1px]">
          Saved Stories
        </Text>
      </View>

      <View className="flex-1 justify-center items-center px-10">
        <View className="w-20 h-20 bg-[#1282A215] rounded-full justify-center items-center mb-5">
          <Ionicons name="bookmark-outline" size={40} color="#1282A2" />
        </View>
        <Text className="text-xl font-bold text-[#121727] mb-2 text-center">
          No saved stories yet
        </Text>
        <Text className="text-sm text-[#6C757D] text-center leading-5">
          Tap the bookmark icon on any article to save it for later.
        </Text>
      </View>
    </View>
  );
}
