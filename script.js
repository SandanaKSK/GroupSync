function createList() {
    document.getElementById("listForm").style.display = "block";
}

function saveList() {
    let name = document.getElementById("listName").value;
    let description = document.getElementById("listDescription").value;
    let limit = Number(document.getElementById("maxParticipants").value);

    if (name === "" || description === "" || limit <= 0) {
        alert("Please fill in all fields correctly!");
        return;
    }

    document.getElementById("createdList").innerHTML +=
        "<div class='list-card'>" +
        "<h2>" + name + "</h2>" +
        "<p>" + description + "</p>" +
        "<p>Maximum Participants: " + limit + "</p>" +
        "<p class='participant-count'>Participants Joined: 0</p>" +
"<button onclick='joinList(this, " + limit + ")'>Join List</button>" +
"<h3>Confirmed Participants</h3>" +
"<div class='participants'></div>" +
"<h3>Waiting List</h3>" +
"<div class='waitlist'></div>" +
"<button onclick='exportList(this)'>Export List</button>" +

"<button onclick='deleteList(this)'>Delete List</button>" +
"</div>";

    document.getElementById("listForm").style.display = "none";
    saveData();
}

function joinList(button, limit){
    
    let card = button.parentElement;
    let name = prompt("Enter your name:");

    if (name === null || name.trim() === "") {
        return;
    }

    let countElement = card.querySelector(".participant-count");
    let count = Number(countElement.innerText.split(": ")[1]);

    let person = document.createElement("p");
    person.className = "participant-name";
    person.dataset.name = name.trim().toLowerCase();

let existingNames = card.querySelectorAll(".participant-name");

for (let i = 0; i < existingNames.length; i++) {
    if (existingNames[i].dataset.name.toLowerCase() === name.trim().toLowerCase()) {
        alert("You have already joined this list!");
        return;
    }
}

    if (count >= limit) {
        

let nameText = document.createElement("span");
nameText.innerText = name;

let leaveButton = document.createElement("button");
leaveButton.innerText = "Leave";
let editButton = document.createElement("button");
editButton.innerText = "Edit";

editButton.onclick = function() {
    let newName = prompt("Enter the new name:", nameText.innerText);

    if (newName !== null && newName.trim() !== "") {
        nameText.innerText = newName.trim();
        person.dataset.name = newName.trim().toLowerCase();
        saveData();
    }
};
leaveButton.onclick = function() {
    leaveList(this, limit);
};

person.appendChild(nameText);
person.appendChild(editButton);

person.appendChild(leaveButton);
        card.querySelector(".waitlist").appendChild(person);
        saveData();
        alert("List is full! You have been added to the waiting list.");
        return;
    }

    count++;
    countElement.innerText = "Participants Joined: " + count;

    let nameText = document.createElement("span");
nameText.innerText = name;
person.appendChild(nameText);

let editButton = document.createElement("button");
editButton.innerText = "Edit";

editButton.onclick = function() {
    let newName = prompt("Enter the new name:", nameText.innerText);

    if (newName !== null && newName.trim() !== "") {
    let updatedName = newName.trim().toLowerCase();

    let allPeople = card.querySelectorAll(".participant-name");

    let duplicate = Array.from(allPeople).some(function(p) {
        return p !== person && p.dataset.name === updatedName;
    });

    if (duplicate) {
        alert("This name already exists!");
        return;
    }

    nameText.innerText = newName.trim();
    person.dataset.name = updatedName;
    saveData();
}
};

person.appendChild(editButton);

let leaveButton = document.createElement("button");
leaveButton.innerText = "Leave";

leaveButton.onclick = function() {
    leaveList(this, limit);
};

person.appendChild(leaveButton);
card.querySelector(".participants").appendChild(person);
saveData();
} 
function leaveList(button, limit) {
    let person = button.parentElement;
    let container = person.parentElement;

    if (container.classList.contains("waitlist")) {
        person.remove();
        saveData();
        return;
    }

    let card = container.closest(".list-card");
    let waitlist = card.querySelector(".waitlist");
    let participants = card.querySelector(".participants");
    let countElement = card.querySelector(".participant-count");

    person.remove();

    let nextPerson = waitlist.firstElementChild;

    if (nextPerson) {
        participants.appendChild(nextPerson);
        saveData();
    } else {
        let count = Number(countElement.innerText.split(": ")[1]);
        count--;
        countElement.innerText = "Participants Joined: " + count;
        saveData();
    }
}
function saveData() {
    localStorage.setItem("groupsyncLists",
        document.getElementById("createdList").innerHTML);
}

function loadData() {
    let savedLists = localStorage.getItem("groupsyncLists");

    if (savedLists !== null) {
        document.getElementById("createdList").innerHTML = savedLists;

        let cards = document.querySelectorAll(".list-card");

        cards.forEach(function(card) {
            let limitText = card.querySelectorAll("p")[1].innerText;
            let limit = Number(limitText.split(": ")[1]);

            let buttons = card.querySelectorAll(".participant-name button");

            buttons.forEach(function(button) {
                button.onclick = function() {
                    leaveList(this, limit);
                };
            });
            
        });
    }
}

loadData();
function deleteList(button) {
    let card = button.parentElement;

    if (confirm("Are you sure you want to delete this list?")) {
        card.remove();
        saveData();
    }
}
function exportList(button) {
    let card = button.parentElement;

    let listName = card.querySelector("h2").innerText;
    let participants = card.querySelector(".participants");
    let waitlist = card.querySelector(".waitlist");

    let message = "GroupSync: " + listName + "\n\n";
    message += "Confirmed Participants:\n";

    let people = participants.querySelectorAll(".participant-name");

    people.forEach(function(person, index) {
        message += (index + 1) + ". " +
            person.querySelector("span").innerText + "\n";
    });

    message += "\nWaiting List:\n";

    let waitingPeople = waitlist.querySelectorAll(".participant-name");

    waitingPeople.forEach(function(person, index) {
        message += (index + 1) + ". " +
            person.querySelector("span").innerText + "\n";
    });

    prompt("Copy this text and share it on WhatsApp:", message);
}
    function addExportButtons() {
    let cards = document.querySelectorAll(".list-card");

    cards.forEach(function(card) {
        let buttons = card.querySelectorAll("button");
        let alreadyExists = Array.from(buttons).some(function(btn) {
            return btn.innerText === "Export List";
        });

        if (!alreadyExists) {
            let exportButton = document.createElement("button");
            exportButton.innerText = "Export List";
            exportButton.onclick = function() {
                exportList(this);
            };
            card.appendChild(exportButton);
        }
    });
}

addExportButtons();

   
