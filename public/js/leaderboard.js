// basic data

let result = "";
fetch("./JSON/frontEndDatadist.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    appendDatadist(data);
  })
  .catch(function (err) {
    console.log("error: " + err);
  });

fetch("./JSON/frontEndDatatime.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (datas) {
    appendDatatime(datas);
  })
  .catch(function (err) {
    console.log("error: " + err);
  });

fetch("./JSON/frontEndDatasteps.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (datas) {
    appendDatasteps(datas);
  })
  .catch(function (err) {
    console.log("error: " + err);
  });

function appendDatadist(data) {
  data.forEach(({ ID, Username, Avatar, Distance } = rows) => {
    result += `
        <p><img src="${Avatar}">, ${Username}: ${Distance}</p>
        `;
  });
  document.querySelector(".dist").innerHTML = result;
  result = "";
}

function appendDatatime(data) {
  data.forEach(({ ID, Username, Avatar, Totaltime } = rows) => {
    result += `
        <p><img src="${Avatar}">, ${Username}: ${Totaltime}</p>
        `;
  });
  document.querySelector(".time").innerHTML = result;
  result = "";
}

function appendDatasteps(data) {
  data.forEach(({ ID, Username, Avatar, Stepstotal } = rows) => {
    result += `
        <p><img src="${Avatar}">, ${Username}: ${Stepstotal}</p>
        `;
  });
  document.querySelector(".steps").innerHTML = result;
  result = "";
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("js/serviceworker.js")
      .then((res) => console.log("service worker registered"))
      .catch((err) => console.log("service worker not registered", err));
  });
}
