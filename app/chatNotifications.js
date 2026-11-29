import { AppState, Platform } from "react-native";
import * as Notifications from "expo-notifications";

export function configureChatAlerts(getActiveChatId) {
  Notifications.setNotificationHandler({
    handleNotification: async (notification) => {
      const chatId = notification.request.content.data?.chat?.id;
      const show = AppState.currentState !== "active" || chatId !== getActiveChatId();
      return { shouldShowBanner: show, shouldShowList: show, shouldPlaySound: show, shouldSetBadge: false };
    },
  });
}

export async function scheduleChatReminder(chat) {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("chat-reminders", {
      name: "Chat reminders",
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  const permission = current.granted ? current : await Notifications.requestPermissionsAsync();
  if (!permission.granted) throw new Error("Allow notifications in Settings to set a reminder.");

  const pending = await Notifications.getAllScheduledNotificationsAsync();
  for (const notification of pending) {
    if (notification.content.data?.chat?.id === chat.id) {
      await Notifications.cancelScheduledNotificationAsync(notification.identifier);
    }
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Chat reminder",
      body: `Return to your conversation with ${chat.name}.`,
      data: { chat: { id: chat.id, name: chat.name, avatar: chat.avatar } },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 20,
      channelId: "chat-reminders",
    },
  });
}
