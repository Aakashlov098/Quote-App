let h1 = document.querySelector("h1");
let p = document.querySelector("p");
let button = document.querySelector("button");
let point = document.querySelector("#Point");
let Quote = document.querySelector("#Quote");

let pointCount = 0;
let quoteCount = 0;

const fetchQuote = async () => {
  const response = await fetch("https://dummyjson.com/quotes/random");
  const data = await response.json();
  h1.innerText = data.quote; 
  p.innerText = data.author;
  pointCount++;
  quoteCount++;
  point.innerText = "Point's :" + pointCount;
  Quote.innerText = "Quote Read's :" + quoteCount;
};

fetchQuote();

button.addEventListener("click", fetchQuote);
