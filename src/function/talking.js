class TalkingAnimation {
    talkingAnimation(faceContainer, interval) {
        for(let i=0; i<interval; i++){
            load(i);
        }
        function load(i){
            setTimeout(function(){
                if(i < interval-1){
                    faceContainer.setAttribute("loading", i%2);
                }
                else{
                    faceContainer.removeAttribute("loading");
                    faceContainer.classList.add("stop");
                }
            },i*150);
        }
    }

    CloseOrOpen(faceContainer, status) {
        if (status === true) {
            faceContainer.classList.add("hidden");
        } else {
            if (faceContainer.classList.contains("hidden")) {
                faceContainer.classList.remove("hidden");
            }
        }
    }
}
// Credit to pret3nti0u5

const talking = new TalkingAnimation();

export default talking;