const bcrypt = require('bcrypt');
const User = require('../models/User');

const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        console.log('Signup request received');

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        console.log('Password hashed successfully');

        // Create the user
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });

        console.log('User saved to MongoDB');

        // Never send the password back
        res.status(201).json({
            message: 'User created successfully',
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        console.log('Signup error:', error);

        res.status(500).json({
            message: 'Something went wrong'
        });
    }
};

const login = async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({
                message: 'Invalid email or Password'
            });
        }

        res.status(201).json({
            message: 'Login Succesful',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
    } catch (error) {
        console.log('Login error:', error);

        res.status(500).json({
            message: 'Something went wrong'
        });

    }
};

module.exports = { signup, login };