"use client"; // Required in Next.js App Router

import { useEffect, useState } from "react";
import { db } from "./firebaseConfig";
import { collection, addDoc, getDocs } from "firebase/firestore";

export default function () {
  const [users, setUsers] = useState([]);

  // Add new user
  async function addUser() {
    await addDoc(collection(db, "users"), {
      name: "Xia",
      age: 22,
      createdAt: new Date(),
    });
    fetchUsers(); // refresh after adding
  }

  // Fetch users
  async function fetchUsers() {
    const querySnapshot = await getDocs(collection(db, "users"));
    setUsers(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-xl font-bold">Users</h1>

      <button onClick={addUser} className="bg-blue-500 text-white px-4 py-2 rounded mt-4">
        Add User
      </button>

      <ul className="mt-4">
        {users.map(user => (
          <li key={user.id}>
            {user.name} – {user.age}
          </li>
        ))}
      </ul>
    </main>
  );
}
