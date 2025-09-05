// หาข้อมูล Document ของลูกค้าชื่อ Cherlyn:
db.pizzaOrders.findOne({ customer_name: "Cherlyn" })

// หาข้อมูลทั้งหมดที่จ่ายเงินด้วย Credit Card ชื่อ mastercard: 
db.pizzaOrders.find({ credit_card_type: "mastercard" })

// าข้อมูลทั้งหมดที่สั่ง Pizza ขนาด medium และจำกัดจำนวนข้อมูลแค่ 5 Documents:
db.pizzaOrders.find({ size: "medium" }).limit(5)