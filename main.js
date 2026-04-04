//var tables = {};
var tableGroups = {};
var currentTableGroup = "";
var failedCalls = [];
fetch("base.csv")
  .then(response => response.text())
  .then(text => {
    let tableGN = text.split(",")[0]
    addTableGroup(tableGN);
    addTablesFromString(text, tableGN);
    setTableG(tableGN);
  });
var tableGroupSelector = document.getElementById("tableGroupInput");
function addTableGroup(name) {
  tableGroups[name] = {};
  let newOption = document.createElement("option");
  newOption.innerText = name;
  tableGroupSelector.appendChild(newOption);
  //tableGroupSelector.value = name;
}
tableGroupSelector.addEventListener("change", function (e) {
  setTableG(tableGroupSelector.value);
})
function setTableG(groupName) {
  for (i in tableGroups[currentTableGroup]) {
    tableGroups[currentTableGroup][i].htmlRef?.remove();
  }
  currentTableGroup = groupName;
  for (i in tableGroups[currentTableGroup]) {
    tableGroups[currentTableGroup][i].display();
  }
  tableGroupSelector.value = groupName;
}
