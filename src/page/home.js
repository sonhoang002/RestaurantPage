import "../css/home.css";
import {createDiv} from "../function/create";

class HomePage {
    constructor() {
        this.homeContent = document.querySelector("#content");
    }
    
    render() {
        // Contain everything
        const outerContainer = createDiv("outer-container");

        // Header
        const homePageHeader = createDiv("home-page-header");

        const headerPartOne = createDiv("header-part-one");
        headerPartOne.textContent = "Welcome to the"
        const headerPartTwo = createDiv("header-part-two");
        headerPartTwo.textContent = "21th Century Restaurant";

        homePageHeader.append(headerPartOne, headerPartTwo);
        

        // Something about the restaurant
        const outerIntroContainer = createDiv("outer-intro-container");
        const innerIntroContainer = createDiv("inner-intro-container");
        const introHeader = createDiv("intro-header", "introHeader")
        const introBody1 = createDiv("intro-body", "introBody1");
        const introBodySmall = createDiv("intro-body-small", "scamText");
        const twoIntroContainer = createDiv("two-intro");
        const introBody2 = createDiv("intro-body", "introBody2")
        twoIntroContainer.append(introBody1, introBodySmall);
        innerIntroContainer.append(introHeader, twoIntroContainer, introBody2);
        outerIntroContainer.append(innerIntroContainer);

        // Time
        const restaurantHour = createDiv("restaurant-hour");
        const hourHeader = createDiv("hour-header", "hourHeader");
        const weekendHour = createDiv("weekend-hour");
        const weekdayHour = createDiv("weekday-hour");
        const saturdayHour = createDiv("saturday-hour", "saturday");
        const sundayHour = createDiv("sunday-hour", "sunday");
        weekendHour.append(saturdayHour, sundayHour);
        const mondayHour = createDiv("monday-hour", "weekday");
        const tuesdayHour = createDiv("tuesday-hour", "weekday");
        const wednesdayHour = createDiv("wednesday-hour", "weekday");
        const thursdayHour = createDiv("thursday-hour", "weekday");
        const fridayHour = createDiv("friday-hour", "weekday");
        weekdayHour.append(mondayHour, tuesdayHour, wednesdayHour, thursdayHour, fridayHour);
        restaurantHour.append(hourHeader, weekdayHour, weekendHour);

        // Location
        const locationContainer = createDiv("location-container");
        const locationPhone = createDiv("location-phone", "locationPhone");
        const locationText = createDiv("location-text", "locationText");
        locationContainer.append(locationPhone, locationText);

        outerContainer.append(homePageHeader,outerIntroContainer, restaurantHour, locationContainer);
        this.homeContent.append(outerContainer);
    }
}

const homePage = new HomePage();

export default homePage;