// app.js
// This script fetches posts from the server and displays them

async function loadPosts() {
    try {
      const response = await fetch("/posts");
      const posts = await response.json();
      const postsContainer = document.getElementById("posts");
  
      if (!posts.length) {
        postsContainer.innerHTML = "<p>No posts available yet.</p>";
        return;
      }
  
      postsContainer.innerHTML = posts.map(post => {
        return `
          <div class="post">
              <h2>${post.title}</h2>
              <p>${post.content}</p>
              <small>${new Date(post.id).toLocaleString()}</small>
          </div>`;
      }).join('');
    } catch (error) {
      console.error(error);
      alert("Unable to load posts.");
    }
  }
  
  // Load posts when the page is ready
  window.addEventListener("DOMContentLoaded", loadPosts);
  