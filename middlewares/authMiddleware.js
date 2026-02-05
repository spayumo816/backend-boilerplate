const isAuthenticated = (req, res, next) => {
  if(req.session.userId){
    res.json({message: "You are already logged in!"});
    return;
  }

  next();
};

const isAllowed = (req, res, next) => {
  if(!req.session.userId) {
    res.json({error: 'You do not have an access.'})
    return;
  }
  next();
}

export { isAuthenticated, isAllowed } ;