function addTablesFromString(raw, tableGroup) {
  let splitParts = raw.split(/[\r\n,]/g).filter((a) => a != "");
  let cellBuffer = [];
  splitParts.shift();
  let prevName = splitParts[0];
  for (let i = 1; i < splitParts.length; i++) {
    if (/^[0-9]+-[0-9]+$/.test(splitParts[i]) || /^[0-9]+$/.test(splitParts[i])) {
      let currMin = splitParts[i].split("-")[0];
      let currMax = splitParts[i].split("-")[1];
      let currCont = splitParts[i + 1];
      cellBuffer.push(new Cell(currMin, currMax, currCont));
      i += 1;
    } else {
      if (isNaN(parseInt(prevName[0]))) {
        new Table(
          prevName.split(" ")[0],
          cellBuffer,
          prevName.split(" ")[1] == "v",
          tableGroup,
          1,
          100,
          prevName.split(" ")[1] == "v" ? prevName.split(" v ")[1] : undefined,
        );
      } else {
        let parts = prevName.split(" ");
        new Table(
          parts[1],
          cellBuffer,
          parts[2] == "v",
          tableGroup,
          parseInt(parts[0].split("d")[0]),
          parseInt(parts[0].split("d")[1]),
          parts[2] == "v" ? prevName.split(" v ")[1] : undefined
        );
      }
      cellBuffer = [];
      prevName = splitParts[i];
    }
    if (i == splitParts.length - 1) {
      if (isNaN(parseInt(prevName[0]))) {
        new Table(
          prevName.split(" ")[0],
          cellBuffer,
          prevName.split(" ")[1] == "v",
          tableGroup,
          1,
          100,
          prevName.split(" ")[1] == "v" ? prevName.split(" v ")[1] : undefined,
        );
      } else {
        let parts = prevName.split(" ");
        new Table(
          parts[1],
          cellBuffer,
          parts[2] == "v",
          tableGroup,
          parseInt(parts[0].split("d")[0]),
          parseInt(parts[0].split("d")[1]),
          parts[2] == "v" ? prevName.split(" v ")[1] : undefined
        );
      }
      cellBuffer = [];
      prevName = splitParts[i];
    }
  }
  setTableG(tableGroup)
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
    let gr = fr.result.split(",")[0];
    addTableGroup(gr);
    addTablesFromString(fr.result, gr);
    setTableG(gr)
  }
  fr.readAsText(this.files[0]);
})
