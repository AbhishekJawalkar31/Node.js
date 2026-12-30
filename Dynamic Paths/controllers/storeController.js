const Home = require("../models/home");

exports.getIndex = (req, res) => {
  Home.fetchAll((registeredHomes) =>
    res.render("store/index", {
      registeredHomes,
      pageTitle: "airbnb Home",
      currentPage: "index",
    })
  );
};

exports.getHomes = (req, res) => {
  Home.fetchAll((registeredHomes) =>
    res.render("store/home-list", {
      registeredHomes,
      pageTitle: "Homes List",
      currentPage: "Home",
    })
  );
};

exports.getBookings = (req, res) => {
  res.render("store/bookings", {
    pageTitle: "My Bookings",
    currentPage: "bookings",
  });
};

exports.getFavouriteList = (req, res) => {
  Home.fetchAll((registeredHomes) =>
    res.render("store/favourite-list", {
      registeredHomes,
      pageTitle: "My Favourites",
      currentPage: "favourites",
    })
  );
};

exports.getHomeDetails = (req, res) => {
  Home.findById(req.params.homeId, (home) => {
    if (!home) {
      return res.status(404).render("404", {
        pageTitle: "Page Not Found",
        currentPage: "404",
      });
    }

    res.render("store/home-detail", {
      home,
      pageTitle: "Home Details",
      currentPage: "Home",
    });
  });
};
