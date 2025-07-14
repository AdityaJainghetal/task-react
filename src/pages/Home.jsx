import axios from "axios";
import React, { useEffect, useState } from "react";

const Home = () => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComments] = useState("");



  const fetchComments = async () => {
    try {
      const res = await axios.get("http://localhost:3000/comments");
      setComments(res.data);
      console.log(comments, "dataaaaaaaa");
    } catch (error) {
      console.error("Error Feteching", error);
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  const handleAddComment = async () => {
    if (!newComment) return;
    try {
      await axios.post("http://localhost:3000/comments", {
        text: newComment,
        likes: 0,
      });
      setNewComments("");
      fetchComments();
    } catch (error) {
      console.log("Error adding comment", error);
    }
  };

  const handlelike = async (id, currentLikes) => {
    try {
      await axios.patch(`http://localhost:3000/comments/${id}`, {
        likes: currentLikes + 1,
      });
    } catch (error) {
      console.log("Error likes comment", error);
    }
  };

  const handledislike = async (id, currentLikes) => {
    try {
      await axios.patch(`http://localhost:3000/comments/${id}`, {
        likes: currentLikes > 0 ? currentLikes - 1 : 0,
      });
    } catch (error) {
      console.log("Error likes comment", error);
    }
  };

  return (
    <div className="max-w-xl">
      <h2 className="text-xl font-bold mb-4">Comments</h2>

      <div>
        <textarea
          className="w-full border p-2 rounded"
          placeholder="write a comment..."
          value={newComment}
          onChange={(e) => setNewComments(e.target.value)}
        />

        <button
          onClick={handleAddComment}
          className="mt-2 bg-blue-500 text-white px-4 py-1 rounded hover;bg blue-600"
        >
          Save
        </button>
      </div>

      {comments.map((comment) => {
    return    <div
          style={{ backgroundColor: "aliceblue" }}
          key={comment.id}
          className="bg-gray-100 p-3 rounded mb-2 flex justify-between item-center"
        >
          <span style={{ color: "black", backgroundColor: "white" }}>
            {comment.text}
          </span>
          <div>
            <button onClick={() => handlelike(comment.id, comment.likes)}>
              Likes
            </button>
            <span style={{ backgroundColor: "aqua", color: "black" }}>
              {comment.likes}
            </span>

            <button
              onClick={() => {
                handledislike(comment.id, comment.likes);
              }}
            >
              DisLikes
            </button>
          </div>
        </div>
      })}

      {/* <table>
        <thead>
            <tr>
                <th>Id</th>
                <th>Comment</th>
                <th>Likes</th>
                <th>actions</th>
            </tr>
        </thead>
        <tbody>
            {comments.map((comments)=>{
                <tr key={comments.id}>
                    <td>{comments.id}</td>
                    <td>{comments.text}</td>

                    <td>{comments.likes}</td>

                   <button onCanPlay={()=>{
                    handlelike(comments.id, comments.likes)
                   }}>likes

                   </button>

                   <button onCanPlay={()=>{
                    handledislike(comments.id, comments.like)
                   }}>

                   </button>
                </tr>
            })}
        </tbody>
      </table> */}
    </div>
   
  );
};

export default Home;
