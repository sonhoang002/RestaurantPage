import homePage from "../page/home";
import animationOrder from "./animation-order";

class firstBoot {
    render(btn, door) {
        homePage.render();
        animationOrder.declareOrder(btn, door);
    }
}

const firstTimeOpen = new firstBoot();

export default firstTimeOpen;