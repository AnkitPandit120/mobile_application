import { useEffect } from "react";
import * as Notifications from "expo-notifications";
import { configureChatAlerts } from "./chatNotifications";
import { SafeAreaProvider } from "react-native-safe-area-context";
import ChatList from "./screens/ChatList";
import IndividualChat from "./screens/IndividualChat";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createNavigationContainerRef, NavigationContainer } from "@react-navigation/native";

const Stack = createNativeStackNavigator();

const navigation = createNavigationContainerRef();

configureChatAlerts(() => navigation.getCurrentRoute()?.params?.chat?.id);

function openReminder(response) {
  const chat = response?.notification.request.content.data?.chat;
  if (chat?.id == null || !navigation.isReady()) return;
  navigation.navigate("Single Chat", { chat });
  Notifications.clearLastNotificationResponse();
}

export default function App() {
  useEffect(() => {
    const subscription = Notifications.addNotificationResponseReceivedListener(openReminder);
    return () => subscription.remove();
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer ref={navigation} onReady={() => openReminder(Notifications.getLastNotificationResponse())}>
        <Stack.Navigator>
          <Stack.Screen name="Chat List" component={ChatList} />
          <Stack.Screen name="Single Chat" component={IndividualChat} getId={({ params }) => String(params.chat.id)} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
