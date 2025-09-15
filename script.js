var input=document.getElementById("display");
var string="";
function handleclick(e){
    if(input.innerText==="0"){
        string+=e;
        input.innerText=string;
    }
    else{
        string+=e;
        input.innerText=string;
    }
}

function handleclear(){
    string=""
    input.innerHTML="0";
}
function handledelete(){
    string=string.slice(0,-1)
    input.innerHTML=string||"0";
}
function handleEvelute(){
    input.innerHTML=eval(string);
    
}