let boxes = document.querySelectorAll(".box");//access all bodxes
let resetBtn= document.querySelector("#reset-btn");
let newbtn= document.querySelector("#new-btn");
let msgContainer= document.querySelector(".msg-container");
let msg= document.querySelector("#msg");

let turnO =true;//player x,palyer o
const winPaatterns=[
  [1,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,4,6],
  [2,5,8],
  [3,4,5],
  [6,7,8],
];

  const resetGame = () =>{
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
  };

 
boxes.forEach((box) => {
    box.addEventListener("click", () =>{
        
        if(turnO){// player O
            box.innerText ="O";
            turnO =false;
        }else { //player X
            box.innerText ="X";
            turnO= true;
        }
        box.disabled= true;//it will c not change again after clicking once
        CheckWinner();
    });
   
    });

    const disableBoxes =()=>{
     for (let box of boxes){
        box.disabled = true;
     }
    };

    const enableBoxes =()=>{
     for (let box of boxes){
        box.disabled = false;
        box.innerText="";
     }
    }
          
    const showWinner = (winner) =>{
      msg.innerText=`Congratulations , Winner is ${winner}`;
      msgContainer.classList.remove("hide");
      disableBoxes();
    }
      
    const CheckWinner =() =>{
        for (pattern of winPaatterns){
            
        let pos1val = boxes[pattern[0]].innerText;
         let pos2val = boxes[pattern[1]].innerText;
             let pos3val = boxes[pattern[2]].innerText;

             if( pos1val !="" && pos2val !="" && pos3val !=""){
                if (pos1val === pos2val && pos2val === pos3val){
                 
                  showWinner(pos1val);
                  
                }
             }

        }
};
   
newbtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
