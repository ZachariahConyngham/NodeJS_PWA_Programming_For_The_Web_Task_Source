/* Python Implementation, comment out js implementaion below before running

    const spawn = require("child_process").spawn;
    // you can add arguments with spawn('python',["path/to/script.py", arg1, arg2, ...])
    const pythonProcess = spawn('python',["database_manager.py"]);

*/

const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("database/data_source.db");

let leaderboarddaytotals = "[\n";
db.all(
  "SELECT * FROM Personal_data INNER JOIN Fitness_data ON Personal_data.ID=Fitness_data.ID ORDER BY Fitness_Data.Steps_day DESC LIMIT 10",
  function (err, rows) {
    let myCounter = 0;
    rows.forEach(function (row) {
      // console.log(row.extID + ": " + row.name + ": " + row.hyperlink + ": " + row.about + ": " + row.image + ": " + row.language);
      leaderboarddaytotals =
        leaderboarddaytotals +
        '{\n"ID":' +
        row.ID +
        ',\n"Username":"' +
        row.Username +
        '",\n"Email":"' +
        row.Email +
        '",\n"Avatar":"' +
        row.Avatar +
        '",\n"Stepstoday":"' +
        row.Steps_day +
        '",\n"Distance":"' +
        row.Distance +
        '",\n"Todaytime":"' +
        row.Time_day;
      myCounter++;
      if (myCounter == rows.length) {
        leaderboarddaytotals = leaderboarddaytotals + '"\n}\n';
      } else {
        leaderboarddaytotals = leaderboarddaytotals + '"\n},\n';
      }
    });

    // console.log(leaderboardtotals);
    var fs = require("fs");
    fs.writeFile(
      "public/frontEndDatadaytotals.json",
      leaderboarddaytotals + "]",
      function (err) {
        if (err) {
          console.log(err);
        }
      },
    );
  },
);

let friendlist = "[\n";
db.all(
  "SELECT * FROM Personal_data INNER JOIN Fitness_data ON Personal_data.ID=Fitness_data.ID ORDER BY Fitness_Data.Steps_day",
  function (err, rows) {
    let myCounter = 0;
    rows.forEach(function (row) {
      // console.log(row.extID + ": " + row.name + ": " + row.hyperlink + ": " + row.about + ": " + row.image + ": " + row.language);
      friendlist =
        friendlist +
        '{\n"ID":' +
        row.ID +
        ',\n"Username":"' +
        row.Username +
        '",\n"Email":"' +
        row.Email +
        '",\n"Avatar":"' +
        row.Avatar +
        '",\n"Stepstotal":"' +
        row.Steps_total +
        '",\n"Distance":"' +
        row.Distance +
        '",\n"Totaltime":"' +
        row.Time_total;
      myCounter++;
      if (myCounter == rows.length) {
        friendlist = friendlist + '"\n}\n';
      } else {
        friendlist = friendlist + '"\n},\n';
      }
    });

    // console.log(leaderboardtotals);
    var fs = require("fs");
    fs.writeFile(
      "public/frontEndDatafriendlist.json",
      friendlist + "]",
      function (err) {
        if (err) {
          console.log(err);
        }
      },
    );
  },
);

let mystepstotal = "[\n";
db.all(
  "SELECT * FROM Personal_data INNER JOIN Fitness_data ON Personal_data.ID=Fitness_data.ID ORDER BY Fitness_Data.Steps_total DESC LIMIT 10",
  function (err, rows) {
    let myCounter = 0;
    rows.forEach(function (row) {
      // console.log(row.extID + ": " + row.name + ": " + row.hyperlink + ": " + row.about + ": " + row.image + ": " + row.language);
      mystepstotal =
        mystepstotal +
        '{\n"ID":' +
        row.ID +
        ',\n"Username":"' +
        row.Username +
        '",\n"Email":"' +
        row.Email +
        '",\n"Avatar":"' +
        row.Avatar +
        '",\n"Stepstotal":"' +
        row.Steps_total;
      myCounter++;
      if (myCounter == rows.length) {
        mystepstotal = mystepstotal + '"\n}\n';
      } else {
        mystepstotal = mystepstotal + '"\n},\n';
      }
    });

    // console.log(mystepstotal);
    var fs = require("fs");
    fs.writeFile(
      "public/frontEndDatasteps.json",
      mystepstotal + "]",
      function (err) {
        if (err) {
          console.log(err);
        }
      },
    );
  },
);

let mydistance = "[\n";
db.all(
  "SELECT * FROM Personal_data INNER JOIN Fitness_data ON Personal_data.ID=Fitness_data.ID ORDER BY Fitness_Data.Distance DESC LIMIT 10",
  function (err, rows) {
    let myCounter = 0;
    rows.forEach(function (row) {
      // console.log(row.extID + ": " + row.name + ": " + row.hyperlink + ": " + row.about + ": " + row.image + ": " + row.language);
      mydistance =
        mydistance +
        '{\n"ID":' +
        row.ID +
        ',\n"Username":"' +
        row.Username +
        '",\n"Email":"' +
        row.Email +
        '",\n"Avatar":"' +
        row.Avatar +
        '",\n"Distance":"' +
        row.Distance;
      myCounter++;
      if (myCounter == rows.length) {
        mydistance = mydistance + '"\n}\n';
      } else {
        mydistance = mydistance + '"\n},\n';
      }
    });

    // console.log(myString);
    var fs = require("fs");
    fs.writeFile(
      "public/frontEndDatadist.json",
      mydistance + "]",
      function (err) {
        if (err) {
          console.log(err);
        }
      },
    );
  },
);

let mytimetotal = "[\n";
db.all(
  "SELECT * FROM Personal_data INNER JOIN Fitness_data ON Personal_data.ID=Fitness_data.ID ORDER BY Fitness_Data.Time_total DESC LIMIT 10",
  function (err, rows) {
    let myCounter = 0;
    rows.forEach(function (row) {
      // console.log(row.extID + ": " + row.name + ": " + row.hyperlink + ": " + row.about + ": " + row.image + ": " + row.language);
      mytimetotal =
        mytimetotal +
        '{\n"ID":' +
        row.ID +
        ',\n"Username":"' +
        row.Username +
        '",\n"Email":"' +
        row.Email +
        '",\n"Avatar":"' +
        row.Avatar +
        '",\n"Totaltime":"' +
        row.Time_total;
      myCounter++;
      if (myCounter == rows.length) {
        mytimetotal = mytimetotal + '"\n}\n';
      } else {
        mytimetotal = mytimetotal + '"\n},\n';
      }
    });

    // console.log(myString);
    var fs = require("fs");
    fs.writeFile(
      "public/frontEndDatatime.json",
      mytimetotal + "]",
      function (err) {
        if (err) {
          console.log(err);
        }
      },
    );
  },
);

/*
let mytimetotal = "[\n";
db.all(
  "SELECT * FROM Personal_data INNER JOIN Fitness_data ON Personal_data.ID=Fitness_data.ID",
  function (err, rows) {
    let myCounter = 0;
    rows.forEach(function (row) {
      // console.log(row.extID + ": " + row.name + ": " + row.hyperlink + ": " + row.about + ": " + row.image + ": " + row.language);
      mytimetotal =
        mytimetotal +
        '{\n"ID":' +
        row.ID +
        ',\n"Username":"' +
        row.Username +
        '",\n"Email":"' +
        row.Email +
        '",\n"Avatar":"' +
        row.Avatar +
        '",\n"Stepstotal":"' +
        row.Steps_total +
        '",\n"Stepsmonth":"' +
        row.Steps_month +
        '",\n"Stepsweek":"' +
        row.Steps_week +
        '",\n"Stepsday":"' +
        row.Steps_day +
        '",\n"Distance":"' +
        row.Distance +
        '",\n"Totaltime":"' +
        row.Time_total +
        '",\n"Monthtime":"' +
        row.Time_month +
        '",\n"Weektime":"' +
        row.Time_week +
        '",\n"Daytime":"' +
        row.Time_day;
      myCounter++;
      if (myCounter == rows.length) {
        mytimetotal = mytimetotal + '"\n}\n';
      } else {
        mytimetotal = mytimetotal + '"\n},\n';
      }
    });

*/

const express = require("express");
const path = require("path");
const app = express();
app.use(express.static(path.join(__dirname, "public")));
let bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({ extended: false }));

app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "public/index.html"));
  res.sendFile(path.join(__dirname, "public/friends.html"));
  res.sendFile(path.join(__dirname, "public/leaderboard.html"));
  res.sendFile(path.join(__dirname, "public/mystats.html"));
});

app.get("/api/search", async (req, res) => {
  const searchTerm = req.query.q || "";

  try {
    let query = "SELECT * FROM your_table LIMIT 50";
    let params = [];

    // If a search term IS provided, filter the SQL query
    if (searchTerm && searchTerm.trim() !== "") {
      query =
        "SELECT Personal_Data.Username, Personal_Data.Avatar, Fitness_Data.Steps_total FROM Personal_Data INNER JOIN Fitness_Data ON Personal_Data.ID=Fitness_Data.ID ORDER BY Fitness_Data.Steps_total DESC; ?";
      params = [`%${searchTerm}%`]; // Note: Use $1 instead of ? if using PostgreSQL
    }

    const [rows] = await db.execute(query, params);
    res.json(rows); // Send the SQL results back as JSON
  } catch (err) {
    res.status(500).json({ error: "Database query failed" });
  }
});

app.post("/add.html", function (req, res) {
  db.serialize(() => {
    db.run(
      "INSERT INTO contact_list(email,name) VALUES(?,?)",
      [req.body.email, req.body.name],
      function (err) {
        if (err) {
          return console.log(err.message);
        }
        res.send(
          "Thank you " +
            req.body.name +
            " we have added your email " +
            req.body.email +
            " to our distribution list.",
        );
      },
    );
  });
});

app.listen(8888, () =>
  console.log(
    "Server is running on Port 8888, visit http://localhost:8888/ or http://127.0.0.1:8888 to access your website",
  ),
);
