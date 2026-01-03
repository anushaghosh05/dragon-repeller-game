let xp = 0;
let health = 100;
let gold = 50;
let currentWeapon = 0;
let fighting;
let monsterHealth;
let inventory = ["stick"];

// DOM ELEMENTS
const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterNameText = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealth");

// DATA
const weapons = [
    { name: "stick", power: 5 },
    { name: "dagger", power: 30 },
    { name: "claw hammer", power: 50 },
    { name: "sword", power: 100 }
];

const monsters = [
    { name: "slime", level: 2, health: 15 },
    { name: "fanged beast", level: 8, health: 60 },
    { name: "dragon", level: 20, health: 300 }
];

// LOCATIONS (INCLUDING EASTER EGG)
const locations = [
    {
        name: "town square",
        "button text": ["Go to Store", "Go to Cave", "Fight Dragon"],
        "button functions": [goStore, goCave, fightDragon],
        text: "You are in the town square."
    },
    {
        name: "store",
        "button text": ["Buy 10 health (10 gold)", "Buy weapon (30 gold)", "Go to town square"],
        "button functions": [buyHealth, buyWeapon, goTown],
        text: "You enter the store."
    },
    {
        name: "cave",
        "button text": ["Fight slime", "Fight fanged beast", "Go to town square"],
        "button functions": [fightSlime, fightBeast, goTown],
        text: "You enter the cave. Monsters lurk inside."
    },
    {
        name: "fight",
        "button text": ["Attack", "Dodge", "Run"],
        "button functions": [attack, dodge, goTown],
        text: "You are fighting a monster."
    },
    {
        name: "kill monster",
        "button text": ["Go to town square", "Go to town square", "Secret Game 🎲"],
        "button functions": [goTown, goTown, easterEgg],
        text: "The monster dies. You gain XP and gold."
    },
    {
        name: "lose",
        "button text": ["REPLAY", "REPLAY", "REPLAY"],
        "button functions": [restart, restart, restart],
        text: "You died 💀"
    },
    {
        name: "win",
        "button text": ["REPLAY", "REPLAY", "REPLAY"],
        "button functions": [restart, restart, restart],
        text: "You defeated the dragon! YOU WIN! 🎉"
    },
    {
        name: "easter egg",
        "button text": ["2", "8", "Go to town square"],
        "button functions": [pickTwo, pickEight, goTown],
        text: "🎲 Secret Game! Pick 2 or 8. If your number appears in 10 random numbers (0–10), you win 20 gold!"
    }
];

// INITIAL BUTTON SETUP
button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragon;

// CORE FUNCTIONS
function update(location) {
    monsterStats.style.display = "none";
    button1.innerText = location["button text"][0];
    button2.innerText = location["button text"][1];
    button3.innerText = location["button text"][2];
    button1.onclick = location["button functions"][0];
    button2.onclick = location["button functions"][1];
    button3.onclick = location["button functions"][2];
    text.innerText = location.text;
}

function goTown() { update(locations[0]); }
function goStore() { update(locations[1]); }
function goCave() { update(locations[2]); }

// STORE
function buyHealth() {
    if (gold >= 10) {
        gold -= 10;
        health += 10;
        goldText.innerText = gold;
        healthText.innerText = health;
    } else {
        text.innerText = "Not enough gold.";
    }
}

function buyWeapon() {
    if (currentWeapon < weapons.length - 1) {
        if (gold >= 30) {
            gold -= 30;
            currentWeapon++;
            inventory.push(weapons[currentWeapon].name);
            goldText.innerText = gold;
            text.innerText = "You bought a " + weapons[currentWeapon].name + ".";
        } else {
            text.innerText = "Not enough gold.";
        }
    } else {
        text.innerText = "You already have the best weapon!";
    }
}

// FIGHT SETUP
function fightSlime() { fighting = 0; goFight(); }
function fightBeast() { fighting = 1; goFight(); }
function fightDragon() { fighting = 2; goFight(); }

function goFight() {
    update(locations[3]);
    monsterHealth = monsters[fighting].health;
    monsterStats.style.display = "block";
    monsterNameText.innerText = monsters[fighting].name;
    monsterHealthText.innerText = monsterHealth;
}

// COMBAT
function attack() {
    text.innerText = "You attack the " + monsters[fighting].name + ".";
    monsterHealth -= weapons[currentWeapon].power;
    health -= getMonsterAttackValue(monsters[fighting].level);

    monsterHealthText.innerText = monsterHealth;
    healthText.innerText = health;

    if (health <= 0) {
        lose();
    } else if (monsterHealth <= 0) {
        fighting === 2 ? winGame() : defeatMonster();
    }
}

function dodge() {
    text.innerText = "You dodge the attack!";
}

function getMonsterAttackValue(level) {
    return Math.max(level * 5 - Math.floor(Math.random() * xp), 0);
}

// RESULTS
function defeatMonster() {
    gold += Math.floor(monsters[fighting].level * 6);
    xp += monsters[fighting].level;
    goldText.innerText = gold;
    xpText.innerText = xp;
    update(locations[4]);
}

function lose() { update(locations[5]); }
function winGame() { update(locations[6]); }

// RESTART
function restart() {
    xp = 0;
    health = 100;
    gold = 50;
    currentWeapon = 0;
    inventory = ["stick"];
    xpText.innerText = xp;
    healthText.innerText = health;
    goldText.innerText = gold;
    goTown();
}

// 🎲 EASTER EGG GAME
function easterEgg() {
    update(locations[7]);
}

function pickTwo() { pick(2); }
function pickEight() { pick(8); }

function pick(guess) {
    let numbers = [];
    while (numbers.length < 10) {
        numbers.push(Math.floor(Math.random() * 11));
    }

    text.innerText = "You picked " + guess + ". Numbers:\n";
    numbers.forEach(n => text.innerText += n + "\n");

    if (numbers.includes(guess)) {
        text.innerText += "\n🎉 You win 20 gold!";
        gold += 20;
        goldText.innerText = gold;
    } else {
        text.innerText += "\n❌ You lose 10 health!";
        health -= 10;
        healthText.innerText = health;
        if (health <= 0) lose();
    }
}
