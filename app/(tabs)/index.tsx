import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  Dimensions,
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const FEATURED_NEWS = [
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
];

const LATEST_NEWS = [
  {
    id: "3",
    title: "Stadium Grand Opening Sparks Local Excitement",
    category: "Sports",
    time: "5h ago",
    image:
      "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "4",
    title: "New Sustainable Energy Policy Announced",
    category: "Politics",
    time: "6h ago",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "5",
    title: "AI Breakthrough: Scientists Discover New Protein Folds",
    category: "Science",
    time: "8h ago",
    image:
      "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=800&q=80",
  },
];

const CATEGORIES = [
  "All",
  "Technology",
  "Business",
  "Sports",
  "World",
  "Health",
  "Travel",
  "Entertainment",
];

export default function Index() {
  const router = useRouter();
   const { top } = useSafeAreaInsets();


  return (
    <View className="flex-1 bg-white pt-5"
     style={{ paddingTop: top +5}}>
      <View className="flex-1 bg-[#F8F9FA]">
        <StatusBar barStyle="dark-content" />

        {/* Header */}
        <View className="flex-row justify-between items-center px-5 py-3.75 bg-white">
          <View>
            <Text className="text-[28px] font-black text-[#0A1128] -tracking-[1px]">
              FlashFeed
            </Text>
            <Text className="text-sm text-[#6C757D] -mt-0.5">
              Catch up on what you missed
            </Text>
          </View>
          <View className="flex-row items-center">
            <TouchableOpacity className="w-10 h-10 rounded-full bg-[#F1F3F5] justify-center items-center mr-2.5">
              <Ionicons name="search-outline" size={24} color="#0A1128" />
            </TouchableOpacity>
            <TouchableOpacity className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#1282A2]">
              <Image
                source={{ uri: "" }}
                className="w-full h-full"
              />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Categories */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="py-3.75 "
            contentContainerStyle={{ paddingHorizontal: 15 }}
          >
            {CATEGORIES.map((cat, index) => (
              <TouchableOpacity
                key={cat}
                activeOpacity={0.9}
                onPress={() => router.push(`/category/${cat}`)}
                className={`px-5 py-2.5 rounded-full mx-1.25 border border-[#E9ECEF] shadow-sm shadow-black/5 elevation-2 ${
                  index === 0 ? "bg-[#0A1128] border-[#0A1128]" : "bg-white"
                }`}
              >
                <Text
                  className={`text-sm font-semibold ${
                    index === 0 ? "text-white" : "text-[#6C757D]"
                  }`}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Featured Section Header */}
          <View className="flex-row justify-between items-center px-5 mt-2.5 mb-3.75">
            <Text className="text-xl font-extrabold text-[#0A1128]">
              Featured Stories
            </Text>
            <TouchableOpacity
              activeOpacity={0.9}
             onPress={() => router.push("/see-all")}>
              <Text className="text-sm text-[#1282A2] font-semibold">
                See All
              </Text>
            </TouchableOpacity>
          </View>

          {/* Featured Carousel */}
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 20, paddingBottom: 10 }}
          >
            {FEATURED_NEWS.map((item) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.9}
                className="mr-5 rounded-[20px] overflow-hidden relative shadow-lg shadow-black/15 elevation-8"
                style={{ width: width - 40, height: 250 }}
              >
                <Image
                  source={{ uri: item.image }}
                  className="w-full h-full"
                  resizeMode="cover"
                />
                <View className="absolute bottom-0 left-0 right-0 p-5 bg-black/40 h-1/2 justify-end">
                  <View className="bg-[#1282A2] px-2.5 py-1 rounded-[5px] self-start mb-3">
                    <Text className="text-white text-[10px] font-black uppercase">
                      {item.category}
                    </Text>
                  </View>
                  <Text className="text-white text-[22px] font-extrabold mb-1.25">
                    {item.title}
                  </Text>
                  <Text className="text-white/70 text-xs">
                    {item.time} • News
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Latest News Section Header */}
          <View className="flex-row justify-between items-center px-5 mt-2.5 mb-3.75">
            <Text className="text-xl font-extrabold text-[#0A1128]">
              Latest News
            </Text>
            <TouchableOpacity 
              activeOpacity={0.9}
              onPress={() => router.push("/see-all")}>
              <Text className="text-sm text-[#1282A2] font-semibold">
                See All
              </Text>
            </TouchableOpacity>
          </View>

          {/* Latest News List */}
          <View className="px-5">
            {LATEST_NEWS.map((item) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.9}
                className="flex-row bg-white rounded-[15px] p-3 mb-3.75 items-center shadow-md shadow-black/5 elevation-3"
              >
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
            ))}
          </View>

          <View className="h-24" />
        </ScrollView>
      </View>
    </View>
  );
}
