let boxes = document.querySelectorAll(".container button");
let trunx = true;

let winner = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((e)=>{
    e.addEventListener("click",()=>{
       if(trunx){
        e.innerHTML = "X";
       }
       else{
        e.innerHTML = "O";
       }
       trunx = !trunx; // switch turn
       e.disabled = true; // disable clicked button
       check(); // check winner/draw
    })
})

function check(){
  for(let i of winner){
      let va1 = boxes[i[0]].innerHTML;
      let va2 = boxes[i[1]].innerHTML;
      let va3 = boxes[i[2]].innerHTML;

      // check winner
      if(va1 !="" && va2 != "" && va3 !="" && va1 === va2 && va2 ===va3){
          alert("Winner: " + va1);
          disableeall();
          return; // stop checking further
      }
  }

  // check draw

let colors = ["red", "blue", "green", "purple", "orange"];
let index = 0;

setInterval(() => {
  document.getElementById("changecolor").style.color = colors[index];
  index = (index + 1) % colors.length; // loop through colors
}, 500); // change every 0.5 sec
setInterval(() => {
  let text = document.getElementById("changecolor");
  text.style.visibility = (text.style.visibility == "hidden") ? "visible" : "hidden";
}, 500); // toggle every 0.5 sec
