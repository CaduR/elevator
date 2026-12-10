const elevator = document.querySelector("#elevator");
const FLOOR_HEIGHT = 80;

function moveElevatorTo(floor) {
  const offset = (floor - 1) * FLOOR_HEIGHT;
  elevator.style.transform = `translateY(-${offset}px)`
}

const state = {
  currentFloor: 1,
  status: "idle", // idle / moving / doorsOpen
  calls: [],
  destinations: [],
};

const statusEl = document.querySelector("#status");

function render() {
  moveElevatorTo(state.currentFloor);

  if (state.status === "moving") {
    statusEl.textContent = `Indo para o ${state.currentFloor}º andar...`;
  } else if (state.status === "doorsOpen") {
    statusEl.textContent = `Portas abertas no ${state.currentFloor}º andar`;
  } else {
    statusEl.textContent = `Parado no ${state.currentFloor}º andar`;
  }
}

const floorsEl = document.querySelector(".floors");
const panelEl = document.querySelector(".panel-buttons");

floorsEl.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-floor]");
  if (!button) return;

  const floor = Number(button.dataset.floor);
  const direction = button.dataset.direction;

  const alreadyQueue = state.calls.some(
    (call) => call.floor === floor && call.direction === direction
  );
  if (alreadyQueue) return;

  state.calls.push({ floor, direction });
  console.log("fila:", state.calls);

  processNextCall();
});


  const MOVIE_TIME = 400; // deve bater com o transition do CSS (0.4s)
  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function processNextCall() {
    if (state.status !== "idle") return;
    if (state.calls.length === 0) return;

    const call = state.calls.shift();
    console.log("atendendo", call);

    state.currentFloor = call.floor;
    state.status = "moving";
    render();

    await delay(MOVIE_TIME);

    state.status = "idle";
    render();

    processNextCall();
  }


panelEl.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-floor]");
  if (!button) return;

  const floor = Number(button.dataset.floor);

  console.log("painel:", floor);
});