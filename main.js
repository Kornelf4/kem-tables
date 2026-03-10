var tables = {};
var failedCalls = [];
fetch("base.csv")
  .then(response => response.text())
  .then(text => {
    addTablesFromString(text);
    /*for (let i = 0; i < 100; i++) {
      document.getElementById("tableListContainer").children[10].click();
    }*/
  });
