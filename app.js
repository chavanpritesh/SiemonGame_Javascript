let gameseq = [];
let usersq = [];

let btns = ["yellow", "red", "green", "purple"];

let started = false;
let level = 0;

let h3 = document.querySelector("h3");


document.addEventListener("keypress", function() {
    if (started == false) {
        console.log("Game Started");
        started = true;

        levelup();
    }
});

function btnflash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 200);
};

function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function() {
        btn.classList.remove("userflash");
    }, 200);
};

function checkanswer(idx) {

    if (usersq[idx] === gameseq[idx]) {
        if (usersq.length === gameseq.length) {
            setTimeout(levelup, 1000);

        }
    } else {
        h3.innerHTML = `Game Over! Your Score Was <b>${level}</b>. <br> Press Any Key To Restart`;
        reset();
    }
}

function levelup() {
    usersq = [];
    level++;
    h3.innerText = "Level " + level;
    let randIdx = Math.floor(Math.random() * 3);
    let randcolor = btns[randIdx];
    let randBtn = document.querySelector(`.${randcolor}`);
    gameseq.push(randcolor);
    btnflash(randBtn);
};

function btnPress(){
    let btn = this;
    
    userflash(btn);

    usercolor = btn.getAttribute("id");
     usersq.push(usercolor);

     checkanswer(usersq.length - 1);
}

let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click", btnPress);
}

function reset(){ 
    level = 0;
    gameseq = [];
    usersq = [];
    started = false;
}