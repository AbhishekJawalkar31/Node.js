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
        if (err) {
          console.error('File writing failed:', err);
        }
      });
    });
  }

  static fetchAll(callback) {
    const homePathData = path.join(rootDir, 'data', 'homes.json');
    fs.readFile(homePathData, (err, data) => {
      if (err) {
        console.error('File read failed:', err);
        callback([]);
        return;
      }

      callback(JSON.parse(data));
    });
  }
};
