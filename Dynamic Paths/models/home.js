const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const rootDir = require("../utils/pathUtil");

const homeDataPath = path.join(rootDir, "data", "homes.json");

module.exports = class Home {
  constructor(houseName, price, location, rating, photoUrl) {
    this.id = crypto.randomUUID();
    this.houseName = houseName;
    this.price = price;
    this.location = location;
    this.rating = rating;
    this.photoUrl = photoUrl;
  }

  save() {
    Home.fetchAll((registeredHomes) => {
      registeredHomes.push(this);
      fs.writeFile(homeDataPath, JSON.stringify(registeredHomes, null, 2), (error) => {
        if (error) {
          console.error("Could not write homes data:", error);
        }
      });
    });
  }

  static fetchAll(callback) {
    fs.readFile(homeDataPath, (error, data) => {
      if (error) {
        if (error.code === "ENOENT") {
          return callback([]);
        }
        console.error("Could not read homes data:", error);
        return callback([]);
      }

      try {
        callback(JSON.parse(data));
      } catch (parseError) {
        console.error("Could not parse homes data:", parseError);
        callback([]);
      }
    });
  }

  static findById(id, callback) {
    Home.fetchAll((registeredHomes) => {
      const numericIndex = Number.parseInt(id, 10);
      const home = registeredHomes.find((item) => item.id === id) ||
        (Number.isInteger(numericIndex) ? registeredHomes[numericIndex] : undefined);
      callback(home);
    });
  }
};
