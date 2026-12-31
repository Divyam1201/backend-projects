import os from 'node:os'
const userName = os.userInfo().username
console.log(`Hello ${userName},\nWelcome to Task Tracker`)
console.log("Use 'task-cli help' to see available commands");
