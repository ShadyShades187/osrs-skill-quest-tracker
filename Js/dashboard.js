let skills = [
    "attack",
    "hitpoints",
    "mining",
    "strength",
    "agility",
    "smithing",
    "defence",
    "herblore",
    "fishing",
    "ranged",
    "thieving",
    "cooking",
    "prayer",
    "crafting",
    "firemaking",
    "magic",
    "fletching",
    "woodcutting",
    "runecraft",
    "slayer",
    "farming",
    "construction",
    "hunter",
    "sailing"
];


let quests = [
    "below-ice-mountain",
    "black-knights-fortress",
    "cooks-assistant",
    "corsair-curse",
    "demon-slayer",
    "dorics-quest",
    "dragon-slayer-1",
    "ernest-chicken",
    "goblin-diplomacy",
    "ides-of-milk",
    "imp-catcher",
    "knights-sword",
    "learning-the-ropes",
    "misthalin-mystery",
    "pirates-treasure",
    "prince-ali-rescue",
    "restless-ghost",
    "romeo-juliet",
    "rune-mysteries",
    "sheep-shearer",
    "shield-of-arrav",
    "vampyre-slayer",
    "witchs-potion",
    "x-marks-the-spot"
];


function updateDashboard() {

    let totalLevel = 0;
    let totalXP = 0;
    let completedQuests = 0;

    for (let i = 0; i < skills.length; i++) {

        let skill = skills[i];

        let level = localStorage.getItem(skill + "-level");
        let xp = localStorage.getItem(skill + "-xp");

        if (level === null) {

            level = skill === "hitpoints" ? 10 : 1;

        }

        if (xp === null) {

            xp = skill === "hitpoints" ? 1154 : 0;

        }

        totalLevel += Number(level);
        totalXP += Number(xp);

    }


    for (let i = 0; i < quests.length; i++) {

        if (localStorage.getItem("quest-" + quests[i]) === "true") {

            completedQuests++;

        }

    }


    document.getElementById("total-level").textContent =
        totalLevel.toLocaleString();

    document.getElementById("total-xp").textContent =
        totalXP.toLocaleString();

    document.getElementById("quests-completed").textContent =
        completedQuests + " of " + quests.length;

}


updateDashboard();