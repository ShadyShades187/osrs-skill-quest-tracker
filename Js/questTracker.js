let quests = document.querySelectorAll(".quest-list input");


function updateQuestProgress() {

    let completed = 0;

    for (let i = 0; i < quests.length; i++) {

        if (quests[i].checked) {
            completed++;
        }

    }

    document.getElementById("quest-progress").textContent =
        completed + " of " + quests.length + " quests completed";

}


function saveQuestProgress() {

    for (let i = 0; i < quests.length; i++) {

        let quest = quests[i];

        localStorage.setItem("quest-" + quest.id, quest.checked);

    }

    alert("Quest progress saved successfully!");

}


function loadQuestProgress() {

    for (let i = 0; i < quests.length; i++) {

        let quest = quests[i];

        if (localStorage.getItem("quest-" + quest.id) === "true") {

            quest.checked = true;

        }

    }

    updateQuestProgress();

}


for (let i = 0; i < quests.length; i++) {

    quests[i].onchange = updateQuestProgress;

}


document.getElementById("save-quests").onclick = saveQuestProgress;

loadQuestProgress();