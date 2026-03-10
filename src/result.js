function displayResult(result) {
    let latestResultHTML = document.getElementById("latestResultContainer");
    let resultHistoryHTML = document.getElementById("resultHistoryContainer");
    /*if(latestResultHTML.innerText != "") {
        let newHist = document.createElement("div");
        newHist.classList.add("resultHistoryElem");
        newHist.innerText = latestResultHTML.innerText;
        resultHistoryHTML.insertBefore(newHist, resultHistoryHTML.firstChild);
    }
    latestResultHTML.innerText = result;*/
    latestResultHTML.innerText = result;
    let newHist = document.createElement("div");
    newHist.classList.add("resultHistoryElem");
    newHist.innerText = result;
    resultHistoryHTML.insertBefore(newHist, resultHistoryHTML.firstChild);
}
