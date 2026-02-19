import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Sample mock data for category filtering
// In a real app, this would come from an API or shared state
const CATEGORY_NEWS = [
  {
    id: "101",
    title: "New Innovations in Green Energy Technology",
    category: "Technology",
    time: "1h ago",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "102",
    title: "Silicon Valley Giants Report Record Earnings",
    category: "Business",
    time: "3h ago",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "103",
    title: "Championship Finals: Highlights and Analysis of the World Cup",
    category: "Sports",
    time: "5h ago",
    image:
      "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "104",
    title: "The Impact of New Global Trade Policies",
    category: "World",
    time: "2h ago",
    image:
      "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "105",
    title: "Advancements in Robotic Surgery: A New Era",
    category: "Health",
    time: "6h ago",
    image:
      "https://images.unsplash.com/photo-1530210124550-912dc1381cb8?auto=format&fit=crop&w=800&q=80",
  },
];

export default function CategoryScreen() {
  const { name } = useLocalSearchParams();
  const router = useRouter();

  // Filter news based on category name (case-insensitive or exact match depending on data)
  const filteredNews =
    name === "All"
      ? CATEGORY_NEWS
      : CATEGORY_NEWS.filter(
          (item) =>
            item.category.toLowerCase() === name.toString().toLowerCase(),
        );

  const renderItem = ({ item }: { item: (typeof CATEGORY_NEWS)[0] }) => (
    <TouchableOpacity
      activeOpacity={0.9}
     className="flex-row bg-white rounded-[15px] p-3 mb-3.75 items-center shadow-md shadow-black/5 elevation-3">
      <Image
        source={{ uri: item.image }}
        className="w-22.5 h-22.5 rounded-xl mr-3.75"
      />
      <View className="flex-1">
        <Text className="text-xs text-[#1282A2] font-extrabold mb-1.25 uppercase">
          {item.category}
        </Text>
        <Text
          className="text-base font-bold text-[#0A1128] mb-1.25 leading-5.5"
          numberOfLines={2}
        >
          {item.title}
        </Text>
        <Text className="text-xs text-[#6C757D]">{item.time}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View className="flex-row items-center px-5 py-3.75 border-b border-[#E9ECEF]">
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => router.back()}
          className="w-10 h-10 rounded-full bg-[#F1F3F5] justify-center items-center mr-4"
        >
          <Ionicons name="arrow-back" size={24} color="#0A1128" />
        </TouchableOpacity>
        <Text className="text-[24px] font-black text-[#0A1128] flex-1">
          {name}
        </Text>
      </View>

      <FlatList
        data={filteredNews}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 20 }}
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center mt-20">
            <Ionicons name="newspaper-outline" size={64} color="#DEE2E6" />
            <Text className="text-lg font-bold text-[#ADB5BD] mt-4">
              No news found for this category
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
