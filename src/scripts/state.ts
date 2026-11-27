import { offers, OFFER_MINUTES, type ProductId, type StepId } from '../data/funnel';

/*
 * Funnel state for the demo: who signed up, what they bought and which steps they reached.
 * Stored in localStorage when available; everything still works for a single page view without it.
 */

type State = {
  lead: { name: string; email: string } | null;
  purchased: ProductId[];
  reached: StepId[];
  offerDeadline: number | null;
};

const KEY = 'launch-lab-funnel';
const empty = (): State => ({ lead: null, purchased: [], reached: [], offerDeadline: null });

function load(): State {
  try {
    return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return empty();
  }
}

let state = load();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage blocked: keep going in memory
  }
}

export const getState = () => state;

export function setLead(name: string, email: string) {
  state.lead = { name, email };
  save();
}

export function reach(step: StepId) {
  if (!state.reached.includes(step)) state.reached.push(step);
  save();
}

export function buy(...ids: ProductId[]) {
  ids.forEach((id) => !state.purchased.includes(id) && state.purchased.push(id));
  save();
}

/** Starts the one-time-offer clock on first view and returns its deadline. */
export function offerDeadline() {
  if (!state.offerDeadline) {
    state.offerDeadline = Date.now() + OFFER_MINUTES * 60_000;
    save();
  }
  return state.offerDeadline;
}

export function reset() {
  state = empty();
  save();
}

export const firstName = () => state.lead?.name.split(' ')[0] || 'friend';
export const total = () => state.purchased.reduce((sum, id) => sum + offers[id].price, 0);
