 import { randint } from "./utils";
 import * as Abilities from "./Abilities"
 export class Character{
    name : string;
    health : number = 100;
    attackpwr : number;
    defpwr : number;
    ability :Abilities.Ability;
    

    constructor(name : string){
        this.name = name
        this.attackpwr = randint(15,20);
        this.defpwr = randint(10,15);
        const abilities=[new Abilities.DamageReduction(), new Abilities.PowerStrike(), new Abilities.SecondWind(), new Abilities.fourthAbility()]
        this.ability = abilities[randint(0,3)]!
    }


}