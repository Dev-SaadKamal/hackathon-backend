import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/user';

// Signup Logic
export const register = async (req, res) => {
    try {
        const { name, email, password, role, subscriptionPlan } = req.body;

        // 1. Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "Email already registered" });

        // 2. Hash Password for security
        const hashedPassword = await bcrypt.hash(password, 12);

        // 3. Create and Save User [cite: 158-164]
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role,
            subscriptionPlan: subscriptionPlan || 'Free'
        });

        await newUser.save();
        res.status(201).json({ message: "User registered successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Server error during registration" });
    }
};

// Login Logic [cite: 58, 82]
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Find User
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        // 2. Verify Password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

        // 3. Generate JWT Token 
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET || 'secret',
            { expiresIn: '7d' }
        );

        // 4. Send Response [cite: 83]
        res.status(200).json({
            token,
            user: {
                id: user._id,
                name: user.name,
                role: user.role,
                plan: user.subscriptionPlan
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Login failed" });
    }
};