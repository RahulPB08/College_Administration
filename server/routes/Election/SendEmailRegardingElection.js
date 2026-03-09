import transporter from "../../config/NodeMailer.js";
import User from "../../models/User.models.js";
import express from 'express';

const router = express.Router();

// Function to send election details email to all users
const sendElectionEmails = async (election) => {
    try {
        // Fetch all users from the User model
        const users = await User.find({}, "email"); // Only fetch email field for efficiency

        // Validate election data
        if (!election || !election.name || !election.regStartDate || !election.regEndDate || !election.electionDate) {
            throw new Error("Missing election details");
        }

        // Format dates for readability
        const formattedRegStartDate = new Date(election.regStartDate).toLocaleDateString();
        const formattedRegEndDate = new Date(election.regEndDate).toLocaleDateString();
        const formattedElectionDate = new Date(election.electionDate).toLocaleDateString();

        // Email subject and body
        const subject = `Important: ${election.name} Election Details`;
        const emailBody = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f4f4f4;
        margin: 0;
        padding: 0;
      }
      .container {
        max-width: 600px;
        margin: 20px auto;
        background-color: #ffffff;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        overflow: hidden;
      }
      .header {
        background-color: #007bff;
        color: #ffffff;
        padding: 20px;
        text-align: center;
      }
      .header h1 {
        margin: 0;
        font-size: 24px;
      }
      .content {
        padding: 20px;
        line-height: 1.6;
        color: #333333;
      }
      .content h2 {
        font-size: 20px;
        color: #007bff;
        margin-top: 0;
      }
      .content ul {
        list-style-type: none;
        padding: 0;
      }
      .content ul li {
        margin-bottom: 10px;
        font-size: 16px;
      }
      .content ul li strong {
        color: #333333;
      }
      .content p {
        margin: 10px 0;
      }
      .footer {
        background-color: #f4f4f4;
        padding: 15px;
        text-align: center;
        font-size: 14px;
        color: #666666;
      }
      .footer a {
        color: #007bff;
        text-decoration: none;
      }
      @media only screen and (max-width: 600px) {
        .container {
          width: 100%;
          margin: 10px;
        }
        .header h1 {
          font-size: 20px;
        }
        .content h2 {
          font-size: 18px;
        }
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <h1>${election.name} Election</h1>
      </div>
      <div class="content">
        <p>Dear Voter,</p>
        <h2>Upcoming Election Details</h2>
        <p>We are excited to share the details for the upcoming <strong>${election.name}</strong> election:</p>
        <ul>
          <li><strong>Registration Start Date:</strong> ${formattedRegStartDate}</li>
          <li><strong>Registration End Date:</strong> ${formattedRegEndDate}</li>
          <li><strong>Election Date:</strong> ${formattedElectionDate}</li>
        </ul>
        <p>Please ensure you register between <strong>${formattedRegStartDate}</strong> and <strong>${formattedRegEndDate}</strong> to participate in the election.</p>
        <p>If you have any questions, feel free to contact the Election Committee.</p>
      </div>
      <div class="footer">
        <p>Best regards,<br>Election Committee</p>
        <p><a href="mailto:support@electioncommittee.org">Contact Us</a></p>
      </div>
    </div>
  </body>
  </html>
`;

        for (const user of users) {
            const mailOptions = {
                from: process.env.EMAIL_FROM,
                to: user.email,
                subject: subject,
                html: emailBody,
                text: `Dear Voter,\n\nWe are excited to announce the details for the upcoming ${election.name} election:\n\n- Registration Start Date: ${formattedRegStartDate}\n- Registration End Date: ${formattedRegEndDate}\n- Election Date: ${formattedElectionDate}\n\nPlease ensure you register within the specified dates to participate in the election.\n\nBest regards,\nElection Committee`,
            };
            // Send email
            await transporter.sendMail(mailOptions);
            console.log(`Email sent to ${user.email}`);
        }

        console.log("All emails sent successfully!");
    } catch (error) {
        console.error("Error sending emails:", error.message);
        throw error;
    }
};

const senEmailOnUpdateElection = async (election) => {
    try {
      // Fetch all users from the User model
      const users = await User.find({}, "email"); // Only fetch email field for efficiency
  
      // Validate election data
      if (!election || !election.name || !election.regStartDate || !election.regEndDate || !election.electionDate) {
        throw new Error("Missing election details");
      }
  
      // Format dates for readability
      const formattedRegStartDate = new Date(election.regStartDate).toLocaleDateString();
      const formattedRegEndDate = new Date(election.regEndDate).toLocaleDateString();
      const formattedElectionDate = new Date(election.electionDate).toLocaleDateString();
  
      // Email subject
      const subject = `Important: Update in ${election.name} Election`;
  
      // HTML email body
      const emailBody = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body {
              font-family: Arial, sans-serif;
              background-color: #f4f4f4;
              margin: 0;
              padding: 0;
            }
            .container {
              max-width: 600px;
              margin: 20px auto;
              background-color: #ffffff;
              border-radius: 8px;
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
              overflow: hidden;
            }
            .header {
              background-color: #dc3545; /* Red to indicate update */
              color: #ffffff;
              padding: 20px;
              text-align: center;
            }
            .header h1 {
              margin: 0;
              font-size: 24px;
            }
            .content {
              padding: 20px;
              line-height: 1.6;
              color: #333333;
            }
            .content h2 {
              font-size: 20px;
              color: #dc3545;
              margin-top: 0;
            }
            .content ul {
              list-style-type: none;
              padding: 0;
            }
            .content ul li {
              margin-bottom: 10px;
              font-size: 16px;
            }
            .content ul li strong {
              color: #333333;
            }
            .content p {
              margin: 10px 0;
            }
            .footer {
              background-color: #f4f4f4;
              padding: 15px;
              text-align: center;
              font-size: 14px;
              color: #666666;
            }
            .footer a {
              color: #dc3545;
              text-decoration: none;
            }
            @media only screen and (max-width: 600px) {
              .container {
                width: 100%;
                margin: 10px;
              }
              .header h1 {
                font-size: 20px;
              }
              .content h2 {
                font-size: 18px;
              }
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Update: ${election.name} Election</h1>
            </div>
            <div class="content">
              <p>Dear Voter,</p>
              <h2>Important Election Update</h2>
              <p>We would like to inform you that the details for the <strong>${election.name}</strong> election have been updated. Please review the updated information below:</p>
              <ul>
                <li><strong>Registration Start Date:</strong> ${formattedRegStartDate}</li>
                <li><strong>Registration End Date:</strong> ${formattedRegEndDate}</li>
                <li><strong>Election Date:</strong> ${formattedElectionDate}</li>
              </ul>
              <p>Please ensure you register between <strong>${formattedRegStartDate}</strong> and <strong>${formattedRegEndDate}</strong> to participate in the election.</p>
              <p>If you have any questions or need further clarification, please contact the Election Committee.</p>
            </div>
            <div class="footer">
              <p>Best regards,<br>Election Committee</p>
              <p><a href="mailto:support@electioncommittee.org">Contact Us</a></p>
            </div>
          </div>
        </body>
        </html>
      `;
  
      // Loop through all users and send emails
      for (const user of users) {
        const mailOptions = {
          from: process.env.EMAIL_FROM, // Sender email address
          to: user.email, // Recipient email
          subject: subject,
          html: emailBody, // HTML body
          text: `Dear Voter,\n\nWe would like to inform you that the details for the ${election.name} election have been updated. Please review the updated information below:\n\n- Registration Start Date: ${formattedRegStartDate}\n- Registration End Date: ${formattedRegEndDate}\n- Election Date: ${formattedElectionDate}\n\nPlease ensure you register within the specified dates to participate in the election.\n\nBest regards,\nElection Committee`, // Fallback plain text
        };
  
        // Send email
        await transporter.sendMail(mailOptions);
        console.log(`Update email sent to ${user.email}`);
      }
  
      console.log("All update emails sent successfully!");
      return { success: true, message: "All update emails sent successfully" };
    } catch (error) {
      console.error("Error sending emails:", error.message);
      throw error;
    }
  };
  


router.post("/api/election/send-email", async (req, res) => {
    const { election } = req.body;
    console.log(req.body);
    try {
        await sendElectionEmails(req.body);
        res.status(200).json({ message: "Emails sent successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Failed to send emails", error: error.message });
    }
});

router.post("/api/election/send-email-update", async (req, res) => {
    const { election } = req.body;
    console.log(req.body);
    try {
        await senEmailOnUpdateElection(req.body);
        res.status(200).json({ message: "Emails sent successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Failed to send emails", error: error.message });
    }
});



export default router;



