import type {Character} from "./Character"
import {randint} from "./utils"


export interface Ability{
    name : string;
    activation(character : Character, context : number, is_attacker : boolean, printChoice? : boolean) : {context : number, abilityUsed : boolean};
}



export class PowerStrike implements Ability{
    name : string = "Power Strike"
    activation(character : Character, context : number, is_attacker : boolean, printChoice? : boolean  ) {
        let abilityUsed : boolean = false
        if (is_attacker == true && randint(1,4) == 4)
        {
            if(printChoice)console.log(`${character.name} activates Power Strike!`)
            context *= 1.5
            abilityUsed = true
        }
        return {context, abilityUsed}

    }


}




export class DamageReduction implements Ability{
    name:string = "Damage Reduction"

    activation(character: Character, context: number, is_attacker: boolean, printChoice? : boolean) {
        let abilityUsed :boolean = false
        if (is_attacker == false  && randint(1,4) == 4)
        {
            if(printChoice)console.log(`${character.name} activates Damage Reduction! `)
            context /= 2
            abilityUsed = true
        }
        
        return{context, abilityUsed}

    }
}


export class SecondWind implements Ability{
    name:string = "Second Wind"

    activation(character: Character, context: number, is_attacker: boolean, printChoice? : boolean) {
        let abilityUsed : boolean = false
        if(is_attacker == false && randint(1,4) == 4 && character.health - context<30)
        {
            if(printChoice)console.log(`${character.name} activates Second Wind! `)
            character.health += 5
            abilityUsed = true
        }
        return{context, abilityUsed}
        }

}

export class fourthAbility implements Ability{
    name:string = "Fourth Ability"

    activation(character: Character, context: number, is_attacker: boolean, printChoice? : boolean) {
        let abilityUsed : boolean = false
        if(is_attacker && randint(1,4)==4)
            {    
            if(printChoice)console.log(`${character.name} activates the FOURTH ABILITY (10% chance to give TRIPLE damage)`)
            if(is_attacker == true && randint(1,10) == 10)
            {   
                if(printChoice)console.log(`${character.name} DEALS TRIPLE DAMAGE! `)
                context *= 3
                abilityUsed = true
            }
            else if(printChoice)console.log(`But he has no luck and deals normal damage!`)
            }
            return{context, abilityUsed}
        }

}






