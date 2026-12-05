import assert from "node:assert/strict";
import { test } from "node:test";
import { getUserByEmail, getUsers } from "./user.service.js";

test("getUsers returns the users", () => {
  assert.deepEqual(getUsers(), [
    { name: "User 1", email: "user1@example.com" },
    { name: "User 2", email: "user2@example.com" },
  ]);
});

test("getUserByEmail finds a user", () => {
  assert.deepEqual(getUserByEmail("user1@example.com"), {
    name: "User 1",
    email: "user1@example.com",
  });
});

test("getUserByEmail returns null when no user matches", () => {
  assert.equal(getUserByEmail("missing@example.com"), null);
});