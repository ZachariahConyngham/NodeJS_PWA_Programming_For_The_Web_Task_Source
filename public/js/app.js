// basic data

let result = "";
fetch("./js/frontEndDatadist.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    appendDatadist(data);
  })
  .catch(function (err) {
    console.log("error: " + err);
  });

fetch("./js/frontEndDatatime.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (datas) {
    appendDatatime(datas);
  })
  .catch(function (err) {
    console.log("error: " + err);
  });

fetch("./js/frontEndDatasteps.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (datas) {
    appendDatasteps(datas);
  })
  .catch(function (err) {
    console.log("error: " + err);
  });

fetch("./js/frontEndDatadaytotals.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (datas) {
    appendDatadailysteps(datas);
  })
  .catch(function (err) {
    console.log("error: " + err);
  });

function appendDatadist(data) {
  data.forEach(({ ID, Username, avatar, Distance } = rows) => {
    result += `
        <p><img src="${avatar}">, ${Username}: ${Distance}</p>
        `;
  });
  document.querySelector(".dist").innerHTML = result;
  result = "";
}

function appendDatadailysteps(data) {
  data.forEach(
    ({ ID, Username, avatar, Distance, Stepstoday, Todaytime } = rows) => {
      result += `
        <p><img src="${avatar}">, ${Username}: ${Stepstoday}</p>
        `;
    },
  );
  document.querySelector(".totals").innerHTML = result;
  result = "";
}

function appendDatatime(data) {
  data.forEach(({ ID, Username, avatar, Totaltime } = rows) => {
    result += `
        <p><img src="${avatar}">, ${Username}: ${Totaltime}</p>
        `;
  });
  document.querySelector(".time").innerHTML = result;
  result = "";
}

function appendDatasteps(data) {
  data.forEach(({ ID, Username, avatar, Stepstotal } = rows) => {
    result += `
        <p><img src="${avatar}">, ${Username}: ${Stepstotal}</p>
        `;
  });
  document.querySelector(".steps").innerHTML = result;
  result = "";
}

// Search data

const doxfriends = document.getElementById("stalkyourfriends");
const locatedfriend = document.getElementById("getdoxxedlol");
let doxxedfriends = [];

fetch("./js/frontEndDatatotals.json")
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

  const doxxedfriend = doxxfriend.filter((friend) =>
    friend.Username.toLowerCase().includes(victim),
  );

  locatefriend(doxxedfriend);
});

function locatefriend(doxxedfriend) {
  doxxedfriend.innerHTML = "";

  if (doxxedfriend.length === 0) {
    doxxedfriend.innerHTML = "<li>No users found</li>";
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
