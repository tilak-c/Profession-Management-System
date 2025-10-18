const pMsg=document.getElementById("msg");
const table=document.getElementById("table")
const buttonElement=document.getElementById("submitBtn");

const firstnameInput=document.getElementById("firstname");
const professionInput=document.getElementById("profession");
const ageInput=document.getElementById("age");

buttonElement.addEventListener("click",function(){

    const firstnameValue=firstnameInput.value;
    const professionValue=professionInput.value;
    const ageValue=ageInput.value;

    if(!firstnameValue || !professionValue || !ageValue){
        pMsg.textContent="Error : Please Make sure All the fields are filled before adding in an employee !";
        pMsg.style.color="red";
        return;
    }else{
        pMsg.textContent="Success : Employee Added!";
        pMsg.style.color="green";
   
    const rowLength=table.querySelectorAll('tr').length;
    const row=document.createElement('tr');
    row.style.border="1px solid white";
    row.innerHTML=
    `
    <td>${rowLength+1}</td>
    <td>${firstnameValue}</td>
    <td>${professionValue}</td>
    <td>${ageValue}</td>
    <td><button class="deleteBtn">Delete User</button></td>
    `
    table.appendChild(row);
    firstnameInput.value="";
    professionInput.value="";
    ageInput.value="";

    const deleteBtn=row.querySelector(".deleteBtn");
    deleteBtn.addEventListener("click",function(){
        row.remove();
        updateRowNumbers();
    })
}

})
function updateRowNumbers(){
const rows=table.querySelectorAll("tr");
rows.forEach((row,index)=>{
    row.cells[0].textContent=index+1;
})
}