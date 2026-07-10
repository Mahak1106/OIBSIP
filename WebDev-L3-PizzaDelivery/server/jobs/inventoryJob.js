const cron = require("node-cron");
const Inventory = require("../models/Inventory");
const transporter = require("../config/mail");

const checkInventory = () => {

cron.schedule("0 * * * *", async () => {

try {

const lowStock = await Inventory.find({
$expr: {
$lt: ["$stock", "$threshold"],
},
});

if (lowStock.length === 0) return;

let html = `
<h2>⚠ Low Inventory Alert</h2>

<table border="1" cellpadding="10">

<tr>
<th>Item</th>
<th>Category</th>
<th>Stock</th>
<th>Threshold</th>
</tr>
`;

lowStock.forEach((item) => {

html += `
<tr>

<td>${item.name}</td>

<td>${item.category}</td>

<td>${item.stock}</td>

<td>${item.threshold}</td>

</tr>
`;

});

html += "</table>";

await transporter.sendMail({

from: process.env.EMAIL_USER,

to: process.env.EMAIL_USER,

subject: "⚠ PizzaHub Inventory Alert",

html,

});

console.log("Low stock email sent.");

} catch (err) {

console.log(err);

}

});

};

module.exports = checkInventory;