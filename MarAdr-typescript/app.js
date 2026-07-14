"use strict";
const person = (name, year, day, month) => {
    var age = 2026 - year;
    console.log('Que tal ' + name + ' de acuerdo a tu fecha de nacimiento: ' + year + '/' + month + '/' + day + ' su edad es de ' + age + ' años');
};

person("Mario", 2003 ,17 ,10)