function copy(text) {
  let textArea = document.createElement("textArea");
  textArea.value = text;
  document.body.append(textArea);
  textArea.select();
  document.execCommand("copy");
  textArea.remove();
}
document.getElementById("copyLatest").onclick = function () {
  copy(document.getElementById("latestResultContainer").innerText);
}
document.getElementById("delLatest").onclick = function () {
  document.getElementById("latestResultContainer").innerText = "";
}
document.getElementById("delAll").onclick = function () {
  document.getElementById("resultHistoryContainer").innerHTML = "";
}
document.getElementById("copyAll").onclick = function () {
  let ch = document.getElementById("resultHistoryContainer").children;
  let buffer = "";
  for (let i = 0; i < ch.length; i++) {
    buffer += ch[i].innerText;
    if (i != ch.length - 1) buffer += "\n===\n";
  }
  copy(buffer);
}
