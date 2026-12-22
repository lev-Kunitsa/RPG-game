import './css/style.css';
import play, { createPlayers } from './js/game';

const result = document.querySelector('#result');
const history = document.querySelector('#history');
const summary = document.querySelector('#summary');

function startBattle() {
  const players = createPlayers();
  const rounds = [];
  const winner = play(players, (message, round) => {
    if (round > rounds.length) {
      rounds.push(document.createElement('ol'));
    }

    const entry = document.createElement('li');
    entry.textContent = message;
    rounds[round - 1].append(entry);
  });

  result.textContent = winner.name;
  summary.textContent = `Здоровье: ${winner.life.toFixed(1)} · Мана: ${winner.magic.toFixed(1)} · Оружие: ${winner.weapon.name}`;
  history.replaceChildren();
  rounds.forEach((events, index) => {
    const heading = document.createElement('h3');
    heading.textContent = `Раунд ${index + 1}`;
    history.append(heading, events);
  });
}

document.querySelector('button').addEventListener('click', startBattle);
startBattle();
