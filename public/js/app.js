let result = "";
fetch("./frontEndData.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    appendData(data);
  })
  .catch(function (err) {
    console.log("error: " + err);
  });
fetch("./fronEndData.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (datas) {
    appendData(datas);
  })
  .catch(function (err) {
    console.log("error: " + err);
  });

function appendDatafriends(data) {
  appendDatastepstotal(data);
  appendDatastepstotal(data);
  appendDatastepstotal(data);
  appendDatastepstotal(data);
  appendDatastepstotal(data);
  appendDatastepstotal(data);
  appendDatastepstotal(data);
  appendDatastepstotal(data);
  appendDatastepstotal(data);
}

function appendDatastepstotal(data) {
  data.forEach(({ ID, Username, avatar, Stepstotal } = rows) => {
    result += `
        <p><img src="${avatar}">, ${Username}: ${Stepstotal}</p>
        `;
  });
  document.querySelector(".contained").innerHTML = result;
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
