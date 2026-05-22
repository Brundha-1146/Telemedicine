const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {

    try {

        const { name, email, password, role } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword,
            role
        });
        await user.save();

        res.json({
            message: "User Registered"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};
exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.json({
                message: "User Not Found"
            });
        }
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.json({
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            "SECRET_KEY"
        );

        res.json({
            token,
            user
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};