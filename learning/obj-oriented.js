// let obj = {
//     a: 1,
//     b:"KAUN",
// }

// console.log(obj)

// let animal = {
//     eats: true
// };

// let rabbit = {
//     jumps: true
// };

// rabbit.__proto__ = animal;

class Animal {
    constructor(name) {
        this.name = name
        console.log("Object is created....")
    }

    eats() {
        console.log("kha raha hu...")
    }

    jumps() {
        console.log("koodh raha hu...")
    }
}

class Lion extends Animal {
    constructor(name) {
        super()
        this.name = name
        console.log("Object is created and this is a lion...")
    }

    eats() {
        super.eats()
        console.log("roars, kha raha hu...")
    }
}

let a = new Animal("Bunny");
console.log(a)

let l = new Lion("Shera")
console.log(l)