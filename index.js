const btn = document.getElementById("btn");
const title = document.getElementById("tit-blog");
const author = document.getElementById("au-blog");
const describe = document.getElementById("des-blog");
const images = document.getElementById("img-blog")
const ulBlog = document.getElementById("ulBlog")

function checkEmpty() {
    if (ulBlog.children.length === 0) {
        ulBlog.innerHTML = "";
        const p = document.createElement("h2");
        p.textContent = "No Blogs Added...";
        p.className = "text-center text-2xl text-gray-400";
        ulBlog.appendChild(p);
    }
}

checkEmpty();

btn.addEventListener('click', (e) => {
    e.preventDefault();
    console.log(title.value);
    console.log(images.value);
    console.log(author.value);
    console.log(describe.value);
    if (title.value.trim() !== "" && author.value.trim() !== "" && describe.value.trim() !== "" && images.value.trim() !== "") {
        blogList();
    }
});

function blogList() {
    const emptyText = ulBlog.querySelector("h2");
    if (emptyText) emptyText.remove();

    const blogData = {
        newTitle: title.value,
        newAuthor: author.value,
        newDescribe: describe.value,
        newImage: images.files[0]
    };


    const liBlog = document.createElement("li");
    liBlog.className = "flex justify-start w-[500px] gap-2 bg-black text-white p-5";

    const imgBlog = document.createElement("img");
    imgBlog.className = "w-44 h-28";
    imgBlog.src = URL.createObjectURL(blogData.newImage);
    liBlog.appendChild(imgBlog);

    const divBlog = document.createElement("div");

    const titBlog = document.createElement("h1");
    titBlog.className = "text-2xl";
    titBlog.innerHTML = blogData.newTitle;
    divBlog.appendChild(titBlog);

    const auBlog = document.createElement("p");
    auBlog.innerHTML = "By: " + blogData.newAuthor;
    divBlog.appendChild(auBlog);

    const desBlog = document.createElement("p");
    desBlog.innerHTML = blogData.newDescribe;
    divBlog.appendChild(desBlog);

    const divBlog2 = document.createElement("div");
    divBlog2.innerHTML = `<button class="bg-cyan-400 p-1 hover:bg-cyan-700">Read More</button>
                    <i class="fa-solid fa-pen-to-square text-cyan-500 edit-icon"></i>
                    <i class="fa-sharp fa-solid fa-trash text-red-600 delete-icon"></i>`;
    divBlog.appendChild(divBlog2);
    title.value = "";
    author.value = "";
    describe.value = "";
    images.value = "";
    liBlog.appendChild(divBlog);
    ulBlog.appendChild(liBlog);
    checkEmpty();




    const editBlog = liBlog.querySelector(".edit-icon");
    const deleteBlog = liBlog.querySelector(".delete-icon");

    editBlog.addEventListener("click", () => {
        title.value = blogData.newTitle;
        author.value = blogData.newAuthor;
        describe.value = blogData.newDescribe;
        ulBlog.removeChild(liBlog);
        checkEmpty();
    });

    deleteBlog.addEventListener('click', () => {
        ulBlog.removeChild(liBlog);
        checkEmpty();
    });
}