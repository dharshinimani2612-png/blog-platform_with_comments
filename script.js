let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

function saveBlogs() {
    localStorage.setItem("blogs", JSON.stringify(blogs));
}

function addBlog() {
    let title = document.getElementById("blogTitle").value.trim();
    let content = document.getElementById("blogContent").value.trim();

    if (title === "" || content === "") {
        alert("Please enter blog title and content!");
        return;
    }

    let blog = {
        id: Date.now(),
        title: title,
        content: content,
        comments: []
    };

    blogs.unshift(blog);

    saveBlogs();
    displayBlogs();

    document.getElementById("blogTitle").value = "";
    document.getElementById("blogContent").value = "";
}

function addComment(blogId) {
    let input = document.getElementById("comment-" + blogId);
    let commentText = input.value.trim();

    if (commentText === "") {
        alert("Please enter a comment!");
        return;
    }

    let blog = blogs.find(b => b.id === blogId);

    blog.comments.push(commentText);

    saveBlogs();
    displayBlogs();
}

function deleteBlog(blogId) {
    if (confirm("Are you sure you want to delete this blog?")) {
        blogs = blogs.filter(b => b.id !== blogId);
        saveBlogs();
        displayBlogs();
    }
}

function deleteComment(blogId, index) {
    let blog = blogs.find(b => b.id === blogId);

    blog.comments.splice(index, 1);

    saveBlogs();
    displayBlogs();
}

function displayBlogs() {
    let blogList = document.getElementById("blogList");

    blogList.innerHTML = "";

    if (blogs.length === 0) {
        blogList.innerHTML = "<p>No blogs available. Create your first blog!</p>";
        return;
    }

    blogs.forEach(blog => {
        let card = document.createElement("div");
        card.className = "blog-card";

        let title = document.createElement("h3");
        title.textContent = blog.title;

        let content = document.createElement("p");
        content.textContent = blog.content;

        let deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete Blog";
        deleteBtn.addEventListener("click", () => deleteBlog(blog.id));

        let commentSection = document.createElement("div");
        commentSection.className = "comment-section";

        let commentHeading = document.createElement("h4");
        commentHeading.textContent = "Comments";

        let commentInput = document.createElement("input");
        commentInput.type = "text";
        commentInput.id = "comment-" + blog.id;
        commentInput.placeholder = "Write a comment...";

        let commentBtn = document.createElement("button");
        commentBtn.textContent = "Add Comment";
        commentBtn.addEventListener("click", () => addComment(blog.id));

        commentSection.appendChild(commentHeading);

        blog.comments.forEach((comment, index) => {
            let commentDiv = document.createElement("div");
            commentDiv.className = "comment";

            let commentText = document.createElement("span");
            commentText.textContent = comment;

            let removeBtn = document.createElement("button");
            removeBtn.className = "delete-btn";
            removeBtn.textContent = "Delete";
            removeBtn.addEventListener("click", () => {
                deleteComment(blog.id, index);
            });

            commentDiv.appendChild(commentText);
            commentDiv.appendChild(removeBtn);
            commentSection.appendChild(commentDiv);
        });

        commentSection.appendChild(commentInput);
        commentSection.appendChild(commentBtn);

        card.appendChild(title);
        card.appendChild(content);
        card.appendChild(deleteBtn);
        card.appendChild(commentSection);

        blogList.appendChild(card);
    });
}

displayBlogs();