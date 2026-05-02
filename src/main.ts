import { randint } from "./utils";
import * as Abilities from "./Abilities"
import { Character } from "./Character";
import * as readline from 'node:readline/promises';
import { exit } from "node:process";






const abilities=[new Abilities.DamageReduction(), new Abilities.PowerStrike(), new Abilities.SecondWind(), new Abilities.fourthAbility()];
        

function battle(firstCharacter : Character,secondCharacter : Character, printChoice? : boolean) : void{

    if(printChoice) console.log(`${firstCharacter.name } attacks! `);

    let {context : damageGiven, abilityUsed: abilityUsed1} = firstCharacter.ability.activation(firstCharacter,firstCharacter.attackpwr,true,printChoice);
    
    damageGiven -= secondCharacter.defpwr;

    let {context : damageTaken, abilityUsed: abilityUsed2} = secondCharacter.ability.activation(secondCharacter,damageGiven,false,printChoice);

    secondCharacter.health = Math.max(0, secondCharacter.health - damageTaken );

    if (abilityUsed1 != true && abilityUsed2 != true){
        if(printChoice)console.log("No abilities used! ");
    }

    if(printChoice) console.log(`${secondCharacter.name} has ${secondCharacter.health} health!`)


}

 

function duel(c1? : Character, c2? : Character, perRound? : boolean, printChoice? : boolean) {

    let character1 : Character;
    let character2 : Character;
    character1 = new  Character("Character 1");
    character2 = new  Character("Character 2");        

    if (typeof(c1) == "undefined" && typeof(c2) == "undefined"){
        while (character1.attackpwr - character2.defpwr <= 0 || character2.attackpwr - character1.defpwr <= 0)
            {            
            character1 = new  Character("Character 1");
            character2 = new  Character("Character 2");
            }

    }
    else{

        character1 = c1!;
        character2 = c2!;
    }




    
    if(printChoice)console.log(`${character1.name}: attack = ${character1.attackpwr}, defense = ${character1.defpwr}`);
    if(printChoice)console.log(`${character2.name}: attack = ${character2.attackpwr}, defense = ${character2.defpwr}`);

    let choice = randint(1,4);


    let firstCharacter : Character;
    let secondCharacter : Character;

    if (choice % 2 == 0){
        firstCharacter = character1;
        secondCharacter = character2;
    }
    else{
        firstCharacter = character2;
        secondCharacter = character1;
    }
    
    let roundNum = 1;

    while (true){
        if (roundNum > 100){
            if(printChoice)console.log("REMIZA!");
            return 0;
        }
        if(printChoice)console.log(`ROUND ${roundNum}:`);
        roundNum++;
        battle(firstCharacter, secondCharacter,printChoice);

        
        if (character2.health <=0){
            if(printChoice)console.log(`${character1.name} WON!`);
            return 1;
        }


        if (character1.health <=0){
            if(printChoice)console.log(`${character2.name} WON!`);
            return 2;
        }

        if (perRound == true){
        
            let randomChoice = randint(0,3);
            character1.ability = abilities[randomChoice]!
            if (printChoice) console.log(`${character1.name} now has the ${character1.ability.name} ability!`)

            
            randomChoice = randint(0,3);
            character2.ability = abilities[randomChoice]!
            if (printChoice) console.log(`${character2.name} now has the ${character2.ability.name} ability!`)




        }



        [firstCharacter,secondCharacter] = [secondCharacter,firstCharacter];

    }

    return 0;



}


async function characterStatsInput(rl : readline.Interface){
   
    let c1 : Character;
    let c2 : Character;

    c1 = new Character("Character 1");
    c2 = new Character("Character 2");

    console.log("Character 1 configuration: ");
    let pwr : number;
    pwr = Number(await rl.question("Character 1 attack power: "));  
    let def : number;
    def = Number(await rl.question("Character 1 defense power: "));
    console.log("Ability list: 1.Damage Reduction, 2.Power Strike, 3.Second Wind, 4.THE FOURTH ABILITY (enter the number)");
    let abilityChoice : number;
    abilityChoice = Number(await rl.question("Character 1 special ability: "));
    if (abilityChoice >= abilities.length || abilityChoice <= 0 || isNaN(abilityChoice))
    {   
        abilityChoice = randint(0,3);
        c1.ability = abilities[abilityChoice]!;
        console.log(`Invalid choice. Choosing random ability: ${c1.ability.name}!`)



    }
    else c1.ability = abilities[abilityChoice-1]!;


    c1.attackpwr = pwr;
    c1.defpwr = def;
    

    
    console.log("Character 2 configuration: ");
    pwr = Number(await rl.question("Character 2 attack power: "));  
    def = Number(await rl.question("Character 2 defense power: "));
    console.log("Ability list: 1.Damage Reduction, 2.Power Strike, 3.Second Wind, 4.THE FOURTH ABILITY (enter the number)");
    abilityChoice = Number(await rl.question("Character 2 special ability: "));
    if (abilityChoice >= abilities.length || abilityChoice <= 0 || isNaN(abilityChoice))
    {   
        abilityChoice = randint(0,3);
        c2.ability = abilities[abilityChoice]!;
        console.log(`Invalid choice. Choosing random ability: ${c2.ability.name}!`)

    }
    else c2.ability = abilities[abilityChoice-1]!;

    
    c2.attackpwr=pwr;
    c2.defpwr=def;
    
    return {c1,c2};


}


async function menu(){
    let perRound = false
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
        });
    const minimist = require('minimist');
    const parsedArgs = minimist(process.argv.slice(2));
    const flag = parsedArgs['per-round']
    
    if(flag) perRound = true


    console.log("--per-round - toggle between fixed and per-round ability assignment");
    console.log("Duel game!");
    while(true){
        console.log("Menu: ");
        console.log("1. Duel");
        console.log("2. Test Win Rates");
        console.log("3. Exit");
        let choice : number;
        choice = Number(await rl.question("Command: "));
        switch(choice){
            case 1:
                {
                console.log("DUEL!");
                duel(undefined,undefined,perRound,true);
                break;
                }
            
            case 2:
                {
                console.log("Test Win Rates"); 
                
                let command = await rl.question("Do you want to print the battles (y/n): "); 
                let printChoice : boolean
                if (command == "y") printChoice = true;
                else printChoice = false                    
                


                let {c1 : Character1, c2 : Character2} = await characterStatsInput(rl);
                
                let matchCounter = 1;
                let firstCharacterWins = 0;
                let secondCharacterWins = 0;
                let stalemates = 0;

                while (matchCounter <=1000){
                    let winner = duel(Character1,Character2,perRound,printChoice);
                    Character1.health = 100;
                    Character2.health = 100;
                    if (winner == 1)
                        firstCharacterWins++;
                    if (winner == 2)
                        secondCharacterWins++;
                    if (winner == 0 )
                        stalemates ++;
                    matchCounter++;

                }

                console.log("RESULT");
                console.log(`The first character has ${firstCharacterWins} wins`);
                console.log(`The second character has ${secondCharacterWins} wins`);
                console.log(`There were ${stalemates} stalemates`);
                console.log(`Percentages: Character 1: ${firstCharacterWins/10}%, Character 2: ${secondCharacterWins/10}%, Stalemates: ${stalemates/10}%`);

                break;
                }
                
            
            case 3:
                {
                console.log("Exiting");
                exit()
                }

            default:
                {
                console.log("Unknown command");
                break;
                }

        }

        
    }
rl.close();
}

menu();


