
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  doc,
  deleteDoc,
  updateDoc
} from "firebase/firestore";

import { db } from "./firebase";

// CREATE COMMENT
export const createComment = async (postId, commentData) => {
  const commentsRef = collection(db, "posts", postId, "comments");

  return await addDoc(commentsRef, {
    ...commentData,
    createdAt: serverTimestamp()
  });
};

// GET COMMENTS
export const getComments = async (postId) => {
  const commentsRef = collection(db, "posts", postId, "comments");

  const commentsQuery = query(
    commentsRef,
    orderBy("createdAt", "asc")
  );

  const snapshot = await getDocs(commentsQuery);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data()
  }));
};

// UPDATE COMMENT
export const updateComment = async (postId, commentId, newText) => {
  const commentRef = doc(db, "posts", postId, "comments", commentId);

  return await updateDoc(commentRef, {
    text: newText,
    updatedAt: serverTimestamp()
  });
};

// DELETE COMMENT
export const deleteComment = async (postId, commentId) => {
  const commentRef = doc(db, "posts", postId, "comments", commentId);

  return await deleteDoc(commentRef);
};
