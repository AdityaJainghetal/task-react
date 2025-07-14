import axios from "axios";
import React, { useEffect, useState } from "react";

const Home = () => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  const fetchComments = async () => {
    try {
      const res = await axios.get("http://localhost:3000/comments");
      setComments(res.data);
    } catch (error) {
      console.error("Error fetching comments:", error);
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    try {
      await axios.post("http://localhost:3000/comments", {
        text: newComment,
        likes: 0,
      });
      setNewComment("");
      fetchComments();
    } catch (error) {
      console.error("Error adding comment:", error);
    }
  };

  const handleLike = async (id, currentLikes) => {
    try {
      await axios.patch(`http://localhost:3000/comments/${id}`, {
        likes: currentLikes + 1,
      });
      fetchComments();
    } catch (error) {
      console.error("Error liking comment:", error);
    }
  };

  const handleDislike = async (id, currentLikes) => {
    try {
      await axios.patch(`http://localhost:3000/comments/${id}`, {
        likes: currentLikes > 0 ? currentLikes - 1 : 0,
      });
      fetchComments();
    } catch (error) {
      console.error("Error disliking comment:", error);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", padding: "10px" }}>
      <h2 style={{ fontSize: "24px", marginBottom: "10px" }}>Comments</h2>

      <div style={{ marginBottom: "20px" }}>
        <textarea
          style={{
            width: "100%",
            height: "80px",
            padding: "10px",
            fontSize: "14px",
          }}
          placeholder="Write a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <br />
        <button
          onClick={handleAddComment}
          style={{
            marginTop: "10px",
            padding: "8px 16px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Save
        </button>
      </div>

      {comments.map((comment) => (
        <div
          key={comment.id}
          style={{
            backgroundColor: "aliceblue",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ flex: 1 }}>{comment.text}</span>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button onClick={() => handleLike(comment.id, comment.likes)}>
              Like
            </button>
            <span style={{ backgroundColor: "aqua", padding: "2px 8px" }}>
              {comment.likes}
            </span>
            <button onClick={() => handleDislike(comment.id, comment.likes)}>
              Dislike
            </button>
          </div>
        </div>
      ))}
      
    </div>
  );
};

export default Home;
