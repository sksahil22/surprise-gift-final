const memoryEmojis = [
    "assets/photos/photo1.jpg","assets/photos/photo1.jpg",
    "assets/photos/photo2.jpg","assets/photos/photo2.jpg",
    "assets/photos/photo3.jpg","assets/photos/photo3.jpg",
    "assets/photos/photo4.jpg","assets/photos/photo4.jpg",
    "assets/photos/photo5.jpg","assets/photos/photo5.jpg",
    "assets/photos/photo6.jpg","assets/photos/photo6.jpg",
    "assets/photos/photo7.jpg","assets/photos/photo7.jpg",
    "assets/photos/photo8.jpg","assets/photos/photo8.jpg"
];

let firstCard = null;
let secondCard = null;
let lockBoard = false;
const board = document.getElementById("game-board");

function shuffle(array){
    return array.sort(() => Math.random() - 0.5);
}

function createMemoryGame(){

    board.innerHTML = "";

    shuffle(memoryEmojis).forEach(emoji => {

        const card = document.createElement("div");

        card.className = "memory-card";

        card.dataset.emoji = emoji;

        card.innerHTML = "❓";

        card.onclick = () => flipCard(card);

        board.appendChild(card);

    });

}
function flipCard(card){
    

    if(lockBoard) return;

    if(card.classList.contains("flipped")) return;

    card.classList.add("flipped");

    const img = document.createElement("img");

img.src = card.dataset.emoji;
img.style.width = "100%";
img.style.height = "100%";
img.style.objectFit = "cover";
img.style.borderRadius = "12px";

card.innerHTML = "";
card.appendChild(img);

    if(!firstCard){

        firstCard = card;

        return;

    }

    secondCard = card;

    lockBoard = true;

    checkMatch();

}
function checkMatch(){

    if(firstCard.dataset.emoji === secondCard.dataset.emoji){

        firstCard = null;

        secondCard = null;

        lockBoard = false;
if (document.querySelectorAll(".memory-card.flipped").length === memoryEmojis.length) {

    setTimeout(() => {

        document.getElementById("memory-game").innerHTML = `
            <div style="
                display:flex;
                justify-content:center;
                align-items:center;
                height:100vh;
                font-size:42px;
                color:white;
                text-align:center;
            ">
                Congratulations! You have completed the game.
            </div>
        `;

        setTimeout(() => {

            document.getElementById("memory-game").innerHTML = `
                <div style="
                    display:flex;
                    justify-content:center;
                    align-items:center;
                    height:100vh;
                    font-size:42px;
                    color:white;
                    text-align:center;
                ">
                    I have a surprise for you!
                </div>
            `;

            setTimeout(() => {
                document.getElementById("memory-game").style.display = "none";
                startSlideshow();
            }, 2500);

        }, 2500);

    }, 500);

}
        return;

    }

    setTimeout(() => {

        firstCard.classList.remove("flipped");

        secondCard.classList.remove("flipped");

        firstCard.innerHTML = "❓";

        secondCard.innerHTML = "❓";

        firstCard = null;

        secondCard = null;

        lockBoard = false;

    },800);

}
function startMemoryGame(){

    // Play background music
    const music = document.getElementById("bgMusic");

music.loop = true;

music.addEventListener("ended", () => {
    music.currentTime = 0;
    music.play();
});

music.play().catch(err => console.log(err));

    // Hide question page
    document.querySelector(".glass-card").style.display = "none";

    // Show memory game
    document.getElementById("memory-game").style.display = "block";

    createMemoryGame();

}