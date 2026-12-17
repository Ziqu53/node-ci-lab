"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { summarize } = require("./index");

test("Пустой список", () => {
  assert.deepEqual(summarize([]), { total: 0, done: 0, active: 0 });
});

test("Заявки с разными статусами", () => {
  assert.deepEqual(summarize([{ done: true }, { done: false }]),
    { total: 2, done: 1, active: 1 });
});
