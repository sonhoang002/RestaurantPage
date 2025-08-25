import {createImg} from "./create";
import updateText from "./updateTypewriter";
import copyingB from "../images/copyingBread.png";
import translationB from "../images/translationBread.png";
import animalTransformationBis from "../images/animalTransformation.png";
import laterCandy from "../images/laterCandy.png";
import fastAndSlow from "../images/fastAndSlowPill.png";
import dorayaki from "../images/dorayaki.png";

class ArrowDirection {
    constructor() {
        this.itemCopying = createImg("copying-bread", copyingB, "copying");
        this.itemTranslation = createImg("translation-bread", translationB, "translation", 270, 291);
        this.itemTransform = createImg("transform-biscuit", animalTransformationBis, "animal", 270, 291);
        this.itemLater = createImg("later-pill", laterCandy, "later", 270, 291);
        this.itemFaS = createImg("fast-and-slow", fastAndSlow, "FaS", 270, 291);
        this.itemDorayaki = createImg("dorayaki", dorayaki, "dorayaki");
        this.arr = [
            {id: "copying", index: 0, pic: this.itemCopying} ,
            {id: "translation", index: 1, pic: this.itemTranslation},
            {id: "animal", index: 2, pic: this.itemTransform},
            {id: "later", index: 3, pic: this. itemLater},
            {id: "FaS", index: 4, pic: this.itemFaS},
            {id: "dorayaki", index: 5, pic:this.itemDorayaki}
        ];
    }

    forward(display, dialog, faceContainer) {
        if (display.firstChild === null) {
            return;
        } else {
            const found = this.arr.find((name) => name.id === display.firstChild.id);
            let itemIndex = this.arr.find((object) => object.id === found.id).index;
            display.removeChild(display.firstChild);
            if (itemIndex + 1 >= this.arr.length) {
                itemIndex = 0;
                updateText.updateFinishedTextInside(dialog, faceContainer, itemIndex);
                display.appendChild(this.arr[itemIndex].pic);
            } else {
                updateText.updateFinishedTextInside(dialog, faceContainer, itemIndex + 1);
                display.appendChild(this.arr[itemIndex + 1].pic);
            }
        }
    }

    backward(display, dialog, faceContainer) {
        if (display.firstChild === null) {
            return;
        } else {
            const found = this.arr.find((name) => name.id === display.firstChild.id);
            let itemIndex = this.arr.find((object) => object.id === found.id).index;
            console.log(itemIndex);
            display.removeChild(display.firstChild);
            if (itemIndex === 0) {
                itemIndex = this.arr.length - 1;
                updateText.updateFinishedTextInside(dialog, faceContainer, itemIndex);
                display.appendChild(this.arr[itemIndex].pic);
            } else {
                updateText.updateFinishedTextInside(dialog, faceContainer, itemIndex - 1);
                display.appendChild(this.arr[itemIndex - 1].pic);
            }
        }
    }
}

const arrowDirection = new ArrowDirection();

export default arrowDirection;