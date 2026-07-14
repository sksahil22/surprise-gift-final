function showFinalMessage() {
    document.getElementById("proposal-page").innerHTML = `
        <div style="
            display:flex;
            flex-direction:column;
            justify-content:center;
            align-items:center;
            min-height:100vh;
            text-align:center;
            color:white;
            padding:20px;
        ">
            <h1 style="font-size:3rem;">❤️ Pinky ❤️</h1>

            <p style="max-width:700px;font-size:1.3rem;line-height:1.8;">
                From the day you came into my life, everything became more beautiful.
                Thank you for every smile, every memory and every moment.
                I just want one thing...
            </p>

            <h2 style="margin-top:30px;color:#ff4fa8;">
                Will you be mine forever? 💍
            </h2>

            <div style="
margin-top:30px;
display:flex;
justify-content:center;
align-items:center;
gap:20px;
position:relative;
width:400px;
height:80px;
">

<button
onclick="showLoveMessage()"
style="
padding:18px 45px;
border:none;
border-radius:40px;
background:#ff4fa8;
color:white;
font-size:1.2rem;
cursor:pointer;">
Yes ❤️
</button>

<button
id="noBtn"
onmouseover="moveNoButton(event)"
onclick="moveNoButton(event); return false;"
ontouchstart="moveNoButton(event); return false;"
style="
padding:18px 45px;
border:none;
border-radius:40px;
background:#555;
color:white;
font-size:1.2rem;
cursor:pointer;
position:relative;">
No 😅
</button>

</div>
        </div>
    `;
}


function moveNoButton(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }

    const btn = document.getElementById("noBtn");

    btn.style.position = "fixed";

    const x = Math.random() * (window.innerWidth - btn.offsetWidth - 20);
    const y = Math.random() * (window.innerHeight - btn.offsetHeight - 20);

    btn.style.left = x + "px";
    btn.style.top = y + "px";

    return false;
}


function showLoveMessage() {
    document.body.innerHTML = `
    <div style="
        display:flex;
        justify-content:center;
        align-items:center;
        flex-direction:column;
        height:100vh;
        background:#000;
        color:white;
        text-align:center;
        font-family:sans-serif;
    ">
        <h1 style="font-size:4rem;color:#ff4fa8;">
            ❤️ I Love You Pinky ❤️
        </h1>

        <h2 style="margin-top:20px;">
            Thank You For Saying Yes 💍
        </h2>

        <p style="margin-top:15px;font-size:1.2rem;">
            You are my forever. ❤️
        </p>
    </div>`;
}