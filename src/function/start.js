import {createImg} from "./create";
import copyingB from "../images/copyingBread.png";

class StartM {
    constructor() {
        this.machineStatus = false;
        this.itemCopying = createImg("copying-bread", copyingB, "copying");
    }

    startMachine(display) {
        if (!display.firstChild && this.machineStatus == false) {
            display.appendChild(this.itemCopying);
            this.machineStatus = true;
        }
    }

    stopMachine(display) {
        if (display.firstChild && this.machineStatus == true) {
            display.removeChild(display.firstChild);
            this.machineStatus = false;
        }
    }

    getStatus() {
        return this.machineStatus;
    }
}

const startM = new StartM();

export default startM;