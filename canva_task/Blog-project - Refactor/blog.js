document.getElementById('blog-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('post-title').value;
            const content = document.getElementById('post-content').value;
            const container = document.querySelector('.blog-posts-container');
            
            // Generate a new post element dynamically
            const newPost = document.createElement('div');
            newPost.className = 'blog-post';
            newPost.innerHTML = `
                <div>
                    <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100%' height='100%' fill='orange'/></svg>" alt="New Post">
                </div>
                <div>
                    <span class="post-category">User Update</span>
                    <h2>${title}</h2>
                    <p>${content}</p>
                </div>
            `;
            
            container.prepend(newPost);
            this.reset();
        });

function dark(){
    let element = document.body;
    element.classList.toggle("dark-mode");
}