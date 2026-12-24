#!/usr/bin/env node
const { randomInt } = require('node:crypto');
const { faces } = require('./faces');

console.log(`\n${faces[randomInt(faces.length)]}\n`);
