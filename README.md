# Mobile Application

An Expo and React Native chat demo. Browse sample conversations, open a chat, and compose messages on your device.

Run `npm ci` and `npm start` from the `app` directory to start Expo.

## Run on a phone

1. Install Node.js 20 or newer, run `npm ci` in `app/`, then run `npm start`.
2. Connect the phone and computer to the same Wi-Fi. Scan the Expo QR code with a compatible Expo Go client or use an Android development build.
3. With no server URL configured, open a sample chat and send a message. Messages you add in this mode are saved on the device and restored when you reopen the conversation.

## Try live chat

The optional server lives in the [original project](https://github.com/onlyaditya/Mobile_app_dev/tree/main/chat-server). In that separate checkout, run `npm ci` and `npm start` from `chat-server/`. Copy the HTTP address the server prints for your phone, including its port.

Create `app/.env.local` in this project with the following line, replacing the example IP with your computer's LAN IP.

```dotenv
EXPO_PUBLIC_CHAT_SERVER_URL=http://192.168.1.7:3001
```

Restart Expo after changing the URL. From the phone's browser, open the server URL with `/chats` appended to check that the phone can reach it. The app uses HTTP for history and WebSockets for live messages and typing indicators. Try sending a message in a chat to see the demo server's automatic reply.

## Install the Android APK

Open the supplied APK on your Android phone and follow Android's installation prompt. With USB debugging enabled, you can also run `adb install -r mobile_application.apk`. The standalone APK opens without Expo Go.

Check the chat flow by opening a sample conversation, sending a message, and reopening that conversation after restarting the app. Use **Camera** or **Gallery** to preview and save a photo to the sample chat. Photo attachments stay on that device. To try a notification, tap **Remind me**, leave the chat, and tap the reminder when it arrives. The app should reopen that conversation.

For live chat, build the app with the server URL configured and keep the phone and server on the same network. Use a demo server you control. This local setup uses cleartext HTTP and WebSockets.
