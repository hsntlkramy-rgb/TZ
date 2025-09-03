import React from 'react';
import { SafeAreaView } from 'react-native';
import ProfileImageDisplay from '../components/ProfileImageDisplay';
import ProfileImageUploader from '../components/ProfileImageUploader';

const Profile = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ProfileImageDisplay />
      <ProfileImageUploader />
    </SafeAreaView>
  );
};

export default Profile; 