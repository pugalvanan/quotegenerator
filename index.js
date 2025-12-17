const quotes1 = [
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "Learning to code is like learning a new language—it opens doors to endless possibilities.",
  "In the middle of difficulty lies opportunity.",
  "Hard work beats talent when talent doesn’t work hard.",
  "Technology is best when it brings people together.",
  "Dream big, start small, and act now.",
  "Your future is created by what you do today, not tomorrow.",
  "Mistakes are proof that you are trying.",
  "Consistency turns small efforts into great results.",
  "Believe in yourself, even when no one else does."
];

const quotes=document.getElementById("quote");
const visited=new Set();
function quoteGenerator()
{
   if(visited.size==quotes1.length)
{
    visited.clear();
}
while(true)
{
    const randomInd=Math.floor(Math.random()*quotes1.length);
    if(visited.has(randomInd)) continue;
    quotes.innerHTML=quotes1[randomInd];
    visited.add(randomInd);
    break;
}



}