import {createDiv, createBtn, createImg, createTypewriter} from "../function/create";
import updateText from "../function/updateTypewriter";
import arrowDirection from "../function/continue-return";
import startM from "../function/start";
import bootUpDisplay from "../function/boot-up";
import shoppingDark from "../images/shoppingSmallDark.png";
import backgroundTableDark from "../images/backgroundTableDark.png";
import shopping from "../images/shoppingSmall.png";
import backgroundTable from "../images/backgroundTable.png";
import arrowL from "../images/arrow-left-bold.svg";
import arrowR from "../images/arrow-right-bold.svg";
import spiral from "../images/spiral.png";
import continueArrow from "../images/continueArrow.png"

import "../css/talking.css";
import "../css/menu.css";
import talking from "../function/talking";

class MenuPage {
    constructor() {
        this.homeContent = document.querySelector("#content");
        this.shoppingImg = createImg("shopping-img", shoppingDark);
        this.backgroundTableImg = createImg("background-table-img", backgroundTableDark);
        this.spiralBackgroundURL = spiral;
        this.continueArrowImg = createImg("continue-arrow", continueArrow, "", 30, 30);
        this.initial = true;
        this.menuBtn = document.querySelector("#menuBtn");
    }

    render() {
        // Create the outer container for the img and the div for the dialog
        const outerContainer2 = createDiv("outer-container-2");
        const menuHeaderContainer = createDiv("menu-header-container");
        const shopImgContainer = createDiv("shop-img-container");

        // Menu-talk
        const continueBtn = createBtn("continue-btn");
        const faceContainer = createDiv("face-container");
        const menuTalk = createTypewriter("menu-talk", "menu-talk", faceContainer, this.initial, 0, () => {
            continueBtn.classList.add("active");
        });
        const bottomMenuTalk = createDiv("bottom-menu-talk");

        continueBtn.append(this.continueArrowImg);
        bottomMenuTalk.appendChild(continueBtn);

        menuHeaderContainer.append(menuTalk, bottomMenuTalk, faceContainer);

        // Add img to btn (center img in the menu is a button)
        const shopBtn = createBtn("shop-btn");
        shopBtn.append(this.shoppingImg);
        shopImgContainer.append(shopBtn, this.backgroundTableImg);

        // Dialog
        const dialogPopUp = createDiv("dialog-pop-up");

        // After clicking the machine
        const arrL = createBtn("arr-left");
        const arrR = createBtn("arr-right");
        const arrowLeftImg = createImg("arrow-left", arrowL);
        const arrowRightImg = createImg("arrow-right", arrowR);
        arrL.appendChild(arrowLeftImg);
        arrR.appendChild(arrowRightImg);

        const displayContainer = createDiv("display-container");
        const itemDisplay = createDiv("item-display");
        itemDisplay.style.backgroundImage= `url(${this.spiralBackgroundURL})`;
        displayContainer.appendChild(itemDisplay);

        const returnBtn = createBtn("return-btn");
        const orderBtn = createBtn("order-btn");
        orderBtn.textContent = "Order";
        const startBtn = createBtn("start-btn", "activate");

        // Boot up display
        const startUpDisplay = createDiv("start-up-display");
        const startUpBox1 = createDiv("start-up-box-1");
        const startUpBox2 = createDiv("start-up-box-2");
        const startUpBox3 = createDiv("start-up-box-3");
        const startUpBox4 = createDiv("start-up-box-4");

        // Inside Dialog
        const insideDialogContainer = createDiv("inside-dialog-container");
        const insideFaceContainer = createDiv("inside-face-container");
        insideFaceContainer.classList.add("hidden");
        const insideDialog = createTypewriter("inside-dialog", "inside", insideFaceContainer, false, 0);

        insideDialogContainer.append(insideFaceContainer, insideDialog);

        startUpDisplay.append(startUpBox1,startUpBox2,startUpBox3,startUpBox4)

        const frontPanel = createDiv("front-panel");
        frontPanel.append(arrR, arrL, displayContainer, returnBtn, orderBtn, startBtn, startUpDisplay, insideDialogContainer);

        dialogPopUp.append(frontPanel); 
        
        // Click Function
        orderBtn.addEventListener("click", () => {
            alert("If you see this, I got lazy and did not code this in!");
        });

        continueBtn.addEventListener("click", () => {
            continueBtn.classList.remove("active");
            if (!menuTalk.timeOutTrack.length) {
                this.shoppingImg.src = shopping;
                this.backgroundTableImg.src = backgroundTable;
                this.initial = false;
                updateText.updateFinishedTextOutside(menuTalk,faceContainer,
                () => {
                    continueBtn.classList.add("active");
                }, 
                () => {
                    continueBtn.classList.add("hidden");
                    faceContainer.classList.add("hidden");
                });
            } else {
                updateText.updateUnfinishedTextOutside(menuTalk, () => {
                    continueBtn.classList.add("active");
                    faceContainer.classList.add("stop");
                });
            }
        });

        arrR.addEventListener("click", () => {
            arrowDirection.forward(itemDisplay, insideDialog, insideFaceContainer);
        });

        arrL.addEventListener("click", () => {
            arrowDirection.backward(itemDisplay, insideDialog, insideFaceContainer);
        });

        startBtn.addEventListener("click", () => {
            if (startM.getStatus()) {
                bootUpDisplay.shutDown(startUpBox1, startUpBox2, startUpBox3, startUpBox4);
                setTimeout(() => {
                    startM.stopMachine(itemDisplay);
                    startBtn.classList.add("activate");
                    talking.CloseOrOpen(insideFaceContainer, true);
                    insideDialog.textContent = "";
                }, 2200);
            } else {
                setTimeout(() => {
                    startM.startMachine(itemDisplay);
                    startBtn.classList.remove("activate");
                    updateText.updateFinishedTextInside(insideDialog, insideFaceContainer, 0);
                    talking.CloseOrOpen(insideFaceContainer, false);
                }, 2200);
                bootUpDisplay.booting(startUpBox1, startUpBox2, startUpBox3, startUpBox4);
            }
        });

        shopBtn.addEventListener("click", () => {
            if (this.shoppingImg.src === shopping) {
                dialogPopUp.classList.add("active");
                shopBtn.classList.add("hide");
            }
        });

        returnBtn.addEventListener("click", (e) => {
            dialogPopUp.classList.remove("active");
            shopBtn.classList.remove("hide");
        });


        outerContainer2.append(menuHeaderContainer, shopImgContainer, dialogPopUp);
        this.homeContent.append(outerContainer2);
    }
}

const menuPage = new MenuPage();

export default menuPage;