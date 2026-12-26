const msgField = document.getElementById(`msg`);
const output = document.getElementById(`output`);
const outputMirror = document.getElementById(`output-mirror`);
const charTemplate = document.getElementById(`char-template`);
const rowTemplate = document.getElementById(`row-template`);

const charRows = {
  a: [2,0,0],
  b: [2,2,0],
  c: [3,0,0],
  d: [3,1,0],
  e: [2,1,0],
  f: [3,2,0],
  g: [3,3,0],
  h: [2,3,0],
  i: [1,2,0],
  j: [1,3,0],
  k: [2,0,2],
  l: [2,2,2],
  m: [3,0,2],
  n: [3,1,2],
  o: [2,1,2],
  p: [3,2,2],
  q: [3,3,2],
  r: [2,3,2],
  s: [1,2,2],
  t: [1,3,2],
  u: [2,0,3],
  v: [2,2,3],
  w: [1,3,1],
  x: [3,0,3],
  y: [3,1,3],
  z: [2,1,3],
}

const addEventListeners = () => {
  msgField.addEventListener('input', handleInput);
};

const handleInput = (evt) => {
  const msg = msgField.value.toLowerCase();
  const msgChars = msg.split('');
  const div = document.createElement('div');

  output.innerHTML = '';
  outputMirror.innerHTML = '';

  msgChars.forEach(msgChar => {
    const charElm = charTemplate.content.cloneNode(true);
    const bChar = charElm.querySelector('.braille-char');
    const rChar = charElm.querySelector('.regular-char');
    const rows = bChar.querySelectorAll('.row');
    let regularChar = '&nbsp';

    const currCharRows = charRows[msgChar];// rows for current char
    if (currCharRows) {
      rows.forEach((row, idx) => {
        const rowCode = currCharRows[idx];
        row.classList.add(`row--${rowCode}`);
      });
      rChar.innerHTML = msgChar;
    } else {
      bChar.classList.add('braille-char--empty');
      rChar.innerHTML = regularChar;
    }
    div.appendChild(charElm);
  });
  output.appendChild(div);
  outputMirror.appendChild(div.cloneNode(true));
  

}


const init = () => {
  addEventListeners();
}

init();
