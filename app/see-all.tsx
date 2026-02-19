import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  FlatList,
  Image,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";


const ALL_NEWS = [
  {
    id: "1",
    title: "The Future of Tech: A Connected Reality featured 1",
    category: "Technology",
    time: "2h ago",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "2",
    title: "Global Markets See Unprecedented Growth in Q4",
    category: "Business",
    time: "4h ago",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "3",
    title: "Entertainment news featured in all news available",
    category: "Entertainment",
    time: "8h ago",
    image:
      "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "4",
    title: "Stadium Grand Opening Sparks Local Excitement",
    category: "Sports",
    time: "5h ago",
    image:
      "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "5",
    title: "New Sustainable Energy Policy Announced",
    category: "Politics",
    time: "6h ago",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "6",
    title: "AI Breakthrough: Scientists Discover New Protein Folds",
    category: "Science",
    time: "8h ago",
    image:
      "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=800&q=80",
  },
];

export default function SeeAllScreen() {
  const router = useRouter();
  const { top } = useSafeAreaInsets();

  const renderItem = ({ item }: { item: (typeof ALL_NEWS)[0] }) => (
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
    <View className="flex-1 bg-white"
     style={{ paddingTop: top + 5 }}>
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
          All Stories
        </Text>
      </View>

      <FlatList
        data={ALL_NEWS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 20 }}
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center mt-20">
            <Ionicons name="newspaper-outline" size={64} color="#DEE2E6" />
            <Text className="text-lg font-bold text-[#ADB5BD] mt-4">
              No news found
            </Text>
          </View>
        }
        ListFooterComponent={<View className="h-10" />}
      />
      
    </View>
    
  );
}
