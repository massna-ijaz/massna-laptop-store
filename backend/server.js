const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/massna_laptop_store';
mongoose.connect(MONGODB_URI)
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));



const OrderSchema = new mongoose.Schema({
    customer: {
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        address: { type: String, required: true },
        city: { type: String, required: true },
        province: { type: String, required: true },
        zip: { type: String, required: true },
    },
    items: [{
        id: Number,
        brand: String,
        model: String,
        price: Number,
        image: String,
    }],
    totalAmount: { type: Number, required: true },
    date: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', OrderSchema);

app.post('/api/orders', async (req, res) => {
    try {
        const { customer, items, totalAmount } = req.body;
        
        if (!customer || !items || !Array.isArray(items) || items.length === 0 || typeof totalAmount !== 'number') {
            return res.status(400).json({ message: 'Invalid order payload' });
        }

        const newOrder = new Order({ customer, items, totalAmount });
        const savedOrder = await newOrder.save();
        
        res.status(201).json(savedOrder);
    } catch (err) {
        console.error('Order creation error:', err);
        res.status(400).json({ message: err.message });
    }
});

app.get('/api/orders', async (req, res) => {
    try {
        const orders = await Order.find().sort({ date: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
