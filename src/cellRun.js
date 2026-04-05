function getRndInteger(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function dice(numberOfDices, diceFaces) {
    let result = 0;
    for (let i = 0; i < numberOfDices; i++) {
        result += getRndInteger(1, diceFaces)
    }
    return result;
}
function rep(func, amount) {
    let result = "";
    for (let i = 0; i < amount; i++) {
        result += func();
        if (i != amount - 1) result += ", ";
    }
    return result;
}
function T(tableName) {
    return tableGroups[currentTableGroup][tableName].run();
}
function cellRun(instructionString) {
    try {
        let codeString = instructionString;
        codeString = "return " + codeString
            .replace(/_\+/g, "pluszjel")
            .replace(/_-/g, "kötőjel")
            .replace(/ ?([+-\/*&]) ?/g, "$1")
            .replace(/([+\-*\/()]*)([0-9a-zA-Zöüóőúéáűí\[\] :.<>\\;#]+)([+\-*\/()]*)/ig, `$1"$2"$3`)
            .replace(/(?<=[+\-*\/()]|^)"([0-9]+)"(?=[+\-*\/()]|$)/g, `$1`)
            .replace(/"([0-9]+)d([0-9]+)"/g, "dice($1, $2)")
            .replace(/"T"\(/g, "T(")
            .replace(/(T\(.+?\))"x"\((.+?)\)/g, "rep(function() {return $1}, $2)")
            .replace(/\((.+?)\)"x"\((.+?)\)/g, "rep(function() {return $1}, $2)")
            .replace(/&&/g, ` + ", " +`)
            .replace(/&/g, ` + " " +`)
            .replace(/\[/g, "(")
            .replace(/\]/g, ")")
            .replace(/pluszjel/g, "+")
            .replace(/kötőjel/g, "-")
            .replace(/#/g, ",")
        //console.log(codeString)
        let ret = (new Function(codeString))();
        return ret;
    } catch (e) {
        return e;
    }
}
