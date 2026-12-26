// Core modules
const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/pathUtil');

module.exports = class Home {
  constructor(houseName) {
    this.houseName = houseName;
  }

  save() {
    Home.fetchAll(registeredHomes => {
      registeredHomes.push(this);
      const homePathData = path.join(rootDir, 'data', 'homes.json');
      fs.writeFile(homePathData, JSON.stringify(registeredHomes), err => {
        console.log("File writing concluded", err);
      })
    })
  }

  static fetchAll(callback) {
    const homePathData = path.join(rootDir, 'data', 'homes.json');
    fs.readFile(homePathData, (err, data) => {
      console.log("File read: ", err, data);

      callback(!err ? callback(JSON.parse(data)) : callback([]));
    });
  }
}
