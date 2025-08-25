import talking from "./talking";

function createDiv(name, condition) {
    let div = "";
    if (name !== "") {
        div = document.createElement("div");
        div.classList.add(name);
    } else {
        div = document.createElement("div");
    }

    if (condition === "weekday") {
        div.textContent = "8 a.m -> 7 p.m";
    } else if (condition === "hourHeader") {
        div.textContent = "Operating Hour"
    } else if (condition === "saturday") {
        div.textContent = "10 a.m -> 5 p.m";
    } else if (condition === "sunday"){
        div.textContent = "12 a.m -> 5 p.m";
    } else if (condition === "introHeader") {
        div.textContent = "Introduction";
    } else if (condition === "introBody1") {
        div.textContent = "We have everything that you want!"
    } else if (condition === "introBody2") {
        div.textContent = "Just order and we will deliver it to you!"
    } else if (condition === "scamText") {
        div.textContent = "Except things that we do not have.";
    } else if (condition === "locationPhone") {
        div.textContent = "Phone: We do not have one!";
    } else if (condition === "locationText") {
        div.textContent = "Location: I would tell you if you can reach me, fortunately, you can not!";
    }

    return div;
}

function createBtn(name, extra) {
    const btn = document.createElement("btn");
    btn.classList.add(name);
    btn.classList.add(extra);
    return btn;
}

function createImg(name, source, id, height, width) {
    const img = document.createElement("img");
    img.classList.add(name);
    img.src = source;
    img.id = id;

    if (height != null && width != null) {
        img.style.height = `${height}px`;
        img.style.width = `${width}px`;
    }
    return img;
}

function createTypewriter(name, condition, faceContainer, initial, id, onComplete) {
    const typewriter = document.createElement("typewriter");
    typewriter.classList.add(name);
    typewriter.style.overflowWrap = "break-word";
    typewriter.number = id;
    typewriter.timeOutTrack = [];

    let text = "";
    if (condition === "menu-talk" && initial === true) {
        talking.talkingAnimation(faceContainer, 25);
        text = "Welcome to the ... who keep turning off my light?";
        initial = false;
    } else if (condition === "menu-talk" && initial === false) {
        talking.talkingAnimation(faceContainer, 25);
        text = "You see that machine? Take a look and see what you like!";
        typewriter.number = 5; // dialog have 5 quote
    }

    for (let i = 0; i < text.length; i ++) {
        const timeout = setTimeout(() => {
            typewriter.textContent += text.charAt(i);

            if (i === text.length - 1) {
                typewriter.timeOutTrack = [];
                if (typeof onComplete === "function") {
                    onComplete();
                }
            }
        }, i * 70);

        typewriter.timeOutTrack.push(timeout);
    }
    return typewriter;
}

export {createDiv, createBtn, createImg, createTypewriter};