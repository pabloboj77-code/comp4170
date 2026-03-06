import express from "express";

const app = express();
const port = 3000;

// connect the database

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));


app.get("/", (req, res) => {
  res.render("home.ejs");
});

app.get("/login", (req, res) => {
  res.render("login.ejs");
});

app.get("/register", (req, res) => {
  res.render("register.ejs");
});

app.post("/register", async (req, res) => {

      /* Implement the endpoint following the comments

      // Get email and password from request body
           

      try {
        // Check if email already exists in the database
          

        // If email exists, send a response indicating it exists

        // If email doesn't exist, insert new user into the database and the show the secret

        }
      } 
      // Catch any errors that occur during the process
      catch (err) {
        // Log the error
        console.log(err);
      }

         
      */
});

app.post("/login", async (req, res) => {

    /*
      // Extract email and password from request body


      try {
        // Query the database for user with provided email

        // If user with provided email exists, then extract user details from query result
                // then check if provided password matches stored password, 
                // show secrets page if password matches, send "Incorrect Password" message if password doesn't match
        
        // If no user found with provided email, then send "User not found" message 
        }
      } catch (err) {
        // Log any errors that occur during the database query
        console.log(err);
      }

      */
     
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
