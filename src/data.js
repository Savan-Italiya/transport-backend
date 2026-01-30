const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

// In-memory data stores
const users = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@tms.com',
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin'
  },
  {
    id: '2',
    name: 'Employee User',
    email: 'employee@tms.com',
    password: bcrypt.hashSync('employee123', 10),
    role: 'employee'
  }
];

// Dummy shipment data
const shipments = [
  {
    id: uuidv4(),
    shipperName: 'Global Logistics Inc.',
    carrierName: 'FedEx Express',
    pickupLocation: 'New York, NY',
    deliveryLocation: 'Los Angeles, CA',
    trackingNumber: 'TRK-2024-001',
    status: 'in-transit',
    weight: 450.5,
    rate: 1250.00,
    estimatedDelivery: new Date('2024-02-15').toISOString(),
    actualDelivery: null,
    createdAt: new Date('2024-01-20').toISOString(),
    updatedAt: new Date('2024-01-20').toISOString()
  },
  {
    id: uuidv4(),
    shipperName: 'Tech Solutions Corp',
    carrierName: 'UPS Ground',
    pickupLocation: 'San Francisco, CA',
    deliveryLocation: 'Seattle, WA',
    trackingNumber: 'TRK-2024-002',
    status: 'delivered',
    weight: 125.3,
    rate: 450.00,
    estimatedDelivery: new Date('2024-01-25').toISOString(),
    actualDelivery: new Date('2024-01-24').toISOString(),
    createdAt: new Date('2024-01-18').toISOString(),
    updatedAt: new Date('2024-01-24').toISOString()
  },
  {
    id: uuidv4(),
    shipperName: 'Manufacturing Plus',
    carrierName: 'DHL Express',
    pickupLocation: 'Chicago, IL',
    deliveryLocation: 'Miami, FL',
    trackingNumber: 'TRK-2024-003',
    status: 'pending',
    weight: 890.0,
    rate: 2100.00,
    estimatedDelivery: new Date('2024-02-20').toISOString(),
    actualDelivery: null,
    createdAt: new Date('2024-01-29').toISOString(),
    updatedAt: new Date('2024-01-29').toISOString()
  },
  {
    id: uuidv4(),
    shipperName: 'Retail Distributors LLC',
    carrierName: 'Amazon Logistics',
    pickupLocation: 'Dallas, TX',
    deliveryLocation: 'Phoenix, AZ',
    trackingNumber: 'TRK-2024-004',
    status: 'in-transit',
    weight: 340.8,
    rate: 780.00,
    estimatedDelivery: new Date('2024-02-10').toISOString(),
    actualDelivery: null,
    createdAt: new Date('2024-01-22').toISOString(),
    updatedAt: new Date('2024-01-22').toISOString()
  },
  {
    id: uuidv4(),
    shipperName: 'Pharma Supplies Inc',
    carrierName: 'FedEx Priority',
    pickupLocation: 'Boston, MA',
    deliveryLocation: 'Atlanta, GA',
    trackingNumber: 'TRK-2024-005',
    status: 'delayed',
    weight: 56.2,
    rate: 550.00,
    estimatedDelivery: new Date('2024-02-05').toISOString(),
    actualDelivery: null,
    createdAt: new Date('2024-01-15').toISOString(),
    updatedAt: new Date('2024-01-28').toISOString()
  },
  {
    id: uuidv4(),
    shipperName: 'Electronics World',
    carrierName: 'UPS Express',
    pickupLocation: 'Austin, TX',
    deliveryLocation: 'Denver, CO',
    trackingNumber: 'TRK-2024-006',
    status: 'delivered',
    weight: 180.5,
    rate: 620.00,
    estimatedDelivery: new Date('2024-01-30').toISOString(),
    actualDelivery: new Date('2024-01-29').toISOString(),
    createdAt: new Date('2024-01-20').toISOString(),
    updatedAt: new Date('2024-01-29').toISOString()
  },
  {
    id: uuidv4(),
    shipperName: 'Food Services Group',
    carrierName: 'Sysco Logistics',
    pickupLocation: 'Portland, OR',
    deliveryLocation: 'San Diego, CA',
    trackingNumber: 'TRK-2024-007',
    status: 'in-transit',
    weight: 1250.0,
    rate: 1850.00,
    estimatedDelivery: new Date('2024-02-12').toISOString(),
    actualDelivery: null,
    createdAt: new Date('2024-01-25').toISOString(),
    updatedAt: new Date('2024-01-25').toISOString()
  },
  {
    id: uuidv4(),
    shipperName: 'Construction Materials Co',
    carrierName: 'Old Dominion',
    pickupLocation: 'Houston, TX',
    deliveryLocation: 'Nashville, TN',
    trackingNumber: 'TRK-2024-008',
    status: 'pending',
    weight: 3500.0,
    rate: 4200.00,
    estimatedDelivery: new Date('2024-02-25').toISOString(),
    actualDelivery: null,
    createdAt: new Date('2024-01-28').toISOString(),
    updatedAt: new Date('2024-01-28').toISOString()
  },
  {
    id: uuidv4(),
    shipperName: 'Fashion Wholesale',
    carrierName: 'USPS Priority',
    pickupLocation: 'Las Vegas, NV',
    deliveryLocation: 'Orlando, FL',
    trackingNumber: 'TRK-2024-009',
    status: 'in-transit',
    weight: 95.3,
    rate: 380.00,
    estimatedDelivery: new Date('2024-02-08').toISOString(),
    actualDelivery: null,
    createdAt: new Date('2024-01-26').toISOString(),
    updatedAt: new Date('2024-01-26').toISOString()
  },
  {
    id: uuidv4(),
    shipperName: 'Auto Parts Direct',
    carrierName: 'XPO Logistics',
    pickupLocation: 'Detroit, MI',
    deliveryLocation: 'Cleveland, OH',
    trackingNumber: 'TRK-2024-010',
    status: 'delivered',
    weight: 675.8,
    rate: 950.00,
    estimatedDelivery: new Date('2024-01-28').toISOString(),
    actualDelivery: new Date('2024-01-27').toISOString(),
    createdAt: new Date('2024-01-19').toISOString(),
    updatedAt: new Date('2024-01-27').toISOString()
  },
  {
    id: uuidv4(),
    shipperName: 'Chemical Industries Ltd',
    carrierName: 'Schneider National',
    pickupLocation: 'Philadelphia, PA',
    deliveryLocation: 'Charlotte, NC',
    trackingNumber: 'TRK-2024-011',
    status: 'in-transit',
    weight: 2100.0,
    rate: 3200.00,
    estimatedDelivery: new Date('2024-02-14').toISOString(),
    actualDelivery: null,
    createdAt: new Date('2024-01-27').toISOString(),
    updatedAt: new Date('2024-01-27').toISOString()
  },
  {
    id: uuidv4(),
    shipperName: 'Office Supplies Plus',
    carrierName: 'Staples Delivery',
    pickupLocation: 'Minneapolis, MN',
    deliveryLocation: 'Milwaukee, WI',
    trackingNumber: 'TRK-2024-012',
    status: 'pending',
    weight: 145.0,
    rate: 320.00,
    estimatedDelivery: new Date('2024-02-18').toISOString(),
    actualDelivery: null,
    createdAt: new Date('2024-01-29').toISOString(),
    updatedAt: new Date('2024-01-29').toISOString()
  }
];

module.exports = {
  users,
  shipments
};
