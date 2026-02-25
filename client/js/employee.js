const token=localStorage.getItem("token");

async function load(){

const res=await fetch("http://localhost:5000/api/users/me",{

headers:{Authorization:token}

});

const u=await res.json();

document.getElementById("profile").innerHTML=`

Name: ${u.name}<br>
Email: ${u.email}<br>
Role: ${u.role}<br>
Status: ${u.status}

`;

}


function logout(){

localStorage.clear();

window.location="index.html";

}

load();