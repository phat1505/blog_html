const btn = document.getElementById("btn");
const title = document.getElementById("tit-blog");
const author = document.getElementById("au-blog");
const describe = document.getElementById("des-blog");
const images = document.getElementById("img-blog")
const ulBlog = document.getElementById("ulBlog")

let editingBlogId = null;

function checkEmpty() {
    if (ulBlog.children.length === 0) {
        ulBlog.innerHTML = "";
        const p = document.createElement("h2");
        p.textContent = "No Blogs Added...";
        p.className = "text-center text-2xl text-gray-400";
        ulBlog.appendChild(p);
    }
}
document.addEventListener("DOMContentLoaded", loadBlogs);

function loadBlogs() {
    const blogs = JSON.parse(localStorage.getItem("blogs")) || [];

    if (blogs.length === 0) {
        checkEmpty();
        return;
    }

    blogs.forEach(blog => renderBlog(blog));
}
btn.addEventListener('click', (e) => {
    e.preventDefault();
    console.log(title.value);
    console.log(images.value);
    console.log(author.value);
    console.log(describe.value);
    if (title.value.trim() !== "" && author.value.trim() !== "" && describe.value.trim() !== "" && images.files.length > 0) {
        blogList();
    }
});
function getBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}

async function blogList() {
    const blogs = JSON.parse(localStorage.getItem("blogs")) || [];
    const file = images.files[0];
    const base64Image = await getBase64(file);
    if (editingBlogId) {
        const blogIndex = blogs.findIndex(b => b.id === editingBlogId);
        if (blogIndex !== -1) {
            blogs[blogIndex].newTitle = title.value;
            blogs[blogIndex].newAuthor = author.value;
            blogs[blogIndex].newDescribe = describe.value;
            if (base64Image) blogs[blogIndex].newImage = base64Image;

            localStorage.setItem("blogs", JSON.stringify(blogs));
            ulBlog.innerHTML = ""; // xóa UI cũ
            blogs.forEach(b => renderBlog(b)); // render lại tất cả
        }
        editingBlogId = null; // reset
    } else {
        const blogData = {
            id: Date.now(),
            newTitle: title.value,
            newAuthor: author.value,
            newDescribe: describe.value,
            newImage: base64Image
        };

        blogs.push(blogData);
        localStorage.setItem("blogs", JSON.stringify(blogs));
        renderBlog(blogData);
    }
    title.value = "";
    author.value = "";
    describe.value = "";
    images.value = "";
}

function renderBlog(blog) {
    const emptyText = ulBlog.querySelector("h2");
    if (emptyText) emptyText.remove();
    const liBlog = document.createElement("li");
    liBlog.className = "flex justify-start w-[500px] gap-2 bg-black text-white p-5";

    // const imgBlog = document.createElement("img");
    // imgBlog.className = "w-44 h-28";
    // imgBlog.src = blogData.newImage;
    // liBlog.appendChild(imgBlog);

    // const divBlog = document.createElement("div");

    // const titBlog = document.createElement("h1");
    // titBlog.className = "text-2xl";
    // titBlog.innerHTML = blogData.newTitle;
    // divBlog.appendChild(titBlog);

    // const auBlog = document.createElement("p");
    // auBlog.innerHTML = "By: " + blogData.newAuthor;
    // divBlog.appendChild(auBlog);

    // const desBlog = document.createElement("p");
    // desBlog.innerHTML = blogData.newDescribe;
    // divBlog.appendChild(desBlog);

    // const divBlog2 = document.createElement("div");
    // divBlog2.innerHTML = `<button class="bg-cyan-400 p-1 hover:bg-cyan-700">Read More</button>
    //                 <i class="fa-solid fa-pen-to-square text-cyan-500 edit-icon"></i>
    //                 <i class="fa-sharp fa-solid fa-trash text-red-600 delete-icon"></i>`;
    // divBlog.appendChild(divBlog2);
    // liBlog.appendChild(divBlog);
    liBlog.innerHTML = `
        <img src="${blog.newImage}" class="w-44 h-28" />
        <div>
            <h1 class="text-2xl">${blog.newTitle}</h1>
            <p>By: ${blog.newAuthor}</p>
            <p>${blog.newDescribe}</p>
            <div>
                <button class="bg-cyan-400 p-1 hover:bg-cyan-700 read-more" data-id="${blog.id}">Read More</button>
                <i class="fa-solid fa-pen-to-square text-cyan-500 edit-icon"></i>
                <i class="fa-sharp fa-solid fa-trash text-red-600 delete-icon"></i>
            </div>
        </div>
    `;
    ulBlog.appendChild(liBlog);
    const readMoreBtn = liBlog.querySelector(".read-more");
    readMoreBtn.addEventListener("click", () => {
        localStorage.setItem("currentBlogId", blog.id); // lưu blog hiện tại
        window.location.href = "detail.html"; // chuyển trang
    });


    const editBlog = liBlog.querySelector(".edit-icon");
    const deleteBlog = liBlog.querySelector(".delete-icon");


    editBlog.addEventListener("click", () => {
        title.value = blog.newTitle;
        author.value = blog.newAuthor;
        describe.value = blog.newDescribe;
        editingBlogId = blog.id; // đánh dấu đang edit
    });


    deleteBlog.addEventListener('click', () => {
        removeBlog(blog.id);
        liBlog.remove();
        checkEmpty();
    });
}
function removeBlog(id) {
    let blogs = JSON.parse(localStorage.getItem("blogs")) || [];
    blogs = blogs.filter(b => b.id !== id);
    localStorage.setItem("blogs", JSON.stringify(blogs));
}
