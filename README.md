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
