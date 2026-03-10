class Token {
    constructor(value, left, right) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}
class AddToken extends Token {
    constructor(left, right) {
        super("+", left, right);
    }
}
class MinusToken extends Token {
    constructor(left, right) {
        super("-", left, right);
    }
}
class MulToken extends Token {
    constructor(left, right) {
        super("*", left, right);
    }
}
class DivToken extends Token {
    constructor(left, right) {
        super("/", left, right);
    }
}
class DiceToken extends Token {
    constructor(left, right) {
        super("d", left, right);
    }
}
class BracketToken extends Token {
    constructor(left, right) {
        super("(", undefined, right);
    }
}
class TableToken extends Token {
    constructor(left, right) {
        super("T", left);
    }
}
let tokenSeq = {
    "+": 1,
    "-": 1,
    "/": 2,
    "*": 2,
    "(": 3,

}
function parseCellCont(rawString) {
    let buffer = rawString.split("");
    let result = null;
    //If its in a bracket wrap it in bracketToken
    if(buffer[0] == "(") return new BracketToken(undefined, buffer.slice(1, -1));
    //Find the biggest top bracket token
    let bracketNum = 0;
    let maxVal = 0;
    let maxIndex = 0;
    for(let i = 0; i <buffer.length; i++) {
        if(buffer[i] == "(") {
            bracketNum++;
        }
        if(buffer[i] == ")") {
            bracketNum--;
        }
        if(bracketNum == 0 && tokenSeq[buffer[i]] > maxVal) {
            maxIndex = i;
            maxVal = tokenSeq[buffer[i]];
        }
    }
    let nextToken = buffer[maxIndex];
    let leftSideBuffer = buffer.slice(0, maxIndex);
    let rightSideBuffer = buffer.slice(maxIndex + 1);
}