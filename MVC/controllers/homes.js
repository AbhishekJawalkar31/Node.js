const Home = require("../models/home");

exports.getAddHome = (req, res, next) => {
  res.render('addHome', {pageTitle: 'Add Home to airbnb', currentPage: 'addHome'});
}

exports.postAddHome = (req, res, next) => {
  console.log('Home Registration successful for:', req.body, req.body.houseName);

  const home = new Home(req.body.houseName);
  home.save();

  res.render('homeAdded', {pageTitle: 'Home Added Successfully'});
}

exports.getHomes = (req, res, next) => {
  const registeredHomes = Home.fetchAll();

  console.log(registeredHomes);
  res.render('home', {registeredHomes: registeredHomes, pageTitle: 'airbnb Home'});
}
