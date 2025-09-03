import React, { useEffect, useState } from 'react';
import { View, Image, ActivityIndicator } from 'react-native';
import { auth, db } from '../../app-trendall/firebase';

export default function ProfileImageDisplay() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileImage = async () => {
      const user = auth.currentUser;
      if (!user) return setLoading(false);
      const docRef = db.collection('users').doc(user.uid);
      const docSnap = await docRef.get();
      if (docSnap.exists) {
        setImageUrl(docSnap.data().profileImageUrl);
      }
      setLoading(false);
    };
    fetchProfileImage();
  }, []);

  if (loading) return <ActivityIndicator />;
  if (!imageUrl) return null;

  return (
    <View style={{ alignItems: 'center', marginVertical: 20 }}>
      <Image
        source={{ uri: imageUrl }}
        style={{ width: 120, height: 120, borderRadius: 60, marginBottom: 10 }}
      />
    </View>
  );
} 