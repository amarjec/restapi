import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a customer name'],
        trim: true
    },
    phone: {
        type: String,
        required: [true, 'Please add a phone number'],
        unique: true
    },
    outstandingBalance: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

export default mongoose.model('Customer', customerSchema);