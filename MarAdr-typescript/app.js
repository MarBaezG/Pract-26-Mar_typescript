"use strict";
const person = (FN) => {
    const year = new Date(FN);
    const today = new Date();
    let age = today.getFullYear() - year.getFullYear();
    const monthToday = today.getMonth();
    const dayToday = today.getDate();
    const monthYear = year.getMonth();
    const dayYear = year.getDate();
    if (monthToday < monthYear || (monthToday === monthYear && dayToday < dayYear)) {
        age--;
    }
    return age;
};
console.log("Hola que tal, tu edad es: "+person("2003-10-17"));
