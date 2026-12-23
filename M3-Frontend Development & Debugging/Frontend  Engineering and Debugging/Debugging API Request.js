// https://jsonplaceholder.typicode.com/users -  we will use this API 

const button=document.getElementById("loadBtn");

const users=document.getElementById("users");

const status=document.getElementById("status");

button.addEventListener("click",loadUsers);

function loadUsers(){

status.innerText="Loading users...";

users.innerHTML="";

fetch("https://jsonplaceholder.typicode.com/users")

.then(response=>response.json())

.then(data=>{

status.innerText="Users Loaded Successfully";

data.forEach(user=>{

const card=document.createElement("div");

card.className="card";

        card.innerHTML=`
        <h3>${user.name}</h3>
        <p>${user.email}</p>
        <p>${user.phone}</p>
        `;

users.appendChild(card);

});

})

.catch(()=>{

status.innerText="Failed to Load Users";

});

}