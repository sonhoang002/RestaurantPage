class BootUp {
    booting(...display) {
        display.forEach((element, i) => {
            setTimeout(() => {
                if (i > 0) {
                    display[i - 1].classList.remove("start");
                }
                element.classList.add("start");
            }, i * 500);
        });

        setTimeout(() => {
            display[display.length - 1].classList.remove("start");
        }, display.length * 500);
    }

    shutDown(...display) {
        display.forEach((element, i) => {
            setTimeout(() => {
                if (i > 0) {
                    display[i - 1].classList.remove("close");
                }
                element.classList.add("close");
            }, i * 500);
        });

        setTimeout(() => {
            display[display.length - 1].classList.remove("close");
        }, display.length * 500);
    }
}

const bootUpDisplay = new BootUp();

export default bootUpDisplay;