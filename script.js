let quote = document.querySelector('.quote')
let author = document.querySelector('.author')



const randomQuote = {
quotes : [
"Be yourself; everyone else is already taken.", 
"You miss 100% of the shots you don't take.", 
"I think, therefore I am.",
"The only impossible journey is the one you never begin.", 
"If you get tired, learn to rest, not to quit.",
"Pleasure in the job puts perfection in the work." ,
"Brainy Quote features things happening around me that are very random.", 
"Everything we hear is an opinion, not a fact." ,
"If I'm not back in five minutes, just wait longer." ,
"The way to get started is to quit talking and begin doing.",
"Ignorance is bliss.",
"Strive not to be a success, but rather to be of value.",
"Do what you can, with what you have, where you are." ,
"Procrastination is the art of keeping up with yesterday.", 
"Believe you can and you're halfway there." ,
"The expert in anything was once a beginner." ,
"Life is what happens to you while you're busy making other plans.",
"In the middle of difficulty lies opportunity." ,
"Never re-open old wounds in order to examine their origins." ,
"If you tell the truth, you don't have to remember anything.",
"The most difficult thing is the decision to act, the rest is merely tenacity.",
"Time changes things, but you actually have to change them yourself." ,
"A bird doesn't sing because it has an answer, it sings because it has a song.",
"I like my money where I can see it: hanging in my closet.", 
"Tomorrow belongs to the people who prepare for it today.",
"One day I'm gonna make the onions cry." ,
"If hard work is the key to success, most people would rather pick the lock." ,
"Together we can change the world, just one random act of kindness at a time." ,
"Goals transform a random walk into a chase.",
"You do not find the happy life, you make it."
],


authors : [
    "— Oscar Wilde","— Wayne Gretzky","— René Descartes","— Tony Robbins","— Unknown",
    "— Aristotle","— Sushant Singh Rajput","— Marcus Aurelius","— Ace Ventura","— Walt Disney",
    "— Thomas Gray","— Albert Einstein","— Theodore Roosevelt","— Don Marquis","— Theodore Roosevelt",
    "— Helen Hayes","— John Lennon","— Albert Einstein","— Unknown","— Mark Twain","— Amelia Earhart",
    "— Andy Warhol","— Maya Angelou","— Carrie Bradshaw","— Malcolm X","— Unknown","— Unknown",
    "— Ron Fox","— Mihaly Csikszentmihalyi","— Thomas S. Monson"
],

}

//====================================================================================

//for random quotes
// window.onload = ()=>{
//     let randomNumber = Math.floor(Math.random() * randomQuote.quotes.length)
// quote.textContent = randomQuote.quotes[randomNumber]
// author.textContent = randomQuote.authors[randomNumber]
// }

// setInterval(() => {
// let randomNumber = Math.floor(Math.random() * randomQuote.quotes.length)
// quote.textContent = randomQuote.quotes[randomNumber]
// author.textContent = randomQuote.authors[randomNumber]
// }, 5000)
//====================================================================================
//for pausing the quotes on mouseover and resuming on mouseout

// let currentInterval;
// let num = 1;
// function playQuotes (){
//     if(num === randomQuote.quotes.length){
//         num = 0;
//     }
//     quote.textContent = randomQuote.quotes[num]; 
//     author.textContent = randomQuote.authors[num]
//     num++;
// }
// window.onload = ()=>{
//     quote.textContent  = randomQuote.quotes[0]
//     author.textContent = randomQuote.authors[0]
// }



// function    startQuote(){ 
//     currentInterval = setInterval(() => {playQuotes},5000)
// }

// function stopQuote(){
//     clearInterval(currentInterval)
// }

// startQuote()

// quote.addEventListener('mouseover', stopQuote)
// quote.addEventListener('mouseout', startQuote)
//====================================================================================

//for quotes in order

let num = 1;
window.onload = ()=>{
    quote.textContent  = randomQuote.quotes[0]
    author.textContent = randomQuote.authors[0]
}

setInterval(() => {
    if(num === randomQuote.quotes.length){
        num = 0;
    }
 quote.textContent = randomQuote.quotes[num]; 
 author.textContent = randomQuote.authors[num]
num++;
},5000)

