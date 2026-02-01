

document.addEventListener("click", (e) => {
    const card = e.target.closest(".img-card");
    if (!card) return;

    const url = card.dataset.url;
    if (url) {
        window.location.href = url;
    }
    else {
        alert("Ne postoji stranica o psu")
    }
});

document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault(); 

    const data = new FormData(this);

    
    for (let [k, v] of data.entries()) {
        console.log(k + ": " + v);
    }

    document.getElementById("form-msg").textContent =
        "Forma je poslana.";

    this.reset();
});
