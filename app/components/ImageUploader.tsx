import React, { useState } from "react";
import {
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Text,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { auth } from "../../firebase";

const SERVER_URL = "http://192.168.197.1:3000"; // Using your local IP address

export default function ImageUploader() {
  const [image, setImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pickImage = async () => {
    try {
      // Request permission
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        setError("Sorry, we need camera roll permissions to upload images!");
        return;
      }

      // Pick the image
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: [ImagePicker.MediaType.Image, ImagePicker.MediaType.Video],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        setImage(result.assets[0].uri);
        await uploadImage(result.assets[0].uri);
      }
    } catch (err) {
      setError("Error picking image: " + (err as Error).message);
    }
  };

  const uploadImage = async (uri: string) => {
    try {
      setUploading(true);
      setError(null);

      const user = auth.currentUser;
      if (!user) {
        throw new Error("No user logged in");
      }

      // Create form data
      const formData = new FormData();
      formData.append("image", {
        uri,
        type: "image/jpeg",
        name: "upload.jpg",
      } as any);
      formData.append("userId", user.uid);

      // Upload to server
      const response = await fetch(`${SERVER_URL}/upload-image`, {
        method: "POST",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Upload failed");
      }

      console.log("Upload successful:", result);
    } catch (err) {
      setError("Error uploading image: " + (err as Error).message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.uploadButton}
        onPress={pickImage}
        disabled={uploading}
      >
        {image ? (
          <Image source={{ uri: image }} style={styles.image} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>
              {uploading ? "Uploading..." : "Tap to upload image"}
            </Text>
          </View>
        )}
      </TouchableOpacity>

      {uploading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      )}

      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  uploadButton: {
    width: 200,
    height: 200,
    borderRadius: 100,
    overflow: "hidden",
    backgroundColor: "#f0f0f0",
    marginBottom: 20,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e1e1e1",
  },
  placeholderText: {
    color: "#666",
    textAlign: "center",
    padding: 20,
  },
  loadingContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.7)",
  },
  errorText: {
    color: "red",
    marginTop: 10,
    textAlign: "center",
  },
});
