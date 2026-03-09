import transporter from "../../config/NodeMailer.js";

export const sendScholarshipEmail = async (email, scholarshipName, status) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_FROM,
            to: email,
            subject: 'Scholarship Application Status',
            html: `
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Scholarship Application Status</title>
                </head>
                <body style="margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; background-color: #f4f4f4;">
                    <table role="presentation" style="width: 100%; max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                        <!-- Header -->
                        <tr>
                            <td style="background-color: #4f46e5; padding: 20px; text-align: center; border-top-left-radius: 8px; border-top-right-radius: 8px;">
                                <h1 style="color: #ffffff; font-size: 24px; margin: 0;">Scholarship Application Update</h1>
                            </td>
                        </tr>
                        <!-- Body -->
                        <tr>
                            <td style="padding: 30px;">
                                <h2 style="color: #1f2937; font-size: 20px; margin-top: 0;">Dear Applicant,</h2>
                                <p style="color: #4b5563; font-size: 16px; line-height: 1.5; margin: 16px 0;">
                                    We are pleased to inform you about the status of your scholarship application for <strong>${scholarshipName}</strong>.
                                </p>
                                <p style="color: #4b5563; font-size: 16px; line-height: 1.5; margin: 16px 0;">
                                    <strong>Application Status:</strong> 
                                    <span style="color: ${status === 'Accepted' ? '#15803d' : '#b91c1c'}; font-weight: 600;">${status}</span>
                                </p>
                                <p style="color: #4b5563; font-size: 16px; line-height: 1.5; margin: 16px 0;">
                                    ${status === 'Accepted' 
                                        ? 'Congratulations! Your application has been Accepted. You will receive further details regarding the next steps soon.' 
                                        : 'We regret to inform you that your application was not selected this time. We encourage you to apply again in the future.'}
                                </p>
                                <p style="color: #4b5563; font-size: 16px; line-height: 1.5; margin: 16px 0;">
                                    If you have any questions, please contact our scholarship office at <a href="mailto:scholarships@organization.org" style="color: #4f46e5; text-decoration: none;">scholarships@organization.org</a>.
                                </p>
                            </td>
                        </tr>
                        <!-- Footer -->
                        <tr>
                            <td style="background-color: #f9fafb; padding: 20px; text-align: center; border-bottom-left-radius: 8px; border-bottom-right-radius: 8px;">
                                <p style="color: #6b7280; font-size: 14px; margin: 0;">
                                    &copy; 2025 Scholarship Organization. All rights reserved.
                                </p>
                                <p style="color: #6b7280; font-size: 14px; margin: 8px 0 0;">
                                    123 Scholarship Lane, Education City, EC 12345
                                </p>
                            </td>
                        </tr>
                    </table>
                </body>
                </html>
            `
        };

        await transporter.sendMail(mailOptions);
        console.log('Email sent successfully');
    } catch (error) {
        console.error('Error sending email:', error);
    }
};