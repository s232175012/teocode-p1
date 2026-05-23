//Diclering Constants
let aeCC = 420;
let gaCC = 380;
let wwCC = 310;
let rtCC = 350;
let cmCC = 560;
let mcCC = 780;

let Classic = 140;
let Steampunk = 190;
let Quantum = 260;

let eachTempIsur = 75

//Geting number of travelors
function getNumOfTraverlors(){
    let numOfT = Number(document.getElementById("numOfTrav").value);

    return numOfT;
}

//Get Choosen destination and it's Credits
function getDestination(){

    let destination = document.getElementById("destination").value

    if (!destination) {
        alert("Please select a destination!");
        return null;
    }

    let cred;

    if(destination == "AC"){
        cred = aeCC;
    }
    else if(destination == "GAP"){
        cred = gaCC;
    }
    else if(destination == "WW"){
        cred = wwCC;
    }
    else if(destination == "RT"){
        cred = rtCC;
    }
    else if(destination == "CM"){
        cred = cmCC;
    }
    else if(destination == "MC"){
        cred = mcCC
    }

    return cred;
}

//Geting the Length of stay
function getLengthOfDays(){
    return Number(document.getElementById("numOfDays").value);
}

//Geting Preferred time-machine model and it's Credits
function getPreferredTime(){

    if (document.getElementById("classic").checked) {
        return Classic;
    }
    else if (document.getElementById("steampunk").checked) {
        return Steampunk;
    }
    else if (document.getElementById("quantum").checked) {
        return Quantum;
    }

    return null;
}

//Geting Insurance Cost
function getInsuranceCost() {

    let cost = 0;

    if (document.getElementById("CR").checked) {
        cost += eachTempIsur;
    }

    if (document.getElementById("HR").checked) {
        cost += eachTempIsur;
    }

    if (document.getElementById("BEW").checked) {
        cost += eachTempIsur;
    }

    return cost;
}

//Calculating the total
function calcTotal(){
    let travellers = getNumOfTraverlors();
    let destination = getDestination();
    let days = getLengthOfDays();
    let timeMachine = getPreferredTime();
    let insurance = getInsuranceCost();

    let base = destination * travellers * days;
    let total = base + timeMachine + insurance;

    document.getElementById("outTravellers").innerText = travellers;
    document.getElementById("outDays").innerText = days + "days";
    document.getElementById("outDest").innerText = "R" + destination;

    document.getElementById("outBase").innerText = "R" + base;
    document.getElementById("outTime").innerText = "R" + timeMachine;
    document.getElementById("outIns").innerText = "R" + insurance;

    document.getElementById("outTotal").innerText = "R" + total;

    let name = document.getElementById("userName").value;

    document.getElementById("outName").innerText = "-" + name + "-";
}
