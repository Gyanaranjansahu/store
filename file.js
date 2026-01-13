let button=document.querySelector(".humburger");
let list=document.querySelector("ul");
let submit=document.getElementById("submit");
let reset=document.getElementById("reset");
let form=document.querySelector('form')
let name=document.getElementById("name");
let pass=document.getElementById("pass");
button.addEventListener('click',()=>{
    Data();
    
})
function Data(){
    let value=true;
    if(value==true){
list.classList.toggle("table");
    button.classList.toggle("check");
    value=false
    }
}


form.addEventListener('submit',(e)=>{
    e.preventDefault();

    const store={
        Name:"",
        password:""

    };
store.Name=name.value
store.password=pass.value
    console.log(store);
    
})
submit.addEventListener('click',()=>{
    alert(`${name.value}.${pass.value} stored.....`)
})

reset.addEventListener("click",()=>{
      clear();
})
function clear(){
       const store={
        Name:"",
        password:""

    };
    console.log(store);
    name.value=""
    pass.value=""
    
}