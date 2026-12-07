// bets kings and always bluffs jacks, checks and calls with queens
export function act(state) {
  const last = state.history.at(-1);

  if (last === "bet") {
    return state.card === "J" ? "fold" : "call";
  }

  return state.card === "Q" ? "check" : "bet";
}
