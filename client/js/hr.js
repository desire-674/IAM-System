const token=localStorage.getItem("token");

async function loadUsers(){

const res=await fetch("http://localhost:5000/api/users",{

headers:{Authorization:token}

});

const users=await res.json();

const table=document.getElementById("table");

table.innerHTML="";


users.forEach(u=>{

table.innerHTML+=`

<tr>

<td>${u.name}</td>
<td>${u.email}</td>
<td>${u.role}</td>
<td>${u.status}</td>

</tr>

`;

});

}


async function add(){

const name=document.getElementById("name").value;
const email=document.getElementById("email").value;
const password=document.getElementById("password").value;
const role=document.getElementById("role").value;


const res=await fetch("http://localhost:5000/api/auth/register",{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({name,email,password,role})

});


const data=await res.json();

alert(data.msg);

loadUsers();

}


function logout(){

localStorage.clear();

window.location="index.html";

}

loadUsers();