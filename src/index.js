"use strict";

function summarize(tasks) {
  const total = tasks.length;
  const done = tasks.filter(task => task.done).length;
  return { total, done, active: total - done };
}

if (require.main === module) {
  const tasks = [{ done: true }, { done: false }, { done: false }];
  console.log(summarize(tasks));
}

module.exports = { summarize };
