



let state = { count: 0 };

function reducer(currentState, action) {
  switch(action.type) {
    case "increment": return { count: currentState.count + 1 };
    case "decrement": return { count: currentState.count - 1 };
    case "reset":     return { count: 0 };
    default:          return currentState;
  }
}


function dispatch(action) {
  state = reducer(state, action); 
  render(); 
}

const container = document.createElement("div");

const countDisplay = document.createElement("h2");
countDisplay.id = "count";
container.appendChild(countDisplay);


const buttons = [
  { text: "Increment", type: "increment" },
  { text: "Decrement", type: "decrement" },
  { text: "Reset", type: "reset" },
];

buttons.forEach(btn => {
  const button = document.createElement("button");
  button.textContent = btn.text;
  button.addEventListener("click", () => dispatch({ type: btn.type }));
  container.appendChild(button);
});

document.body.appendChild(container);

function render() {
  countDisplay.textContent = `Count: ${state.count}`;
}

render();
