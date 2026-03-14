document.querySelector('form').addEventListener('submit', async function (e) {
    e.preventDefault();

    const id = document.getElementById('id').value.trim();
    const name = document.getElementById('name').value.trim();
    const fileInput = document.getElementById('photo');

    if (!id || !name || !fileInput.files.length) {
        alert("All fields required");
        return;
    }

    const formData = new FormData();
    formData.append('id', id);
    formData.append('name', name);
    formData.append('photo', fileInput.files[0]);

    const res = await fetch('/upload', {
        method: 'POST',
        body: formData
    });

    if (res.ok) {
        alert('Uploaded!');
        fileInput.value = '';
        document.getElementById('id').value = '';
        document.getElementById('name').value = '';
        loadImages(); // Refresh image list
    } else {
        alert('Upload failed');
    }
});

async function loadImages() {
    const container = document.querySelector("#view .row");
    container.innerHTML = "";

    const res = await fetch("/images");
    const data = await res.json();

    data.forEach(item => {
        const col = document.createElement("div");
        col.className = "col";

        col.innerHTML = `
        <div class="card h-100 text-white">
          <div class="position-relative">
            <img src="${item.url}" class="card-img" alt="${item.name}">
            <div class="card-img-overlay d-flex flex-column justify-content-end bg-dark bg-opacity-50">
              <h5 class="card-title mb-1">${item.name}</h5>
              <p class="card-text">${item.id}</p>
            </div>
          </div>
        </div>
      `;

        container.appendChild(col);
    });
}

// Load images when view tab is shown
document.getElementById('view-tab').addEventListener('click', loadImages);
