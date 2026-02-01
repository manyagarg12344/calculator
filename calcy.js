function into(a) {
    text = document.getElementById('display').value
    let last = text[text.length - 1]

    if (text == 0) {
        if (a == ')' || a == '+' || a == '-' || a == '*' || a == '/' || a == '.') {
            document.myform.txt.value = '0'
        }
        else {
            document.myform.txt.value = a
        }
    }
    else if (last == '.' && (a == '.' || a == '+' || a == '-' || a == '*' || a == '/' || a == '(' || a == ')')) {
        document.myform.txt.value = document.getElementById('display').value
    }
    else if (last == '+' || last == '/' || last == '*' || last == '-') {
        let x = document.getElementById('display').value
        y = x.slice(0, -1)
        if (a == '+' || a == '-' || a == '*' || a == '/') {
            document.myform.txt.value = y.concat(a)
            // exit
        }
        else if (a == '.' || a == ')') {
            document.myform.txt.value = x
        }
        else {
            document.myform.txt.value += a
        }
    }
    else {
        document.myform.txt.value += a
    }
}

result = () => {
    document.myform.txt.value = eval(document.getElementById('display').value)
}
clr = () => {
    document.myform.txt.value = "";
}
delt = () => {
    text = document.getElementById('display').value;
    document.myform.txt.value = text.substr(0, text.length - 1);
    // document.myform.txt.value= text.slice(0,-1)
}

sqRoot = () => {
    document.myform.txt.value = Math.sqrt(document.getElementById('display').value);
}

prct = () => {
    document.myform.txt.value = eval(document.getElementById('display').value) / 100;
}
sign=()=>{
    let text = document.getElementById('display').value
    let t = text.substr(0,1)
    let s = '-'
    if (t == "-")
    {
        document.myform.txt.value = text.substr(1,text.length)
    }
    else{   
        document.myform.txt.value = s.concat(text)
    }
}