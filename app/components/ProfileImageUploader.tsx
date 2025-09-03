import React, { useState } from "react";
import { View, Button, Image, Alert, ActivityIndicator } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { auth, db } from "../../app-trendall/firebaseConfig";

// ✅ استخدم ngrok أو IP المحلي الصحيح هنا
const BACKEND_URL = "https://0fb8-185-237-228-199.ngrok-free.app/upload";

export default function ProfileImageUploader() {
  const [uploading, setUploading] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: [ImagePicker.MediaType.Image, ImagePicker.MediaType.Video],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
      uploadImage(result.assets[0].uri);
    }
  };

  const uploadImage = async (uri: string) => {
    try {
      setUploading(true);
      const user = auth.currentUser;
      if (!user) {
        Alert.alert(
          "Error",
          "You must be logged in to save your profile image.",
        );
        setUploading(false);
        return;
      }

      const formData = new FormData();
      // ✅ تم تصحيح الاسم من "image" إلى "file"
      formData.append("file", {
        uri,
        name: "profile-pic.jpg",
        type: "image/jpeg",
      } as any);

      const uploadResponse = await fetch(BACKEND_URL, {
        method: "POST",
        body: formData,
        // لا تضف headers يدويًا
      });

      const text = await uploadResponse.text();
      console.log("Upload response:", text);

      try {
        const result = JSON.parse(text);

        if (uploadResponse.ok && result.url) {
          // ✅ احفظ رابط الصورة في Firestore
          await db.collection("users").doc(user.uid).set(
            {
              profileImageUrl: result.url,
            },
            { merge: true },
          );

          Alert.alert("Success", "Profile picture uploaded and URL saved!");
        } else {
          throw new Error(result.error || "Upload failed");
        }
      } catch (parseError: any) {
        console.error("JSON parse error:", parseError.message);
        Alert.alert("Upload failed", "Invalid response from server");
      }
    } catch (error: any) {
      Alert.alert("Error", "Failed to upload image: " + error.message);
      console.log("Upload error:", error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <View style={{ alignItems: "center", marginVertical: 20 }}>
      {imageUri && (
        <Image
          source={{ uri: imageUri }}
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            marginBottom: 10,
          }}
        />
      )}
      <Button
        title="Pick and Upload Profile Picture"
        onPress={pickImage}
        disabled={uploading}
      />
      {uploading && (
        <ActivityIndicator size="large" style={{ marginTop: 20 }} />
      )}
    </View>
  );
}
