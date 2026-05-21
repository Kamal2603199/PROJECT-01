const fs = require("fs");

function logReqres(filename) {
  return (req, res, next) => {
    fs.appendFile(
    filename,
    `Request made to ${req.path} ${req.method} 
     ${req.ip} at ${new Date().toISOString()}\n`,
    (err) => {
      next();
    }
  );
  };
}

module.exports = logReqres;