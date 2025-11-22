async function findUser(){
  const username = document.getElementById("username").value.trim().toLowerCase();
  const result = document.getElementById("result");

  if(username === ""){
    alert("Please enter a username");
    return;
  }

  const response = await fetch("data.json");
  const data = await response.json();

  if(data[username]){
    result.innerHTML = `<b>User:</b> ${username}<br>
                        <b>Number:</b> ${data[username].number}<br>
                        <b>Email:</b> ${data[username].email}`;
  } else {
    result.innerHTML = "<b>No record found!</b>";
  }
}
