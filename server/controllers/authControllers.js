const User = require('../models/user');
const OTP = require('../models/otp');
const bcrypt = require('bcrypt.js');
const {sendOtpEmail} = require('../utils/email');
const user = require('../models/user');
const jwt = require('.jwt')



const generateToken = (id, role) => {
    return jwt.sign({id, role}, process.env.JWT_SECRET, {expiresIn: '7d'});
}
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
await OTP.create({email, otp, action:'account_verification'});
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

//login User 

exports.loginUser = async(req, res) => {
    const {email, password} = req.body;

    let user = await User.findOne({email});

    if(!user){
        return res.status(400).json({error: 'Invalid credentials. Please Sign up first'});
    }
}

const isMatch = await bcrypt.compare(password, user.password);
if(!isMatch){
    return res.status(400).json({error: 'invalid credentials'});
}

if(!user.isVerified && user.role === 'user') {
    const otp = Math.floor(10000 + Math.random() * 90000).toString();
    await OTP.deleteMany({email, action: 'account_verification'});
    await OTP.create({email, otp, action: 'account_verification'});
    await sendOTPEmail(email, otp, 'account_verification');
    return res.status(400).json({
        error:'Account not verified. A new otp has been send to our email.'
    });

}
res.json({
    message: 'login Successful',
    name: user.name,
    _id: user._id,
    email: user.email,
    role: user.role,
    token: generateToken(user._id, user.role)
})

//Verify Otp 

exports.verifyOtp = async (req, res) => {
    const {email, otp} = req.body;
    const otpRecord = await OTP.findOne({email, otp, acion: 'account_verification'});
    if(!otpRecord) {
        return res.status(400).json({error: 'Invalid or expired OTP'});
    }

  //delete  verified otps from the database

  const user = await User.findOneAndUpdate({email}, {isVerified: true});
  await OTP.deleteMany({email, action: 'account_verification'}); //Removed used OTPs
   res.json({
    message: 'Account verified successfully. You can Now log in',
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id, user.role)



})
}


