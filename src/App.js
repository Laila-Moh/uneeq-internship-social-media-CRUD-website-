import React, { useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editIndex !== null) {
      const updatedPosts = [...posts];
      updatedPosts[editIndex] = newPost;
      setPosts(updatedPosts);
      setEditIndex(null);
    } else {
      setPosts([...posts, newPost]);
    }
    setNewPost("");
  };

  const handleDelete = (index) => {
    const filtered = posts.filter((_, i) => i !== index);
    setPosts(filtered);
  };

  const handleEdit = (index) => {
    setNewPost(posts[index]);
    setEditIndex(index);
  };

  return (
    <div className="app">
      <h1>MiniSocial</h1>
      <form onSubmit={handleSubmit} className="post-form">
        <input
          type="text"
          placeholder="What's on your mind?"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          required
        />
        <button type="submit">{editIndex !== null ? "Update" : "Post"}</button>
      </form>

      <div className="posts">
        {posts.length === 0 ? (
          <p>No posts yet.</p>
        ) : (
          posts.map((post, index) => (
            <div className="post" key={index}>
              <p>{post}</p>
              <div className="actions">
                <button onClick={() => handleEdit(index)}>Edit</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
