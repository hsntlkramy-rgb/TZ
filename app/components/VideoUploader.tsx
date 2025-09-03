import React, { useState } from "react";
import { View, Button, Alert, ActivityIndicator } from "react-native";
import * as ImagePicker from "expo-image-picker";

const FIREBASE_STORAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/trendall-614ff.appspot.com/o/test-video.mp4?uploadType=media";
// Optional: Add your Firebase token if needed for authentication
const FIREBASE_TOKEN = ""; // e.g., '&token=YOUR_FIREBASE_TOKEN'

export default function VideoUploader() {
  const [uploading, setUploading] = useState(false);

  const pickVideo = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: [ImagePicker.MediaType.Video],
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      uploadVideo(result.assets[0].uri);
    }
  };

  const uploadVideo = async (uri: string) => {
    try {
      setUploading(true);
      const response = await fetch(uri);
      const blob = await response.blob();

      const uploadUrl = FIREBASE_STORAGE_URL + FIREBASE_TOKEN;

      const uploadResponse = await fetch(uploadUrl, {
        method: "POST",
        headers: {
          "Content-Type": "video/mp4",
        },
        body: blob,
      });

      if (uploadResponse.ok) {
        Alert.alert("Success", "Video uploaded successfully!");
        console.log("Upload success:", await uploadResponse.json());
      } else {
        const errorText = await uploadResponse.text();
        Alert.alert("Error", "Failed to upload video: " + errorText);
        console.log("Upload error:", errorText);
      }
    } catch (error: any) {
      Alert.alert("Error", "Failed to upload video: " + error.message);
      console.log("Upload error:", error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button
        title="Pick and Upload Video"
        onPress={pickVideo}
        disabled={uploading}
      />
      {uploading && (
        <ActivityIndicator size="large" style={{ marginTop: 20 }} />
      )}
    </View>
  );
}
