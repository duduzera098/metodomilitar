import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "./firebase";

export const updateUserProgress = async (userId: string, moduleId: string, completed: boolean) => {
  const userProgressRef = doc(db, 'userProgress', userId);
  try {
    await setDoc(userProgressRef, {
      [moduleId]: completed
    }, { merge: true });
    console.log("User progress updated successfully!");
  } catch (error) {
    console.error("Error updating user progress: ", error);
    throw error;
  }
};

export const getUserProgress = async (userId: string) => {
  const userProgressRef = doc(db, 'userProgress', userId);
  const docSnap = await getDoc(userProgressRef);

  if (docSnap.exists()) {
    return docSnap.data();
  } else {
    return {};
  }
};
