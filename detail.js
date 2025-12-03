const blogDetail = document.getElementById("blog-detail");
const blogId = localStorage.getItem("currentBlogId");
const blogs = JSON.parse(localStorage.getItem("blogs")) || [];

if (blogId) {
    const blog = blogs.find(b => b.id == blogId);
    if (blog) {
        blogDetail.innerHTML = `
            <h1 class="text-4xl mb-4">${blog.newTitle}</h1>
            <p class="text-gray-400 mb-2">By: ${blog.newAuthor}</p>
            <img src="${blog.newImage}" class="w-full h-auto mb-4" />
            <p class="text-xl">${blog.newDescribe}</p>
            <button onclick="window.history.back()" class="mt-4 bg-cyan-400 p-2 hover:bg-cyan-700 w-[80px]">Back</button>
        `;
    } else {
        blogDetail.innerHTML = "<p>Blog not found!</p>";
    }
} else {
    blogDetail.innerHTML = "<p>No blog selected!</p>";
}
