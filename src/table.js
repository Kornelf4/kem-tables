class Cell {
    constructor(min, max, content) {
        this.min = min;
        this.max = max;
        this.content = content;
    }
    run() {
        //console.log("Exec: " + this.content);
        return cellRun(this.content);
    }
}
class Table {
    constructor(name, cells, isVisible, tableGroup, diceN, diceSides, displayName) {
        this.name = name;
        this.cells = cells;
        this.isVisible = isVisible;
        this.tableGroup = tableGroup;
        this.diceSides = diceSides;
        this.diceN = diceN;
        this.displayName = displayName;
        //this.display();
        if (tableGroups[tableGroup]?.[this.name]) {
            tableGroups[tableGroup]?.[this.name].remove();
        }
        tableGroups[tableGroup][this.name] = this;
    }
    display() {
        if (this.isVisible) {
            this.htmlRef = document.createElement("div");
            this.htmlRef.classList.add("tableElem");
            this.htmlRef.innerText = (this.displayName ?? this.name).replaceAll("#", ",");
            this.htmlRef.onclick = () => {
                let res = this.run();
                let resStr = res.replace(/semmi(, )?/ig, "").replaceAll("\\", "\n");
                resStr = resStr == "" ? "Semmi" : resStr;
                displayResult(resStr);
            }
            document.getElementById("tableListContainer").appendChild(this.htmlRef);
        }
    }
    remove() {
        if (this.isVisible) this.htmlRef.remove();
        delete tableGroups[this.tableGroup][this.name];
    }
    run() {
        let rand = dice(this.diceN, this.diceSides);
        for (let i = 0; i < this.cells.length; i++) {
            if ((this.cells[i].min <= rand && this.cells[i].max >= rand) || (this.cells[i].min == rand && this.cells[i].max === undefined)) {
                let ret = this.cells[i].run();
                if (typeof ret == "object") {
                    alert(`Hiba történt a ${this.name} nevű táblázat ${this.cells[i].min}-${this.cells[i].max} intervallumú cellájanak futtatásakor.`)
                }
                return ret;
            }
        }
    }
}
