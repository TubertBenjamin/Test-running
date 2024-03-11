const express = require("express");
const path = require("path");
const cors = require("cors");
const app = express();

// Importing the function objectsAreEqual from myFunction.js
const { objectsAreEqual } = require("./functions"); 

const port = 3004; // Use port port as a default if not set
app.use(express.static("."));
app.use(express.json());
// Enable CORS for all routes (you can customize the options)
app.use(cors());

//  http://127.0.0.1:3004/
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// http://127.0.0.1:3004/signIn
app.get("/signIn", (req, res) => {
  const urlServerMock = `https://75f0e416-402f-4c44-ab46-831e2147361c.mock.pstmn.io`;
  const params = new URLSearchParams(Object.entries(req.query));

  // requete sur les users
  fetch(`${urlServerMock}${"users"}?${params}`)
    .then((response) => {
      if (response.ok) {
        // Response status code is in the 200-299 range
        return response.json();
      } else {
        // Handle non-successful response
        console.error("Request fetch users/ failed with status: " + response.status);
      }
    })
    .then((data) => {
      payload = { email: req.query.email, password: req.query.password };
      mock_response = { email: data.email, password: data.password };

      if (objectsAreEqual(payload, mock_response)) {
        // requete sur les data du user
        fetch(`${urlServerMock}${`users/data`}?${params}`)
          .then((response) => {
            if (response.ok) {
              // Response status code is in the 200-299 range
              return response.json();
            } else {
              // Handle non-successful response
              console.error("Request fetch /users/data failed with status: " + response.status);
            }
          })
          .then((data) => {
            console.log(
              "envoie data user au formulaire pour afficher les films avec image profil"
            );
            res.json(data);
            // Redirect the client to the dashboard page with the retrieved data
           // res.redirect(`/dashboard?userData=${JSON.stringify(data)}`);
            //res.json(`/dashboard?userData=${JSON.stringify(data)}`);
           
          })
          .catch((error) => {
            console.log("error", error);
            res.json({
              status: -1,
              message: "API users/data Connection Error.",
            });
          });
      } else {
        res.json({ status: 0, message: "Credentianls Error." });
      }
    })
    .catch((error) => {
      res.json({ status: -1, message: "API users Connection Error." });
    });
});

app.listen(port);