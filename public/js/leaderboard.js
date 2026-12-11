// basic data

let result = "";
fetch("./frontEndDatadist.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    appendDatadist(data);
  })
  .catch(function (err) {
    console.log("error: " + err);
  });

fetch("./frontEndDatatime.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (datas) {
    appendDatatime(datas);
  })
  .catch(function (err) {
    console.log("error: " + err);
  });

fetch("./frontEndDatasteps.json")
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
  data.forEach(({ ID, Username, avatar, Distance } = rows) => {
    result += `
        <p><img src="${avatar}">, ${Username}: ${Distance}</p>
        `;
  });
  document.querySelector(".dist").innerHTML = result;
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

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("js/serviceworker.js")
      .then((res) => console.log("service worker registered"))
      .catch((err) => console.log("service worker not registered", err));
  });
}
