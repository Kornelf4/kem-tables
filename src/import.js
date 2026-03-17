function addTablesFromString(raw, tableGroup) {
  let splitParts = raw.split(/[\r\n,]/g).filter((a) => a != "");
  let cellBuffer = [];
  let prevName = splitParts[0];
  for (let i = 1; i < splitParts.length; i++) {
    if (/^[0-9]+-[0-9]+$/.test(splitParts[i]) || /^[0-9]+$/.test(splitParts[i])) {
      let currMin = splitParts[i].split("-")[0];
      let currMax = splitParts[i].split("-")[1];
      let currCont = splitParts[i + 1];
      cellBuffer.push(new Cell(currMin, currMax, currCont));
      i += 1;
    } else {
      new Table(prevName.split(" ")[0], cellBuffer, prevName.endsWith(" v"), tableGroup);
      cellBuffer = [];
      prevName = splitParts[i];
    }
    if (i == splitParts.length - 1) {
      new Table(prevName.split(" ")[0], cellBuffer, prevName.endsWith(" v"), tableGroup);
      cellBuffer = [];
      prevName = splitParts[i];
    }
  }
}
document.getElementById("importInput2").addEventListener("change", function (e) {
  let fr = new FileReader();
  fr.onload = function () {
    addTablesFromString(fr.result, currentTableGroup);
  }
  fr.readAsText(this.files[0]);
})
document.getElementById("importInput1").addEventListener("change", function (e) {
  let fr = new FileReader();
  fr.onload = function () {
    //for (i in tables) {
    //  tables[i].remove();
    //}
    addTableGroup(e.target.files[0].name);
    addTablesFromString(fr.result, e.target.files[0].name);
  }
  fr.readAsText(this.files[0]);
})
