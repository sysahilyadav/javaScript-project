const thoughts = [
  "Believe in yourself and all that you are.",
  "Small steps every day lead to big changes.",
  "Your only limit is your mindset.",
  "Dream big, start small, act now.",
  "Consistency beats motivation.",
  "Growth begins at the end of your comfort zone.",
  "Do something today your future self will thank you for.",
  "Failure is not the opposite of success, it is part of it.",
  "Stay patient and trust the process.",
  "You are stronger than you think.",
  "Progress, not perfection.",
  "Discipline creates freedom.",
  "Hard work pays off in ways you can’t see yet.",
  "Focus on what you can control.",
  "Every day is a new opportunity.",
  "Believe, act, achieve.",
  "Your effort today shapes your tomorrow.",
  "Success is built one habit at a time.",
  "Turn obstacles into opportunities.",
  "Don’t wait for motivation—create it.",
  "Learn. Improve. Repeat.",
  "Doubt kills more dreams than failure ever will.",
  "Your mindset determines your direction.",
  "Stay hungry for growth.",
  "You are capable of amazing things.",
  "Action cures fear.",
  "Progress is progress, no matter how small.",
  "Make today count.",
  "Push yourself, because no one else will.",
  "Your journey matters."
];

const changingElement=document.querySelector('#quote');
function quoteChanger(){
    
changingElement.innerText=thoughts[Math.floor(Math.random()*thoughts.length)]


}