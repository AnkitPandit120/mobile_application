import { ActivityIndicator, AppState, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import ChatItem from "../components/ChatItem";
import initialChats from "../data/chats.json";
import { chatServerUrl } from "../chatServer";
import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";

const ChatList = ({ navigation }) => {
  const [chats, setChats] = useState(initialChats);
  const [loadState, setLoadState] = useState(chatServerUrl ? "loading" : "ready");

  useFocusEffect(useCallback(() => {
    if (!chatServerUrl) return;

    let controller;
    function refresh() {
      controller?.abort();
      const request = new AbortController();
      controller = request;
      setLoadState("loading");
      fetch(`${chatServerUrl}/chats`, { signal: request.signal })
        .then((response) => {
          if (!response.ok) throw new Error("Unable to load chats");
          return response.json();
        })
        .then((result) => {
          if (!request.signal.aborted) {
            setChats(result.map((chat) => ({ ...chat, messages: chat.messages ?? [] })));
            setLoadState("ready");
          }
        })
        .catch(() => {
          if (!request.signal.aborted) setLoadState("offline");
        });
    }

    refresh();
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") refresh();
    });

    return () => {
      subscription.remove();
      controller?.abort();
    };
  }, []));

  const openChat = (chat) => {
    setChats((current) =>
      current.map((item) => (item.id === chat.id ? { ...item, unreadCount: 0 } : item)),
    );
    if (chatServerUrl) {
      fetch(`${chatServerUrl}/chats/${chat.id}/read`, { method: "POST" }).catch(() => {});
    }
    navigation.navigate("Single Chat", { chat });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Chats</Text>
      {loadState === "loading" && <ActivityIndicator accessibilityLabel="Loading conversations" />}
      {loadState !== "ready" && (
        <Text accessibilityLiveRegion="polite" style={styles.status}>
          {loadState === "loading" ? "Loading conversations…" : "Server unavailable. Showing sample chats."}
        </Text>
      )}
      <FlatList
        windowSize={4}
        data={chats}
        renderItem={({ item }) => {
          return (
            <Pressable onPress={() => openChat(item)}>
              <ChatItem chat={item} />
            </Pressable>
          );
        }}
        keyExtractor={(item) => String(item.id)}
      />
    </View>

    //   {/* {chats.map((el) => {
    //     console.log("Rendering...");
    //     return <Text>{el.name}</Text>;
    //   })} */}
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  status: { paddingHorizontal: 20, paddingBottom: 12, color: "#46535f" },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    padding: 20,
    color: "#111827",
  },
});

export default ChatList;
