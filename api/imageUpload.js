import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';

export async function pickImage() {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    return null;
  }
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    quality: 0.7,
  });
  if (result.canceled) {
    return null;
  }
  return result.assets ? result.assets[0] : null;
}

export async function buildImageFormData(asset, fieldName, extraFields) {
  const formData = new FormData();

  if (Platform.OS === 'web') {
    // On Web, fetch the blob URL to convert it to an actual Blob object
    let fileToUpload = asset.file;
    if (!fileToUpload && asset.uri) {
      try {
        const response = await fetch(asset.uri);
        fileToUpload = await response.blob();
      } catch (e) {
        console.error('Failed to convert URI to blob:', e);
      }
    }
    fileToUpload = fileToUpload || asset;
    formData.append(fieldName, fileToUpload, asset.name || 'upload.jpg');
  } else {
    // Mobile implementation
    const uriParts = asset.uri.split('.');
    const fileType = uriParts[uriParts.length - 1];
    formData.append(fieldName, {
      uri: asset.uri,
      name: `${fieldName}.${fileType}`,
      type: `image/${fileType}`,
    });
  }

  if (extraFields) {
    Object.keys(extraFields).forEach((key) => {
      formData.append(key, extraFields[key]);
    });
  }
  return formData;
}
