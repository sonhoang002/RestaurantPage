import transition from "./transition";

let previous = "";
let current = "";

class Order {
    declareOrder(button, door) {
        if (previous == "" && current == "") {
            current = button;
            transition.transitionAnimationUpBtn(current);
            transition.transitionAnimationUpDoor(door);
        } else {
            previous = current;
            current = button;
            transition.transitionAnimationDownBtn(previous);
            transition.transitionAnimationDownDoor(door);
            
            setTimeout(() => {
                transition.transitionAnimationUpBtn(current);
                transition.transitionAnimationUpDoor(door);
            }, 800);
        }
    }
}

const animationOrder = new Order();

export default animationOrder;