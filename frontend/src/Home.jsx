import "./Home.css";
import { useEffect, useState } from "react";
import API from "./api";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");

  useEffect(() => {
    API.get("/blogs")
      .then((response) => {
        setBlogs(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/blogs", {
        title,
        content,
        author,
      });

      setBlogs((prevBlogs) => [response.data, ...prevBlogs]);

      setTitle("");
      setContent("");
      setAuthor("");

      alert("Blog created successfully!");
    } catch (error) {
      console.log(error);
      alert("Failed to create blog");
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/blogs/${id}`);

      setBlogs((prevBlogs) =>
        prevBlogs.filter((blog) => blog._id !== id)
      );

      alert("Blog deleted successfully!");
    } catch (error) {
      console.log(error);
      alert("Failed to delete blog");
    }
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Blog Platform</h1>
        <nav>
          <a href="/">Home</a>
          <a href="/login">Login</a>
          <a href="/register">Register</a>
        </nav>
      </header>

      <main className="home-content">
        <h1>Welcome to Blog Platform</h1>
        <p>Share your thoughts and explore ideas.</p>

        <h2>Create a Blog</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Blog Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Write your blog..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Author Name"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />

          <button type="submit">Publish Blog</button>
        </form>

        <h2>Latest Blogs</h2>

        {blogs.length === 0 ? (
          <p>No blogs available.</p>
        ) : (
          blogs.map((blog) => (
            <div key={blog._id}>
              <h3>{blog.title}</h3>
              <p>{blog.content}</p>
              <p>By: {blog.author}</p>

              <button onClick={() => handleDelete(blog._id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </main>
    </div>
  );
}

export default Home;
