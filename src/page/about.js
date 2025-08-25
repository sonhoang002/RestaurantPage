import "../css/about.css";
import { createDiv } from "../function/create";

class AboutPage {
    constructor() {
        this.homeContent = document.querySelector("#content");
    }

    render() {
        const aboutOuterContainer = createDiv("about-outer-container");
        const whoDiv = createDiv("who-div");
        whoDiv.textContent = "Toriho is a mysterious merchant/villain who appears in the 15th Doraemon movie, Nobita's Three Visionary Swordsmen. He has now been reimagined as a regular merchant."
        const inspirationDiv = createDiv("inspiration-div");
        inspirationDiv.textContent = "This restaurant page is heavily inspired by the popular Japanese cartoon series Doraemon. All items and characters can be found within the movie or series."
        aboutOuterContainer.append(whoDiv, inspirationDiv);

        this.homeContent.appendChild(aboutOuterContainer);
    }
}

const aboutPage = new AboutPage();

export default aboutPage;