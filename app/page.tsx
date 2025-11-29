"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);

  const postsPerPage = 10;

  const fetchPosts = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data: any[] = await res.json();
      setPosts(data);
    } catch (error) {
      console.log("Failed to fetch", error);
    }
  };
  useEffect(() => {
    fetchPosts();
  }, []);

  const startIndex = (page - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPosts = posts.slice(startIndex, endIndex);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        height: "100%",
        width: "100%",
        padding: "20px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        {currentPosts.length === 0 ? (
          <p>Loading...</p>
        ) : (
          currentPosts.slice(0, 10).map((post) => (
            <div
              key={post?.id}
              style={{
                backgroundColor: "#d3d3d3ca",
                padding: "30px",
                borderRadius: "30px",
              }}
            >
              <h3 style={{ margin: "0px", fontWeight: "700" }}>
                {post?.title}
              </h3>
              <p style={{ margin: "0px", fontSize: "14px", fontWeight: "400" }}>
                {post?.body}
              </p>
            </div>
          ))
        )}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          style={{
            padding: "10px",
            cursor: "pointer",
            background: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "30px",
          }}
        >
          Prev
        </button>
        <span>{page}</span>
        <button
          disabled={endIndex >= posts.length}
          onClick={() => setPage(page + 1)}
          style={{
            padding: "10px",
            cursor: "pointer",
            background: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "30px",
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
