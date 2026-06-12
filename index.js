var nodemailer = require('nodemailer');

var transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'pedapatisathwik@gmail.com',
    pass: 'sathwi@945'
  }
});

var mailOptions = {
  from: 'pedapatisathwik@gmail.com',
  to: 'madhuandana004@gmail.com',
  subject: 'Sending Email using Node.js',
  text: 'That was easy!'
};

transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});