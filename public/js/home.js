let result = "";
fetch("./JSON/frontEndDatadaytotals.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (datas) {
    appendDatadailysteps(datas);
  })
  .catch(function (err) {
    console.log("error: " + err);
  });

function appendDatadailysteps(data) {
  data.forEach(
    ({ ID, Username, Avatar, Distance, Stepstoday, Todaytime } = rows) => {
      result += `
        <p><img src="${Avatar}">, ${Username}: ${Stepstoday}</p>
        `;
    },
  );
  document.querySelector(".totals").innerHTML = result;
  result = "";
}
// Search data

const doxfriends = document.getElementById("stalkyourfriends");
const locatedfriend = document.getElementById("getdoxxedlol");
let doxxedfriends = [];

fetch("./JSON/frontEndDatafriendlist.json")
  .then((response) => response.json())
  .then((data) => {
    doxxedfriends = data;
  })
  .catch(function (err) {
    console.log("error: " + err);
  });

doxfriends.addEventListener("input", (victim) => {
  const doxfriend = victim.target.value.toLowerCase().trim();

  if (doxfriend === "") {
    locatedfriend.innerHTML = "";
    return;
  }

  const doxxedfriendo = doxxedfriends.filter((friend) =>
    friend.Username.toLowerCase().includes(doxfriend),
  );

  locatefriend(doxxedfriendo);
});

function locatefriend(doxxedfriend) {
  locatedfriend.innerHTML = "";

  if (doxxedfriend.length === 0) {
    locatedfriend.innerHTML = "<li>No users found</li>";
    //document.querySelector(".locatedfriend").innerHTML = "<p>No users found</p>";
    return;
  }

  doxxedfriend.forEach((friend) => {
    const li = document.createElement("li");
    li.textContent = `${friend.Username}: Steps: ${friend.Stepstotal}, Distance: ${friend.Distance}, Time: ${friend.Totaltime}`;
    locatedfriend.appendChild(li);
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("js/serviceworker.js")
      .then((res) => console.log("service worker registered"))
      .catch((err) => console.log("service worker not registered", err));
  });
}
