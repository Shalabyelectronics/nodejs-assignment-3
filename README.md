# Assignment 3 — Express

## About this assignment

This assignment covers Node.js internals and a small Express.js user API. The [Part 1 answers](ANSWERS.md) cover the event loop, libuv, and the thread pool. In Part 2, the API stores user records in a JSON object keyed by ID and uses Node.js `fs` streams to read and write the file.

## Course

Part of the **Route Academy Node JS BootCamp (C50)**.

## What I'm practicing

- The Node.js event loop, libuv, and the thread pool
- Express routing, request bodies, path parameters, and query parameters
- File-based persistence and API testing

## Tech stack

- Node.js with its built-in `fs` module
- Express 5
- Postman

## Getting started

With Node.js and npm installed, run these commands from the repository root. The setup was tested with Node.js 24 and npm 11.

```sh
cd express-app
npm ci
npm run dev
```

The server listens on `http://localhost:3000`. Send `GET /user` to check that it can read the records in `users.json`.

## API endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/user` | Add a user with `name`, `age`, and `email`. Duplicate emails are rejected. |
| `PATCH` | `/user/:id` | Update a user's name, age, or email. |
| `DELETE` | `/user/:id` or `/user` | Delete a user. Send `id` in the JSON body when the URL omits it. |
| `GET` | `/user/getByName?name=ali` | Look up a user by name. |
| `GET` | `/user` | List all users. |
| `GET` | `/user/filter?minAge=25` | List users aged 25 or older. |
| `GET` | `/user/:id` | Look up a user by ID. |

## Postman collection

Start the local server and run the requests in collection order on a fresh copy. `Add User` creates the user needed by the requests that follow.

[Download the Postman collection JSON](nodejsAssignment3.postman_collection.json) and import it into Postman.

[Open the Assignment 3 collection in Postman](https://shalabyelectronics-290850.postman.co/workspace/Mohamed-Tareq-Mohamed-Yahia-Sha~e209bf1d-16eb-4495-80ba-f1ec4960cf36/collection/51718478-5b0cfd0a-77de-4fc5-b3bf-9891fe6874c9?action=share&creator=51718478&active-environment=51718478-7f88bdf6-f63a-4581-97eb-c3aa7f60b3b7).

## Bonus

The [Longest Common Prefix solution](bonus.js) passed all 126 test cases. [Accepted submission on LeetCode](https://leetcode.com/problems/longest-common-prefix/submissions/2213102938).

## Project structure

```text
nodeJS_assignment_3/
├── README.md
├── ANSWERS.md      # Written answers for Part 1
├── bonus.js        # Longest Common Prefix solution
├── nodejsAssignment3.postman_collection.json
└── express-app/    # Part 2 API
    ├── index.js
    ├── package.json
    ├── package-lock.json
    └── users.json
```
