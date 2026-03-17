//var tables = {};
var tableGroups = {};
var currentTableGroup = "";
var failedCalls = [];
fetch("base.csv")
  .then(response => response.text())
  .then(text => {
    addTablesFromString(text, "base.csv");
    tableGroupSelector.value = "base.csv"
    setTableG("base.csv");
  });
var tableGroupSelector = document.getElementById("tableGroupInput");
function addTableGroup(name) {
  tableGroups[name] = {};
  let newOption = document.createElement("option");
  newOption.innerText = name;
  tableGroupSelector.appendChild(newOption);
  //tableGroupSelector.value = name;
}
addTableGroup("base.csv")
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
}
