let input=document.getElementById("input"); //what id you mention in html give that crtly
let addBtn=document.getElementById("addbtn");
let list=document.getElementById("list");
addBtn.addEventListener("click",addtask);
function addtask(){
    if(input.value===""){
        alert("Entet Task");
        return;
    }
    let listcreate=document.createElement("li");//js dynamically create but not shown in page
//<li> </li>

    listcreate.innerText=input.value;//task added inside list

    //<li> read book </li>
    
    listcreate.addEventListener("click",()=>{
        listcreate.classList.toggle("Done");
    });//now li created in memory not added to DOM SO,
    list.appendChild(listcreate);//now visible in page
//Note:list we use in html <ul id="list"></ul>
    let delBtn=document.createElement("button");
    delBtn.innerText="X";// here it create x button
    delBtn.addEventListener("click",(event)=>{//when click x remove by this function
        event.stopPropagation();
        listcreate.remove();
    });
   listcreate.appendChild(delBtn);
   input.value="";

}