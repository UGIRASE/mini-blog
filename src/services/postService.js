
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  query,
  orderBy,
  serverTimestamp,
  doc,
  updateDoc,
  deleteDoc
} from "firebase/firestore";

import { db } from "./firebase";

// CREATE: Add a new post
export const createPost = async (postData) => {
  const docRef = await addDoc(collection(db, "posts"), {
    ...postData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });

  return docRef;
};

// READ: Get all posts
export const getPosts = async () => {
  const postsQuery = query(
    collection(db, "posts"),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(postsQuery);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data()
  }));
};

// READ: Get one post
export const getPost = async (postId) => {
  const postRef = doc(db, "posts", postId);
  const snapshot = await getDoc(postRef);

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...snapshot.data()
  };
};

// UPDATE: Edit a post
export const updatePost = async (postId, updatedData) => {
  const postRef = doc(db, "posts", postId);

  return await updateDoc(postRef, {
    ...updatedData,
    updatedAt: serverTimestamp()
  });
};

// DELETE: Remove a post
export const deletePost = async (postId) => {
  const postRef = doc(db, "posts", postId);

  return await deleteDoc(postRef);
};
