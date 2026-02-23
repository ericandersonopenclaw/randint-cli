#!/usr/bin/env bun
const a = parseInt(process.argv[2]) || 0;
const b = parseInt(process.argv[3]) || 100;
console.log(Math.floor(Math.random() * (b - a + 1)) + a);
