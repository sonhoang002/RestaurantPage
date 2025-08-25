class Transition {
    transitionAnimationUpBtn(button) {
        for(let i=0; i<3; i++){
            load(i);
        }
        function load(i){
            setTimeout(function(){
                if(i < 2){
                    button.setAttribute("loading", i);
                }
                else{
                    button.classList.add("finish");
                }
            },i* 100);
        }
    }

    transitionAnimationDownBtn(button) {
        if (button.hasAttribute("loading") && button.classList.contains("finish")) {
            button.removeAttribute("loading");
            button.classList.remove("finish");
        }

        for(let i=0; i < 3; i++){
            load(i);
        }
        function load(i){
            setTimeout(function(){
                if(i < 2){
                    button.classList.add("close");
                    button.setAttribute("deloading", i);
                }
                else{
                    button.removeAttribute("deloading");
                }
            }, i* 100);
        }
    }

    transitionAnimationUpDoor(door) {
        if (door.hasAttribute("loading")) {
            door.removeAttribute("loading");
        }

        for (let i = 0; i < 2; i ++) {
            load(i);
        }
        function load(i) {
            setTimeout(() => {
                if (i < 1) {
                    door.setAttribute("deloading", i);
                } else {
                    door.classList.add("open");
                }
            }, i * 500);
        }
    }

    transitionAnimationDownDoor(door) {
        if (door.hasAttribute("deloading") && door.classList.contains("open")) {
            door.removeAttribute("deloading");
            door.classList.remove("open");
        }

        for (let i = 0; i < 2; i ++) {
            load(i);
        }
        function load(i) {
            setTimeout(() => {
                if (i < 1) {
                    door.setAttribute("loading", i);
                }
            }, i * 500);
        }
    }
}

const transition = new Transition();

export default transition;