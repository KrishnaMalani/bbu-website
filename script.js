// ===============================
// FOR MY BBU ❤️
// ===============================

const landing = document.getElementById("landing");
const loading = document.getElementById("loading");
const welcome = document.getElementById("welcome");
const gallery = document.getElementById("gallery");
const ending = document.getElementById("ending");

const startBtn = document.getElementById("startBtn");
const memoryBtn = document.getElementById("memoryBtn");
const loveBtn = document.getElementById("loveBtn");

const typing = document.getElementById("typingText");

const finalPopup = document.getElementById("finalPopup");


// Landing Button

startBtn.addEventListener("click",()=>{

landing.style.display="none";

loading.style.display="flex";

typeWriter();

});



// Typewriter

const message="Loading the most beautiful memories of my life... ❤️";

let i=0;

function typeWriter(){

if(i<message.length){

typing.innerHTML+=message.charAt(i);

i++;

setTimeout(typeWriter,60);

}

else{

setTimeout(()=>{

loading.style.display="none";

welcome.style.display="flex";

},1800);

}

}



// Welcome Button

memoryBtn.addEventListener("click",()=>{

welcome.style.display="none";

gallery.style.display="flex";

window.scrollTo({

top:gallery.offsetTop,

behavior:"smooth"

});

});



// Flip Cards

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

   card.addEventListener("click", () => {
    card.classList.toggle("flip");
   });
});

// ===============================
// FLOATING HEARTS ❤️
// ===============================

const heartsContainer = document.getElementById("hearts-container");

function createHeart(){

const heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.animationDuration=(4+Math.random()*5)+"s";

heartsContainer.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createHeart,350);



// ===============================
// HEART BURST ❤️
// ===============================

function createBurst(){

for(let i=0;i<120;i++){

const heart=document.createElement("div");

heart.innerHTML="💖";

heart.style.position="fixed";

heart.style.left="50%";

heart.style.top="50%";

heart.style.fontSize=(12+Math.random()*30)+"px";

heart.style.pointerEvents="none";

heart.style.zIndex="99999";

const angle=Math.random()*360;

const distance=100+Math.random()*500;

const x=Math.cos(angle*Math.PI/180)*distance;

const y=Math.sin(angle*Math.PI/180)*distance;

heart.style.transition="all 2.5s ease-out";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform=`translate(${x}px,${y}px) rotate(${Math.random()*720}deg)`;

heart.style.opacity="0";

},50);

setTimeout(()=>{

heart.remove();

},2600);

}

}



// ===============================
// CONFETTI ❤️
// ===============================

function confetti(){

for(let i=0;i<180;i++){

const piece=document.createElement("div");

piece.style.position="fixed";

piece.style.top="-20px";

piece.style.left=Math.random()*100+"vw";

piece.style.width="10px";

piece.style.height="10px";

piece.style.borderRadius="50%";

const colors=["#ff4d88","#ff8fb8","#ffffff","#ffd6e7","#ff2d75"];

piece.style.background=colors[Math.floor(Math.random()*colors.length)];

piece.style.zIndex="99999";

piece.style.transition="4s linear";

document.body.appendChild(piece);

setTimeout(()=>{

piece.style.transform=`translateY(${window.innerHeight+200}px) rotate(${Math.random()*1000}deg)`;

piece.style.opacity="0";

},20);

setTimeout(()=>{

piece.remove();

},4200);

}

}



// ===============================
// LOVE BUTTON
// ===============================

loveBtn.addEventListener("click",()=>{

confetti();

});



// ===============================
// AUTO FADE IN CARDS
// ===============================

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0px)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(60px)";

card.style.transition=".8s";

observer.observe(card);

});



// ===============================
// END ❤️
// ===============================