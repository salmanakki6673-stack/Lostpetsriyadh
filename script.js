document.getElementById('petForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get values from the form
    const name = document.getElementById('petName').value;
    const status = document.getElementById('status').value;
    const location = document.getElementById('location').value;

    // Create a new "Post" element
    const post = document.createElement('div');
    post.className = 'pet-card';
    post.innerHTML = `
        <h3>${status}: ${name}</h3>
        <p><strong>Location:</strong> ${location}</p>
        <p><em>Posted just now</em></p>
    `;

    // Add the post to the container
    document.getElementById('postsContainer').prepend(post);

    // Clear the form
    this.reset();
});