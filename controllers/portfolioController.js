const nodemailer = require("nodemailer");
const sendgridTransport = require("nodemailer-sendgrid-transport");

//transport
const transporter = nodemailer.createTransport(
  sendgridTransport({
    auth: {
      api_key: process.env.API_SENDGRID,
    },
  })
);

const sendEmailController = async (req, res) => {
    try {
      const { name, email, msg } = req.body;

      //validation
      if (!name || !email || !msg) {
        
        return res.status(500).send({
          success: false,
          message: "Please provide all the fields",
        });
      }
      //email matter
      transporter.sendMail({
        to: "ankushvermalmp88@icloud.com",
        from: "ankushvermalmp88@icloud.com",
        subject: "Contact Form Submission",
        html: `<h1>Contact Form Submission</h1>
        <ul>
        <li>Name: ${name}</li>
        <li>Email: ${email}</li>
        <li>Message: ${msg}</li>
        </ul>`,
      });

          
      return res.status(200).send({
        success: true,
        message: "Email sent successfully",
      });
    } catch (error) {
      console.error("Error sending email:",error);
      return res.status(500).send({
        success: false,
        msg: "Error in sending email",
        error: error.message,
      });
    }
  };
  
  module.exports = { sendEmailController };
  