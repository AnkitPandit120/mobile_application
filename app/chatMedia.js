import { File, Paths } from "expo-file-system";
import * as ImagePicker from "expo-image-picker";

export async function choosePhoto(camera) {
  const permission = camera
    ? await ImagePicker.requestCameraPermissionsAsync()
    : await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted && permission.accessPrivileges !== "limited") {
    throw new Error("Photo access is unavailable. Check the app permissions in Settings.");
  }

  const options = { mediaTypes: ["images"], quality: 0.8 };
  const result = camera
    ? await ImagePicker.launchCameraAsync(options)
    : await ImagePicker.launchImageLibraryAsync(options);
  return result.canceled ? null : result.assets[0].uri;
}

export function savePhoto(uri) {
  const source = new File(uri);
  const target = new File(Paths.document, `photo-${Date.now()}${source.extension || ".jpg"}`);
  source.copy(target);
  return target;
}
