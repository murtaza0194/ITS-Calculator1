const tempDisplay = document.querySelector("#temp");
const resultDisplay = document.querySelector("#result");
const historyParent = document.querySelector("ul");

const historyList = [];
const operations = ["+", "-", "/", "*", "x"];
let tempInput = "0";

const calcResults = (saveToHistory) => {
  const lastInput = tempInput[tempInput.length - 1];

  if (operations.includes(lastInput)) {
    return;
  }

  //  add to the history list

  if (saveToHistory) {
    historyList.push(tempInput);
    console.log(historyList);

    historyParent.innerHTML = "";
    historyList.forEach((item) => {
      const li = document.createElement("li");

      li.innerHTML = ` <div class="p-5 pb-0 text-white/50 text-right text-3xl">
    ${item}
                    </div>`;

      historyParent.appendChild(li);
    });
  }

  resultDisplay.textContent = eval(tempInput.replace(/x/g, "*"));
};

// Rerender function
const _reRender = () => {
  tempDisplay.textContent = tempInput;

  calcResults();
};

// Rerender by default
_reRender();

const handleButtonPress = (input) => {
  const isOperationPressed = operations.includes(input);
  const isEmptyOutput = resultDisplay.innerHTML === "0";
  const displayText = tempDisplay.innerText;

  if (displayText === "0") {
    tempInput = input;
    _reRender();
    return;
  }

  if (isOperationPressed && !isEmptyOutput) {
    tempInput = resultDisplay.innerText + input;
    _reRender();
    return;
  }

  tempInput = displayText + input;
  _reRender();
};

const scrollable = document.querySelector("#scrollable");

function scrollToBottom() {
  scrollable.scrollTop = scrollable.scrollHeight;
}

// scroll once on page load
scrollToBottom();

// scroll every time content changes
const observer = new MutationObserver(scrollToBottom);
observer.observe(scrollable, { childList: true, subtree: true });

function __isOpChar(ch){ return /[+\-/*x]/.test(ch); }
function __lastSegStart(){
  let i = tempInput.length - 1, depth = 0;
  for (; i >= 0; i--) {
    const ch = tempInput[i];
    if (ch === ")") depth++;
    else if (ch === "(") { if (depth === 0) break; depth--; }
    if (depth === 0 && __isOpChar(ch)) break;
  }
  return i + 1;
}
function __curSeg(){ return tempInput.slice(__lastSegStart()); }
function __replaceSeg(s){
  const start = __lastSegStart();
  tempInput = tempInput.slice(0, start) + s;
  _reRender();
}

function applySqrt(){           
  const seg = __curSeg();
  __replaceSeg(`Math.sqrt(${seg})`); 
}

function applySquare(){          
  const seg = __curSeg();
  __replaceSeg(`(${seg})*(${seg})`); 
}

function backspace(){             
  if (tempInput.length <= 1) tempInput = "0";
  else tempInput = tempInput.slice(0, -1) || "0";
  _reRender();
}

function clearAll(){              
  tempInput = "0";
  historyParent.innerHTML = "";
  _reRender();
}

function applyPercent(){          
  const seg = __curSeg();
  __replaceSeg(`(${seg})/100`);
}
