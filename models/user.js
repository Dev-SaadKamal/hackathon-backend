import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // Mandatory 4 Roles [cite: 25]
    role: {
        type: String,
        enum: ['Admin', 'Doctor', 'Receptionist', 'Patient'],
        required: true
    },
    // SaaS Layer: Plan based access [cite: 148, 164]
    subscriptionPlan: {
        type: String,
        enum: ['Free', 'Pro'],
        default: 'Free'
    }
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);