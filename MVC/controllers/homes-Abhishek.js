const Home = require("../models/home");

exports.getAddHome = (req, res, next) => {
  res.render('host/addHome', {pageTitle: 'Add Home to airbnb', currentPage: 'addHome'});
}

exports.postAddHome = (req, res, next) => {
  console.log('Home Registration successful for:', req.body, req.body.houseName);

  const home = new Home(req.body.houseName);
  home.save();

  res.render('host/homeAdded', {pageTitle: 'Home Added Successfully'});
}

exports.getHomes = (req, res, next) => {
  const registeredHomes = Home.fetchAll((registeredHomes) => {
    res.render('store/home-list', {registeredHomes: registeredHomes, pageTitle: 'airbnb Home'});
  });
}
