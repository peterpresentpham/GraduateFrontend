import { initializeApp } from 'firebase/app';
import { getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage';
import { firebase } from '../config';

const storage = getStorage(initializeApp(firebase));

/** Upload a picture and return its public address. */
export async function uploadPicture(file: File): Promise<string> {
  const target = ref(storage, `users/${crypto.randomUUID()}`);
  await uploadBytes(target, file, { contentType: file.type });
  return getDownloadURL(target);
}
