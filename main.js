//1

function extractNumbers(str) {
  const matches = str.match(/\d+/g);
  return matches ? matches.map(Number) : [];
}

console.log(extractNumbers("a1fg5hj6")); // вернет [1, 5, 6]

console.log(extractNumbers("wert 500 items for 20 nurkyz")); 
//2
function printFibonacci(a = 0, b = 1) {
  if (a > 144) return;
  console.log(a);
  setTimeout(() => {
    printFibonacci(b, a + b);
  }, 1000);
}
printFibonacci();

//3
async function fetchProductTitles() {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    const data = await response.json();
    data.forEach(product => console.log(product.title));
  } catch (error) {
    console.log('Ошибка:', error);
  }
}
fetchProductTitles();

//4
const div = document.querySelector('div');

div.addEventListener('click', (event) => {
  if (event.target.tagName === 'BUTTON') {
    document.body.style.backgroundColor = event.target.innerText;
  }
});

//5
const toggleBtn = document.querySelector('#qwerty-btn');
const square = document.querySelector('#square');

toggleBtn.addEventListener('click', () => {
  if (square.style.display === 'none') {
    square.style.display = 'block';
  } else {
    square.style.display = 'none';
  }
});

//6
const counterElement = document.querySelector('#number');
let num = 0;
const interval = setInterval(() => {
  num++;
  counterElement.innerText = num;
  if (num >= 100) {
    clearInterval(interval);
  }
}, 1);

//7
const jsonBtn = document.querySelector('#json-btn');

jsonBtn.addEventListener('click', async () => {
  try {
    const response = await fetch('data.json');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log('Ошибка:', error);
  }
});
