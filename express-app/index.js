const express = require("express");
const fs = require("node:fs");
const path = require("node:path");
const app = express();
const PORT = 3000;

// Postman collection for Assignment 3
// https://shalabyelectronics-290850.postman.co/workspace/Mohamed-Tareq-Mohamed-Yahia-Sha~e209bf1d-16eb-4495-80ba-f1ec4960cf36/collection/51718478-5b0cfd0a-77de-4fc5-b3bf-9891fe6874c9?action=share&creator=51718478&active-environment=51718478-7f88bdf6-f63a-4581-97eb-c3aa7f60b3b7

// Healthz Endpoint
app.get("/", (req, res, next) => {
  res.end('{"isHealthz":"true"}');
});

function generateUserID(usersObj) {
  while (true) {
    const randomID = Math.ceil(
      Math.random() * (Object.keys(usersObj).length + 1),
    );
    if (!Object.keys(usersObj).includes(String(randomID))) return randomID;
  }
}

function emailChecker(req, res, next) {
  const { email } = req.body;

  const isUserEmailExist = Object.values(res.locals.users).filter(
    (userObj) => userObj.email === email,
  );
  if (isUserEmailExist.length) {
    res.status(409).json({ message: "Email already exists." });
  } else {
    next();
  }
}

function readFileStream(req, res, next) {
  // Use __dirname to find users.json next to index.js regardless of the working directory.
  const readFile = fs.createReadStream(
    path.resolve(__dirname, "./users.json"),
    { encoding: "utf8" },
  );
  let data = "";
  readFile.on("data", (chunk) => (data += chunk));
  readFile.on("end", () => {
    res.locals.users = JSON.parse(data);
    next();
  });
}

function writeFileStream(req, res, next) {
  const writeFile = fs.createWriteStream(
    path.resolve(__dirname, "./users.json"),
    { encoding: "utf-8" },
  );

  const userData = req.body;
  let usersObj = res.locals.users;
  let userID;

  // before generating user id check if there is a params id
  // in req that mean we need to update existing user data not creating new one

  writeFile.on("finish", () => {
    next();
  });
  if (res.locals.isUserExist && !Object.hasOwn(userData ?? {}, "id")) {
    userID = req.params.id;
    usersObj[userID] = { ...usersObj[userID], ...userData };

    res.locals.isUserUpdated = true;
  } else {
    res.locals.isUserUpdated = false;
  }
  if (req.method === "POST" && !res.locals.isUserExist) {
    userID = String(generateUserID(usersObj));
    usersObj[userID] = { ...userData, id: userID };

    res.locals.isUserAdded = true;
  } else {
    res.locals.isUserAdded = false;
  }
  if (req.method === "DELETE" && res.locals.isUserExist) {
    userID = res.locals.userID;

    delete usersObj[userID];
    res.locals.isUserDeleted = true;
  } else {
    res.locals.isUserDeleted = false;
  }
  writeFile.write(JSON.stringify(usersObj));
  writeFile.end();
}

function userSearchByID(req, res, next) {
  if (req.method === "PATCH" && Object.hasOwn(req.body ?? {}, "id")) {
    res.locals.canPatch = false;
    res.status(400).json({ message: "User id can't be updated!" });
    return;
  }

  if (
    req.method === "DELETE" &&
    !(req.params?.id || Object.hasOwn(req.body ?? {}, "id"))
  ) {
    res.locals.includesID = false;
    res.status(400).json({ message: "Please send user ID" });
    return;
  }
  res.locals.userID = req.body?.id ?? req.params?.id;

  res.locals.canPatch = true;
  const isUserExist = Object.keys(res.locals.users).includes(
    String(req.body?.id ?? req.params?.id),
  );

  if (isUserExist) {
    if (req.method === "POST" && Object.hasOwn(req.body ?? {}, "id")) {
      res.locals.includesID = true;
      res.status(400).json({ message: "user id can't be updated!" });
      return;
    }

    res.locals.isUserExist = true;
  } else {
    res.locals.isUserExist = false;
    res
      .status(404)
      .json({
        message:
          req.method === "GET" ? "User not found." : "User ID not found.",
      });
    return;
  }
  next();
}

function updateUserData(req, res) {
  if (res.locals.isUserUpdated) {
    res.json({
      message: `User ${[...Object.keys(req.body)].join(", ")} updated successfully.`,
    });
  }
}

function userSearchByName(req, res, next) {
  const userObj = Object.values(res.locals.users).find(
    (userObj) => userObj.name === req.query.name,
  );

  if (!userObj) {
    res.status(404).json({ message: "User name not found." });
    return;
  }
  res.locals.userObj = userObj;
  next();
}

function filterByMinAge(req, res, next) {
  const usersArrObj = Object.values(res.locals.users).filter(
    (userObj) => Number(userObj.age) >= req.query.minAge,
  );
  if (!usersArrObj.length) {
    res.json({ message: "no user found" });
    return;
  }
  res.locals.filterByMinAge = usersArrObj;
  next();
}

// Get All users Endpoint to get all users as an array of objects.
app.get("/user", readFileStream, (req, res, next) => {
  res.json(Object.values(res.locals.users));
});



// Post a new user EndPoint
app.post(
  "/user",
  readFileStream,
  express.json(),
  emailChecker,
  writeFileStream,
  (req, res) => {
    if (res.locals.isUserAdded) {
      res.json({ message: "User added successfully." });
    }
  },
);

// Patch an existed user EndPoint
app.patch(
  "/user/:id",
  express.json(),
  readFileStream,
  userSearchByID,
  writeFileStream,
  updateUserData,
);

// Delete an existed user EndPoint
app.delete(
  "/user{/:id}",
  readFileStream,
  express.json(),
  userSearchByID,
  writeFileStream,
  (req, res, next) => {
    if (res.locals.isUserDeleted) {
      res.json({ message: "User deleted successfully." });
    }
  },
);

// Get user by name EndPoint
app.get("/user/getByName", readFileStream, userSearchByName, (req, res) => {
  res.json(res.locals.userObj);
});

// Get users by filter minAge
app.get("/user/filter", readFileStream, filterByMinAge, (req, res) => {
  res.json(res.locals.filterByMinAge);
});

// Get user by id EndPoint
app.get("/user/:id", readFileStream, userSearchByID, (req, res) => {
  if (res.locals.isUserExist) {
    res.json(res.locals.users[req.params.id]);
  }
});

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});


