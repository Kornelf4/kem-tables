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
    constructor(name, cells, isVisible) {
        this.name = name;
        this.cells = cells;
        this.isVisible = isVisible;
        if (this.isVisible) {
            this.htmlRef = document.createElement("div");
            this.htmlRef.classList.add("tableElem");
            this.htmlRef.innerText = this.name;
            this.htmlRef.onclick = () => {
                let res = this.run();
                let resStr = res.replace(/semmi(, )?/ig, "").replaceAll("\\", "\n");
                resStr = resStr == "" ? "Semmi" : resStr;
                displayResult(resStr);
            }
            document.getElementById("tableListContainer").appendChild(this.htmlRef);
        }
        if (tables[this.name]) {
            tables[this.name].remove();
        }
        tables[this.name] = this;
    }
    remove() {
        if (this.isVisible) this.htmlRef.remove();
        delete tables[this.name];
    }
    run() {
        let rand = Math.floor(Math.random() * 100) + 1;
        for (let i = 0; i < this.cells.length; i++) {
            if ((this.cells[i].min <= rand && this.cells[i].max >= rand) || (this.cells[i].min == rand && this.cells[i].max === undefined)) {
                return this.cells[i].run();
            }
        }
    }
}
