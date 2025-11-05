"use client";

import { useState } from "react";

export default function PostListItem({ initialPosts }) {
  const [posts, setPosts] = useState(initialPosts);

  const refresh = async () => {
    setLoading(true);
    const res = await fetch("http://localhost:4000/posts");
    const data = await res.json();
    setPosts(data);
    setLoading(false);
  };
  const [count, setCount] = useState(0);


  const handleClick = () => {
    setCount(c => {
      const newValue = c + 1;
      console.log("🧮 Count clicked:", newValue);
      return newValue;
    });
  };

  return (
    <section style={{ padding: 16, border: '1px solid #eee', borderRadius: 12, marginBottom: 16 }}>
      <h2 style={{ fontSize: 20 }}>📝 Posts by aun</h2> 
      <button onClick={handleClick}>
        Count: {count}
      </button>
      <ul>
        {posts.map(p => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </section>
  );
}
