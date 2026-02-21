function simplePromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise completed!");
    }, 1000);
  });
}



function fetchUserProfile(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = {
        id: userId,
        name: "Solomon Ozor",
        email: "n01668239@humber.ca",
        username: "sully123"
      };

      resolve(user);
    }, 1000);
  });
}



function fetchUserPosts(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const posts = [
        {
          postId: 1,
          userId: userId,
          title: "Something Imporant",
          content: "Dont know what to put in here!!"
        },
        {
          postId: 2,
          userId: userId,
          title: "Something even more Imporant",
          content: "HELP ME"
        },
        {
          postId: 3,
          userId: userId,
          title: "The Most Important One",
          content: "Complete your homework on time!!! WOOO!"
        }
      ];

      resolve(posts);
    }, 1500);
  });
}



function fetchPostComments(postId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Add Random failure (30% chance)
      if (Math.random() < 0.3) {
        reject(new Error("Failed to fetch comments"));
        return;
      }
      const comments = [
        {
          commentId: 1,
          postId: postId,
          username: "Sully",
          comment: "I LOVE A.T.L.A"
        },
        {
          commentId: 2,
          postId: postId,
          username: "Sullyman",
          comment: "Im starting to run out of ideas."
        },
        {
          commentId: 3,
          postId: postId,
          username: "Soloboy 67",
          comment: "Can you tell what my fav numbers are yet?"
        }
      ];

      resolve(comments);
    }, 2000);
  });
}



async function fetchDataSequentially(userId) {
  console.log("Starting sequential fetch...");
  const startTime = Date.now();

  try {
    // TODO: Step 1 - Await fetchUserProfile
    const user = await fetchUserProfile(userId);
    console.log("User profile retrieved");

    // TODO: Step 2 - Await fetchUserPosts
    const posts = await fetchUserPosts(userId);
    console.log("Posts retrieved");

    // TODO: Step 3 - Loop through posts and await fetchPostComments for each
    const postsWithComments = [];
    for (const post of posts) {
      const comments = await fetchPostComments(post.postId);
      console.log(`Comments retrieved for post ${post.postId}`);

      post.comments = comments;
      postsWithComments.push(post);
    }

    const endTime = Date.now();
    console.log(`Sequential fetch took ${endTime - startTime}ms`);

    // TODO: Return all data combined

    return {
      user: user,
      posts: postsWithComments
    };
  } catch (error) {
    console.error("Error in sequential fetch:", error.message);
  }
}



async function fetchDataInParallel(userId) {
  console.log("Starting parallel fetch...");
  const startTime = Date.now();

  try {
    // TODO: Use Promise.all() to fetch user and posts simultaneously
    const results = await Promise.all([
        fetchUserProfile(userId),
      fetchUserPosts(userId),
    ]);

    const user = results[0];
    const posts = results[1];

    console.log("User and posts retrieved simultaneously");

    // TODO: Fetch all comments for all posts in parallel
    const commentPromises = posts.map((post) => fetchPostComments(post.postId));
    const commentsResults = await Promise.all(commentPromises);

    for (let i = 0; i < posts.length; i++) {
      posts[i].comments = commentsResults[i];
    }

    const endTime = Date.now();
    console.log(`Parallel fetch took ${endTime - startTime}ms`);

    // TODO: Return all data combined
    return {
      user: user,
      posts: posts,
    };
  } catch (error) {
    console.error("Error in parallel fetch:", error.message);
  }
}



async function fetchDataWithErrorHandling(userId) {
  try {
    const user = await fetchUserProfile(userId);
    const posts = await fetchUserPosts(userId);

    const postsWithComments = [];

    for (const post of posts) {
      try {
        const comments = await fetchPostComments(post.postId);
        post.comments = comments;
      } catch (error) {
        // TODO: Log the error
        console.error(
          `Error fetching post comments ${post.postId}: ${error.message}`
        );

        // TODO: Return partial data if some fetches succeeded
        post.comments = [];
      }

      postsWithComments.push(post);
    }

    return {
      user: user,
      posts: postsWithComments
    };

  } catch (error) {
    // TODO: Log the error
    console.error("User content fetch failed:", error.message);

    // TODO: Display user-friendly error message
    return {
      user: null,
      posts: [],
      error: "Data did not fully load, please try agani."
    };
  }
}



async function getUserContent(userId) {
  console.log("=== Fetching all user content ===");

  try {
    // Step 1: Fetch user profile
    const user = await fetchUserProfile(userId);
    console.log("Step 1: User profile retrieved -", user.name);

    // Step 2: Fetch user's posts
    const posts = await fetchUserPosts(userId);
    // TODO: Complete this step
    console.log("Step 2: Posts retrieved -", posts.length);

    // Step 3: Fetch comments for all posts
    const postsWithComments = [];

    for (const post of posts) {
      const comments = await fetchPostComments(post.postId);
      post.comments = comments;
      postsWithComments.push(post);
    }
    // TODO: Complete this step
    console.log("Step 3: Comments retrieved");

    // Step 4: Combine all data into one object
    // TODO: Structure your complete data
    const allContent = {
      user: user,
      posts: postsWithComments
    };

    return allContent;
  } catch (error) {
    console.error("Failed to fetch user content:", error.message);
    throw error;
  }
}



function displayResults(data, container) {
  // TODO: Clear the container
  container.innerHTML = "";

  // TODO: Show user information
  container.innerHTML += "<p>User: " + data.user.name + "</p>";

  // TODO: Show posts and comments
  for (const post of data.posts) {
    container.innerHTML += "<p>Post: " + post.title + "</p>";

    for (const comment of post.comments) {
      container.innerHTML +=
        "<p>— " + comment.username + ": " + comment.comment + "</p>";
    }
  }
}



document.getElementById("sequentialBtn").addEventListener("click", async () => {
  // TODO: Call fetchDataSequentially
  const data = await fetchDataSequentially(1);

  // TODO: Display results in the output div
  console.log("Sequential fetch result:", data);

  const outputDiv = document.getElementById("output");
  outputDiv.textContent = "Sequential fetch completed. Check console for results.";
});

document.getElementById("parallelBtn").addEventListener("click", async () => {
  // TODO: Call fetchDataInParallel
  const data = await fetchDataInParallel(1);

  // TODO: Display results in the output div
  console.log("Parallel fetch result:", data);

  const outputDiv = document.getElementById("output");
  outputDiv.textContent = "Parallel fetch completed. Check console for results.";
});