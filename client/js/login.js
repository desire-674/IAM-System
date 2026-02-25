async function login(){

const email=document.getElementById("email").value;
const password=document.getElementById("password").value;


const res=await fetch("http://localhost:5000/api/auth/login",{

method:"POST",

headers:{"Content-Type":"application/json"},

body:JSON.stringify({email,password})

});

const data=await res.json();


localStorage.setItem("token",data.token);
localStorage.setItem("role",data.role);


if(data.role=="Admin")
window.location="admin.html";

else if(data.role=="HR")
window.location="hr.html";

else
window.location="employee.html";

}