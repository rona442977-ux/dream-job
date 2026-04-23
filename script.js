// Stars and robots animation
const starsContainer = document.getElementById("stars");
const emojis = ["⭐", "🤖"];

for (let i = 0; i < 20; i++) {
    let item = document.createElement("span");
    item.classList.add("star");
    item.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
    item.style.left = Math.random() * 100 + "%";
    item.style.animationDuration = Math.random() * 3 + 2 + "s";
    item.style.animationDelay = Math.random() * 3 + "s";
    starsContainer.appendChild(item);
}

// Show and Back buttons
const showBtns = document.querySelectorAll(".showBtn");
const backBtns = document.querySelectorAll(".backBtn");

showBtns.forEach(function(btn) {
    btn.addEventListener("click", function() {
        let box = btn.closest(".question-box");
        box.querySelector(".content").style.display = "none";
        box.querySelector(".factContent").style.display = "block";
    });

});

backBtns.forEach(function(btn) {
    btn.addEventListener("click", function() {
        let box = btn.closest(".question-box");
        box.querySelector(".factContent").style.display = "none";
        box.querySelector(".content").style.display = "block";
    });
});
