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
