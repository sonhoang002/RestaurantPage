import talking from "./talking";

class UpdateText {
    constructor() {
        this.outsideText = [
            {number: 0, text: "Welcome to the ... who keep turning off my light?"},
            {number: 1, text: "Ah! That's better!", interval: 7},
            {number: 2, text: "I guess that did save me some money on electricity!", interval: 22},
            {number: 3, text: "Welcome to the shop!",interval: 8},
            {number: 4, text: "Anyway let's do business!", interval: 9},
            {number: 5, text: "You see that machine? Take a look and see what you like!", interval: 22},
        ];

        this.insideText = [
            {index: 0, interval: 52, text: "This is Copying Toast. One press on a book with either text or pictures will 'print' the content onto the bread. Consuming it allows the eater to temporarily gain the knowledge. With it, you won't ever have to worry about tests again. One of my favorites!"},
            {index: 1, interval: 42, text: "Translation Bread, this one gives the user the ability to speak and understand other languages, even alien or animal! But be careful with it; sometimes, you don’t want to know what others are saying!"},
            {index: 2, interval: 40, text: "Ooooo, Animal Transformation Biscuit! As the name suggests, it turns the user into their desired animal simply by making that animal’s sound. This one is especially popular among children!"},
            {index: 3, interval: 30, text: "Ah, Later Candy! This one is quite funny, many pranksters have bought it from me! Each candy delays the user’s voice by 10 MINUTES!"},
            {index: 4, interval: 50, text: "Fast and Slow Pills, one pill makes the user extremely fast until the effect wears off, while the other makes them incredibly slow. They're also stackable. Which one is which, you ask? Who knows... I guess you’ll just have to find out!"},
            {index: 5, interval: 30, text: "This is Dorayaki or Yummy Buns. What is it ability? Being delicious of course! I have it because some BLUE RAT keep buying it from me!"}
        ];
    }

    updateFinishedTextOutside(item, faceContainer, onComplete, noDialog) {
        if (item.timeOutTrack) {
            item.timeOutTrack.forEach(timeout => clearTimeout(timeout));
            item.timeOutTrack = [];
        }

        let index = this.outsideText.findIndex((element) => element.number === item.number + 1);

        if (index !== -1) {
            talking.talkingAnimation(faceContainer, this.outsideText[index].interval);
            item.textContent = "";
            item.number = this.outsideText[index].number;

            for (let i = 0; i < this.outsideText[index].text.length; i ++) {

                const timeout = setTimeout(() => {
                    item.textContent += this.outsideText[index].text.charAt(i);
                    if (i === this.outsideText[index].text.length - 1) {
                        item.timeOutTrack = [];
                        if (typeof onComplete === "function") {
                            onComplete();
                        }
                    }
                }, i * 50);

                item.timeOutTrack.push(timeout);
            }
        } else {
            item.textContent = "";
            if (typeof noDialog === "function") {
                noDialog();
            }
        }
    }

    updateUnfinishedTextOutside(item, onComplete) {
        if (item.timeOutTrack) {
            item.timeOutTrack.forEach(timeout => clearTimeout(timeout));
            item.timeOutTrack = [];
        }

        let index = this.outsideText.findIndex((element) => element.number === item.number);

        if (index !== -1) {
            item.textContent = "";
            item.number = this.outsideText[index].number;
            item.textContent = this.outsideText[index].text;
        }

        if (typeof onComplete === "function") {
            onComplete();
        }
    }

    updateFinishedTextInside(item, faceContainer, itemIndex) {
        if (item.timeOutTrack) {
            item.timeOutTrack.forEach(timeout => clearTimeout(timeout));
            item.timeOutTrack = [];
        }

        let index = this.insideText.findIndex((element) => element.index === itemIndex);

        if (index !== -1) {
            talking.talkingAnimation(faceContainer, this.insideText[index].interval);
            item.textContent = "";
            item.number = this.insideText[index].number;

            for (let i = 0; i < this.insideText[index].text.length; i ++) {

                const timeout = setTimeout(() => {
                    item.textContent += this.insideText[index].text.charAt(i);
                    if (i === this.insideText[index].text.length - 1) {
                        item.timeOutTrack = [];
                    }
                }, i * 30);

                item.timeOutTrack.push(timeout);
            }
        }
    }
}

const updateText = new UpdateText();

export default updateText;