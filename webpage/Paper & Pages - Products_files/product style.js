let slideIndex = 1;

showSlides(slideIndex);


function plusSlides(n) {

    showSlides(slideIndex += n);

}


function currentSlide(n) {

    showSlides(slideIndex = n);

}


function showSlides(n) {

    let slides =
        document.getElementsByClassName("slides");

    let dots =
        document.getElementsByClassName("dot");


    if (n > slides.length) {

        slideIndex = 1;

    }


    if (n < 1) {

        slideIndex = slides.length;

    }


    for (let i = 0; i < slides.length; i++) {

        slides[i].style.display = "none";

    }


    for (let i = 0; i < dots.length; i++) {

        dots[i].style.backgroundColor = "#aaa";

    }


    slides[slideIndex - 1].style.display = "block";

    dots[slideIndex - 1].style.backgroundColor = "#4b1f6f";

}


/* Product Button */

function buyBook(bookName) {

    alert(bookName + " has been added to your cart!");

}
const categoryButtons = document.querySelectorAll(".category-buttons button");

categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const category = this.textContent;

        console.log("Selected category:", category);

    });

});

document.querySelectorAll(".heart-btn").forEach(button => {

    button.addEventListener("click", function() {

        if (this.textContent === "♡") {
            this.textContent = "♥";
            this.classList.add("liked");
        } else {
            this.textContent = "♡";
            this.classList.remove("liked");
        }

    });

});

.heart-btn.liked {
    background: #ffd21f;
    color: #4b1680;
}
document.addEventListener("mousemove", function(e) {

    const sparkle = document.createElement("span");

    sparkle.className = "cursor-sparkle";
    sparkle.textContent = "✦";

    sparkle.style.left = e.clientX + "px";
    sparkle.style.top = e.clientY + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 700);

});
document.addEventListener("mousemove", (e) => {
    const glow = document.querySelector(".mouse-glow");

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});
document.addEventListener("mousemove", function(e) {
    const sparkle = document.createElement("span");

    sparkle.innerHTML = "✦";
    sparkle.className = "cursor-effect";

    sparkle.style.left = e.clientX + "px";
    sparkle.style.top = e.clientY + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 600);
});
document.addEventListener("mousemove", function(event) {

    let dot = document.createElement("div");

    dot.className = "mouse-dot";

    dot.style.left = event.clientX + "px";
    dot.style.top = event.clientY + "px";

    document.body.appendChild(dot);

    setTimeout(function() {
        dot.remove();
    }, 500);

});