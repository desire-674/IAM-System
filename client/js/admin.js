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

<td>

<button onclick="changeRole('${u._id}')">

Change Role

</button>

</td>

<td>
<button onclick="toggleStatus('${u._id}','${u.status}')">
Toggle
</button>
</td>
<td>
<button onclick="deleteUser('${u._id}')">
Delete
</button>
</td>

</tr>

`;

});

}


async function changeRole(id){

const role=prompt("Enter Role");

await fetch(`http://localhost:5000/api/users/role/${id}`,{

method:"PUT",

headers:{

"Content-Type":"application/json",
Authorization:token

},

body:JSON.stringify({role})

});

loadUsers();

}


async function toggleStatus(id,status){

const newStatus=status=="Active"?"Inactive":"Active";

await fetch(`http://localhost:5000/api/users/status/${id}`,{

method:"PUT",

headers:{

"Content-Type":"application/json",
Authorization:token

},

body:JSON.stringify({status:newStatus})

});

loadUsers();

}


function logout(){

localStorage.clear();

window.location="index.html";

}

loadUsers();

async function deleteUser(id){

if(!confirm("Delete Employee?"))
return;

await fetch(`http://localhost:5000/api/users/${id}`,{

method:"DELETE",

headers:{
Authorization:token
}

});

loadUsers();

}