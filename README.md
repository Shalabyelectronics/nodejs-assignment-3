# Assignment 3 — Express

## About this assignment

This assignment covers Node.js internals and a small Express.js user API. The API uses a JSON file for persistence, with requests tested in Postman. An optional LeetCode problem is submitted in a separate file.

## Course

Part of the **Route Academy Node JS BootCamp (C50)**.

## What I'm practicing

- The Node.js event loop, libuv, and the thread pool
- Express routing, request bodies, path parameters, and query parameters
- File-based persistence and API testing

## Tech stack

- Node.js with its built-in `fs` module
- Express.js
- Postman

## Getting started

Run these commands from the repository root.

```sh
cd express-app
npm ci
npm run dev
```

The server listens on `http://localhost:3000`. Send `GET /user` to check that it can read the records in `users.json`.

## Postman collection

[Open the Assignment 3 collection in Postman](https://shalabyelectronics-290850.postman.co/workspace/Mohamed-Tareq-Mohamed-Yahia-Sha~e209bf1d-16eb-4495-80ba-f1ec4960cf36/collection/51718478-5b0cfd0a-77de-4fc5-b3bf-9891fe6874c9?action=share&creator=51718478&active-environment=51718478-7f88bdf6-f63a-4581-97eb-c3aa7f60b3b7).

## Project structure

```text
nodeJS_assignment_3/
├── README.md
├── ANSWERS.md      # Written answers for Part 1
└── express-app/    # Part 2 API
    ├── index.js
    ├── package.json
    ├── package-lock.json
    └── users.json
```
