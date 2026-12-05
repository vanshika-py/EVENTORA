const User = require('../models/user');
const OTP = require('../models/otp');
const {sendOtpEmail} = require('../utils/email');

//Register User

exports.registerUser = async (req,res) => {
    const {name, email, password} = req.body;

    let userExists = await User.findOne({email});
    if(userExists){
        return res.status(400).json({error: 'User Already exists'});
    }

    const salt  = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

     
    try {
        const user = new User.create({name, email, password: hashedPassword});
        

const otp = Math.floor(10000 + Math.random() * 90000).toString();
console.log(`OTP for ${email}: ${otp}`);
await OTP.create(email, otp, action:'account_verification');
await sendOTPEmail(email, otp, 'account_verification');

res.status(201).json({
    message: 'User registered successfully. Please Check your Email for otp to verify',
    mail: user.email
})
    }
    catch {
        res.status(400).json({error: error.message});
    }
};