const { sequelize } = require("../config/db");
const { Product } = require("../models/productModel");
const { Order } = require("../models/orderModel");
const { OrderItem } = require("../models/orderItemModel");

// makes an error that carries a status number
const fail = (status, message) => Object.assign(new Error(message), { status });

const placeOrder = async (req, res) => {
    const { items, delivery_address } = req.body || {};

    if (!Array.isArray(items) || items.length === 0 || !delivery_address ||
        items.some((i) => !i || !Number.isInteger(i.product_id) || !(Number(i.quantity) > 0))) {
        return res.status(400).json({ message: "Check your items and address" });
    }

    try {
        const order = await sequelize.transaction(async (t) => {   // all or nothing
        let total = 0;
        let wholesalerId = null;
        const rows = [];

        for (const item of items) {                              // one item at a time
            const product = await Product.findByPk(item.product_id, {
            transaction: t,
            lock: t.LOCK.UPDATE,                                 // others wait their turn
            });

            if (!product) throw fail(404, "Product not found");
            if (wholesalerId && product.wholesaler_id !== wholesalerId) {
            throw fail(400, "Please order from one wholesaler at a time");
            }
            wholesalerId = product.wholesaler_id;

            const quantity = Number(item.quantity);
            if (quantity > Number(product.stock)) {
            throw fail(400, `Only ${product.stock} ${product.unit} of ${product.product_name} left`);
            }

            await product.update({ stock: Number(product.stock) - quantity }, { transaction: t });
            total = total + Number(product.price) * quantity;      // your sum!
            rows.push({ product_id: product.id, quantity, price: product.price });
        }

        const newOrder = await Order.create({
            retailer_id: req.user.id,
            wholesaler_id: wholesalerId,
            total_money: total.toFixed(2),
            payment_method: "cash",
            delivery_address,
        }, { transaction: t });

        await OrderItem.bulkCreate(
            rows.map((row) => ({ ...row, order_id: newOrder.id })),
            { transaction: t }
        );
        return newOrder;
        });

        res.status(201).json(order);
    } catch (error) {
        if (error.status) return res.status(error.status).json({ message: error.message });
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = { placeOrder };