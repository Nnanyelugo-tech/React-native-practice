import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";


const CATEGORIES = [
  { name: "Technology", icon: "hardware-chip-outline", color: "#1282A2" },
  { name: "Business", icon: "business-outline", color: "#1282A2" },
  { name: "Sports", icon: "football-outline", color: "#006494" },
  { name: "Entertainment", icon: "film-outline", color: "#051923" },
  { name: "Science", icon: "flask-outline", color: "#1282A2" },
  { name: "Health", icon: "medkit-outline", color: "#003554" },
  { name: "World", icon: "globe-outline", color: "#006494" },
  { name: "Travel", icon: "airplane-outline", color: "#051923" },
];

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-[#F8F9FA]">
      <View className="px-5 py-5 bg-white">
        <Text className="text-[28px] font-black text-[#0A1128] -tracking-[1px] mb-1">
          Explore
        </Text>
        <View className="flex-row items-center bg-[#F1F3F5] rounded-xl px-4 py-2">
          <Ionicons name="search-outline" size={20} color="#6C757D" />
          <TextInput
            placeholder="Search news, topics..."
            className="flex-1 ml-2 text-base text-[#0A1128]"
            placeholderTextColor="#6C757D"
          />
        </View>
      </View>

      <ScrollView className="flex-1 px-5 pt-5">
        <Text className="text-xl font-extrabold text-[#0A1128] mb-4">
          Categories
        </Text>
        <View className="flex-row flex-wrap justify-between">
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.name}
              activeOpacity={0.9}
              onPress={() => router.push(`/category/${cat.name}`)}
              className="w-[48%] bg-white rounded-2xl p-4 mb-4 shadow-sm shadow-black/5 elevation-2 items-center"
            >
              <View
                className="w-12 h-12 rounded-full justify-center items-center mb-3"
                style={{ backgroundColor: `${cat.color}15` }}
              >
                <Ionicons name={cat.icon as any} size={24} color={cat.color} />
              </View>
              <Text className="text-sm font-bold text-[#0A1128]">
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <View className="h-24" />
      </ScrollView>
    </View>
  );
}
