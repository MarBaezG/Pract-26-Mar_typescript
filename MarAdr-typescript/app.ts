//Correccion del codigo
//Creo una funcion Llmada person
const person = (FN: string): number => {
    //Crreo un objeto para poder utilzar los metodos de "Date".
    const year: Date = new Date(FN);
    const today: Date = new Date();
    //Operacion de la resta de año actual al año del nacimiento
    let age: number = today.getFullYear() - year.getFullYear();
    
    const monthToday: number = today.getMonth();
    const dayToday: number = today.getDate();
    const monthYear: number = year.getMonth();
    const dayYear: number = year.getDate();

    if (monthToday < monthYear || (monthToday === monthYear && dayToday < dayYear)){
        age--;
    }

    return age;
}

console.log("Hola que tal, tu edad es:"+person("2003-10-17"));
