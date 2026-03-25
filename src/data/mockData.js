// Mock Data for ERP Manufacturing System

export const mockProducts = [
  { id: 'P001', name: 'Cotton Fabric (White)', category: 'Fabric', price: 250, costPrice: 180, stock: 450, unit: 'meters', barcode: '8901234567001', lowStockThreshold: 50 },
  { id: 'P002', name: 'Silk Saree (Blue)', category: 'Saree', price: 3500, costPrice: 2400, stock: 32, unit: 'pcs', barcode: '8901234567002', lowStockThreshold: 10 },
  { id: 'P003', name: 'Polyester Blend Fabric', category: 'Fabric', price: 120, costPrice: 80, stock: 820, unit: 'meters', barcode: '8901234567003', lowStockThreshold: 100 },
  { id: 'P004', name: 'Linen Shirt (M)', category: 'Readymade', price: 850, costPrice: 550, stock: 45, unit: 'pcs', barcode: '8901234567004', lowStockThreshold: 10 },
  { id: 'P005', name: 'Denim Jeans (32")', category: 'Readymade', price: 1200, costPrice: 700, stock: 28, unit: 'pcs', barcode: '8901234567005', lowStockThreshold: 10 },
  { id: 'P006', name: 'Woolen Blanket', category: 'Home Textile', price: 1800, costPrice: 1200, stock: 3, unit: 'pcs', barcode: '8901234567006', lowStockThreshold: 5 },
  { id: 'P007', name: 'Cotton Thread (White)', category: 'Accessories', price: 45, costPrice: 28, stock: 500, unit: 'spools', barcode: '8901234567007', lowStockThreshold: 50 },
  { id: 'P008', name: 'Embroidery Thread Set', category: 'Accessories', price: 280, costPrice: 180, stock: 4, unit: 'sets', barcode: '8901234567008', lowStockThreshold: 10 },
  { id: 'P009', name: 'Chiffon Fabric (Red)', category: 'Fabric', price: 320, costPrice: 220, stock: 200, unit: 'meters', barcode: '8901234567009', lowStockThreshold: 30 },
  { id: 'P010', name: 'Kurta Set (L)', category: 'Readymade', price: 1500, costPrice: 950, stock: 18, unit: 'pcs', barcode: '8901234567010', lowStockThreshold: 5 },
  { id: 'P011', name: 'Dupatta (Silk)', category: 'Accessories', price: 450, costPrice: 300, stock: 60, unit: 'pcs', barcode: '8901234567011', lowStockThreshold: 10 },
  { id: 'P012', name: 'School Uniform Fabric', category: 'Fabric', price: 95, costPrice: 65, stock: 1200, unit: 'meters', barcode: '8901234567012', lowStockThreshold: 200 },
  { id: 'P013', name: 'Bridal Lehenga', category: 'Saree', price: 18000, costPrice: 12000, stock: 5, unit: 'pcs', barcode: '8901234567013', lowStockThreshold: 2 },
  { id: 'P014', name: 'Zip (Metal, 8")', category: 'Accessories', price: 25, costPrice: 15, stock: 2, unit: 'pcs', barcode: '8901234567014', lowStockThreshold: 50 },
  { id: 'P015', name: 'Collar Buttons (Pack)', category: 'Accessories', price: 35, costPrice: 20, stock: 300, unit: 'packs', barcode: '8901234567015', lowStockThreshold: 30 },
  { id: 'P016', name: 'Ethnic Jacket (XL)', category: 'Readymade', price: 2200, costPrice: 1400, stock: 12, unit: 'pcs', barcode: '8901234567016', lowStockThreshold: 5 },
  { id: 'P017', name: 'Pillow Cover Set', category: 'Home Textile', price: 380, costPrice: 240, stock: 80, unit: 'sets', barcode: '8901234567017', lowStockThreshold: 15 },
  { id: 'P018', name: 'Velvet Fabric (Black)', category: 'Fabric', price: 550, costPrice: 380, stock: 150, unit: 'meters', barcode: '8901234567018', lowStockThreshold: 20 },
  { id: 'P019', name: 'Printed T-Shirt (S)', category: 'Readymade', price: 499, costPrice: 280, stock: 75, unit: 'pcs', barcode: '8901234567019', lowStockThreshold: 10 },
  { id: 'P020', name: 'Bandana Set (3pcs)', category: 'Accessories', price: 199, costPrice: 110, stock: 120, unit: 'sets', barcode: '8901234567020', lowStockThreshold: 20 },
];

export const mockCustomers = [
  { id: 'C001', name: 'Anita Sharma', phone: '9876543210', email: 'anita@email.com', address: 'MG Road, Bangalore', totalSpend: 45800, totalOrders: 12, type: 'VIP', joinDate: '2024-01-15' },
  { id: 'C002', name: 'Raj Textiles Pvt Ltd', phone: '9812345678', email: 'raj@textiles.com', address: 'Textile Market, Surat', totalSpend: 125000, totalOrders: 28, type: 'VIP', joinDate: '2023-06-10' },
  { id: 'C003', name: 'Priya Mehta', phone: '9987654321', email: 'priya.m@gmail.com', address: 'Linking Road, Mumbai', totalSpend: 18500, totalOrders: 5, type: 'Regular', joinDate: '2024-03-20' },
  { id: 'C004', name: 'Fashion Hub Store', phone: '9456789012', email: 'fashionhub@store.com', address: 'Chandni Chowk, Delhi', totalSpend: 89000, totalOrders: 19, type: 'VIP', joinDate: '2023-09-05' },
  { id: 'C005', name: 'Kiran Boutique', phone: '9345678901', email: 'kiran@boutique.in', address: 'RS Puram, Coimbatore', totalSpend: 32000, totalOrders: 8, type: 'Frequent', joinDate: '2024-01-28' },
  { id: 'C006', name: 'Meena Krishnan', phone: '9234567890', email: 'meena.k@yahoo.com', address: 'Brigade Road, Bangalore', totalSpend: 8900, totalOrders: 3, type: 'Regular', joinDate: '2024-05-12' },
  { id: 'C007', name: 'Star Garments', phone: '9123456789', email: 'star@garments.com', address: 'GIDC, Ahmedabad', totalSpend: 220000, totalOrders: 45, type: 'VIP', joinDate: '2022-12-01' },
  { id: 'C008', name: 'Pooja Nair', phone: '9011234567', email: 'poojanair@gmail.com', address: 'Ernakulam, Kerala', totalSpend: 15600, totalOrders: 4, type: 'Regular', joinDate: '2024-07-15' },
  { id: 'C009', name: 'Threads & More', phone: '8901234567', email: 'threadsmore@shop.in', address: 'Commercial Street, Bangalore', totalSpend: 56000, totalOrders: 14, type: 'Frequent', joinDate: '2023-11-02' },
  { id: 'C010', name: 'Vijay Kumar', phone: '8811234567', email: 'vijayk@gmail.com', address: 'Anna Nagar, Chennai', totalSpend: 22000, totalOrders: 6, type: 'Frequent', joinDate: '2024-02-08' },
];

export const mockSuppliers = [
  { id: 'S001', name: 'Gujarat Fabric House', contact: 'Ramesh Patel', phone: '9876501234', email: 'gujarat@fabrichouse.com', address: 'Surat, Gujarat', totalPurchased: 450000, outstanding: 28000, lastPayment: '2025-03-10', category: 'Fabric' },
  { id: 'S002', name: 'Mumbai Silk Traders', contact: 'Suresh Jain', phone: '9765012345', email: 'mumbai@silktraders.com', address: 'Bhiwandi, Maharashtra', totalPurchased: 280000, outstanding: 0, lastPayment: '2025-03-15', category: 'Silk & Saree' },
  { id: 'S003', name: 'Delhi Accessories Co.', contact: 'Anil Gupta', phone: '9654023456', email: 'dac@accessories.in', address: 'Karol Bagh, Delhi', totalPurchased: 85000, outstanding: 12500, lastPayment: '2025-02-28', category: 'Accessories' },
  { id: 'S004', name: 'Chennai Thread Works', contact: 'Mani Iyer', phone: '9543034567', email: 'ctw@threads.com', address: 'Kodambakkam, Chennai', totalPurchased: 120000, outstanding: 5000, lastPayment: '2025-03-20', category: 'Threads' },
  { id: 'S005', name: 'Rajasthan Textiles', contact: 'Bharat Singh', phone: '9432045678', email: 'raj@textilesindia.com', address: 'Jaipur, Rajasthan', totalPurchased: 195000, outstanding: 42000, lastPayment: '2025-03-05', category: 'Fabric' },
];

export const mockOrders = [
  { id: 'INV-2025-001', customerId: 'C002', customerName: 'Raj Textiles Pvt Ltd', date: '2025-03-24', items: [{ productId: 'P001', name: 'Cotton Fabric (White)', qty: 100, price: 250 }, { productId: 'P003', name: 'Polyester Blend Fabric', qty: 50, price: 120 }], subtotal: 31000, discount: 1000, tax: 3000, total: 33000, payment: 'Bank Transfer', status: 'Completed' },
  { id: 'INV-2025-002', customerId: 'C001', customerName: 'Anita Sharma', date: '2025-03-24', items: [{ productId: 'P002', name: 'Silk Saree (Blue)', qty: 2, price: 3500 }], subtotal: 7000, discount: 0, tax: 630, total: 7630, payment: 'UPI', status: 'Completed' },
  { id: 'INV-2025-003', customerId: 'C004', customerName: 'Fashion Hub Store', date: '2025-03-23', items: [{ productId: 'P004', name: 'Linen Shirt (M)', qty: 10, price: 850 }, { productId: 'P005', name: 'Denim Jeans (32")', qty: 5, price: 1200 }], subtotal: 14500, discount: 500, tax: 1260, total: 15260, payment: 'Card', status: 'Completed' },
  { id: 'INV-2025-004', customerId: 'C007', customerName: 'Star Garments', date: '2025-03-23', items: [{ productId: 'P012', name: 'School Uniform Fabric', qty: 500, price: 95 }], subtotal: 47500, discount: 2500, tax: 4050, total: 49050, payment: 'Bank Transfer', status: 'Completed' },
  { id: 'INV-2025-005', customerId: 'C005', customerName: 'Kiran Boutique', date: '2025-03-22', items: [{ productId: 'P010', name: 'Kurta Set (L)', qty: 5, price: 1500 }, { productId: 'P011', name: 'Dupatta (Silk)', qty: 5, price: 450 }], subtotal: 9750, discount: 250, tax: 855, total: 10355, payment: 'Cash', status: 'Completed' },
  { id: 'INV-2025-006', customerId: 'C003', customerName: 'Priya Mehta', date: '2025-03-22', items: [{ productId: 'P013', name: 'Bridal Lehenga', qty: 1, price: 18000 }], subtotal: 18000, discount: 0, tax: 1620, total: 19620, payment: 'Card', status: 'Completed' },
  { id: 'INV-2025-007', customerId: 'C009', customerName: 'Threads & More', date: '2025-03-21', items: [{ productId: 'P007', name: 'Cotton Thread (White)', qty: 50, price: 45 }, { productId: 'P015', name: 'Collar Buttons (Pack)', qty: 30, price: 35 }], subtotal: 3300, discount: 0, tax: 297, total: 3597, payment: 'UPI', status: 'Completed' },
  { id: 'INV-2025-008', customerId: 'C010', customerName: 'Vijay Kumar', date: '2025-03-21', items: [{ productId: 'P019', name: 'Printed T-Shirt (S)', qty: 3, price: 499 }], subtotal: 1497, discount: 0, tax: 107, total: 1604, payment: 'Cash', status: 'Completed' },
  { id: 'INV-2025-009', customerId: 'C006', customerName: 'Meena Krishnan', date: '2025-03-20', items: [{ productId: 'P017', name: 'Pillow Cover Set', qty: 2, price: 380 }], subtotal: 760, discount: 0, tax: 68, total: 828, payment: 'UPI', status: 'Completed' },
  { id: 'INV-2025-010', customerId: 'C008', customerName: 'Pooja Nair', date: '2025-03-20', items: [{ productId: 'P009', name: 'Chiffon Fabric (Red)', qty: 10, price: 320 }], subtotal: 3200, discount: 0, tax: 288, total: 3488, payment: 'Cash', status: 'Completed' },
];

export const mockExpenses = [
  { id: 'EXP001', category: 'Rent', amount: 45000, date: '2025-03-01', description: 'Monthly shop rent', paymentMode: 'Bank Transfer' },
  { id: 'EXP002', category: 'Electricity', amount: 8500, date: '2025-03-05', description: 'Monthly electricity bill', paymentMode: 'UPI' },
  { id: 'EXP003', category: 'Salary', amount: 85000, date: '2025-03-07', description: 'Staff salaries - 5 employees', paymentMode: 'Bank Transfer' },
  { id: 'EXP004', category: 'Transport', amount: 3200, date: '2025-03-10', description: 'Fabric delivery charges', paymentMode: 'Cash' },
  { id: 'EXP005', category: 'Marketing', amount: 12000, date: '2025-03-12', description: 'Social media ads + banner printing', paymentMode: 'UPI' },
  { id: 'EXP006', category: 'Maintenance', amount: 4500, date: '2025-03-15', description: 'Sewing machine servicing', paymentMode: 'Cash' },
  { id: 'EXP007', category: 'Other', amount: 2800, date: '2025-03-18', description: 'Stationery & packing materials', paymentMode: 'Cash' },
  { id: 'EXP008', category: 'Transport', amount: 1800, date: '2025-03-22', description: 'Courier charges', paymentMode: 'UPI' },
];

export const mockPurchases = [
  { id: 'PO-001', supplierId: 'S001', supplierName: 'Gujarat Fabric House', date: '2025-03-18', items: [{ productId: 'P001', name: 'Cotton Fabric (White)', qty: 300, costPrice: 180 }, { productId: 'P003', name: 'Polyester Blend Fabric', qty: 200, costPrice: 80 }], total: 70000, paid: 42000, status: 'Partial' },
  { id: 'PO-002', supplierId: 'S002', supplierName: 'Mumbai Silk Traders', date: '2025-03-15', items: [{ productId: 'P002', name: 'Silk Saree (Blue)', qty: 20, costPrice: 2400 }, { productId: 'P013', name: 'Bridal Lehenga', qty: 3, costPrice: 12000 }], total: 84000, paid: 84000, status: 'Paid' },
  { id: 'PO-003', supplierId: 'S003', supplierName: 'Delhi Accessories Co.', date: '2025-03-12', items: [{ productId: 'P014', name: 'Zip (Metal, 8")', qty: 100, costPrice: 15 }, { productId: 'P015', name: 'Collar Buttons (Pack)', qty: 100, costPrice: 20 }], total: 3500, paid: 0, status: 'Pending' },
  { id: 'PO-004', supplierId: 'S004', supplierName: 'Chennai Thread Works', date: '2025-03-08', items: [{ productId: 'P007', name: 'Cotton Thread (White)', qty: 200, costPrice: 28 }], total: 5600, paid: 5600, status: 'Paid' },
  { id: 'PO-005', supplierId: 'S005', supplierName: 'Rajasthan Textiles', date: '2025-03-05', items: [{ productId: 'P018', name: 'Velvet Fabric (Black)', qty: 100, costPrice: 380 }, { productId: 'P009', name: 'Chiffon Fabric (Red)', qty: 100, costPrice: 220 }], total: 60000, paid: 18000, status: 'Partial' },
];

export const mockAlterations = [
  { id: 'ALT-001', customerName: 'Anita Sharma', phone: '9876543210', item: 'Silk Saree Blouse', description: 'Size alteration - take in 2 inches', receivedDate: '2025-03-20', deliveryDate: '2025-03-25', status: 'Completed', charges: 350, advance: 200 },
  { id: 'ALT-002', customerName: 'Meena Krishnan', phone: '9234567890', item: 'Kurta', description: 'Embroidery work on collar', receivedDate: '2025-03-22', deliveryDate: '2025-03-28', status: 'In Progress', charges: 800, advance: 400 },
  { id: 'ALT-003', customerName: 'Vijay Kumar', phone: '8811234567', item: 'Denim Jacket', description: 'Patch work on back', receivedDate: '2025-03-23', deliveryDate: '2025-03-30', status: 'Pending', charges: 600, advance: 0 },
  { id: 'ALT-004', customerName: 'Pooja Nair', phone: '9011234567', item: 'Wedding Lehenga', description: 'Full customization + fall attachment', receivedDate: '2025-03-21', deliveryDate: '2025-03-27', status: 'In Progress', charges: 2500, advance: 1500 },
  { id: 'ALT-005', customerName: 'Fashion Hub Store', phone: '9456789012', item: 'School Uniforms (Batch of 20)', description: 'Stitching bulk order uniforms', receivedDate: '2025-03-18', deliveryDate: '2025-03-26', status: 'Completed', charges: 4000, advance: 2000 },
];

export const mockWeeklySales = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  data: [28500, 42300, 35100, 19800, 52000, 68400, 33000]
};

export const mockMonthlySales = {
  labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
  data: [285000, 320000, 415000, 298000, 342000, 389000]
};
