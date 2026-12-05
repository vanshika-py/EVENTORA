const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

dotenv.config();


//Craeted Transportr///
const  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

//Booking Confirmation Email

const sendBookingEmail = async (userEmail, userName, eventTitle) => {
    try{
        const mailoptions = {
        from: process.env.EMAIL_USER,
        to: userEmail,
        subject: `Booking Confirmed: ${eventTitle}`,
        html: `
        <h2>Hi ${userName} </h2>
        <p> Your booking for the event <strong>${eventTitle}</strong>is successfully confirmed</p>
        <p>Thankyou for choosing Eventora . </p>
        `

        };

        await transporter.sendMail(mailoptions);
        console.log('Email sent successfully to', userEmail);
    } catch (error) {
        console.error('Error sending email:', error);
    }
}

    //OTP EMAIL//

    const sendOtpEmail = async(userEmail, otp, type) => {
        try {
            const title = type === 'account_verification' ? 'Verify your Eventora Account' : 'Event Booking Verification';
            const msg = type === 'account_verification'
            ? 'Please use the following OTP to verify your Eventora Account.'
            : 'Please use the following Otp to verify and confirm event booking';
      
            const mailoptions = {
                from: process.env.EMAIL_USER,
                to: userEmail,
                subject: title,
                html: `
                <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
    <h2 style="color: #111;">${title}</h2>
    <p style="color: #555; font-size: 16px;">${msg}</p>
    <div style="margin: 20px auto; padding: 15px; font-size: 24px; font-weight: bold; letter-spacing: 5px; background: #f4f4f4; border-radius: 5px; width: fit-content;">
        ${otp}
    </div>
    <p style="color: #999; font-size: 12px;">This code expires in 5 minutes.</p>
</div>
`
            };

            await transporter.sendMail(mailoptions);

            console.log(`OTP sent to ${userEmail} for ${type}`);
        } catch (error){
            console.error(`Error sending OTP email:`, error);
        }
        };


module.exports = {sendBookingEmail, sendOtpEmail};