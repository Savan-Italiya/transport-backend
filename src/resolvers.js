const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { users, shipments } = require('./data');

const JWT_SECRET = 'your-secret-key-change-in-production';

// Helper function to verify token
const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
};

// Helper function to check role
const checkRole = (user, allowedRoles) => {
  return allowedRoles.includes(user.role);
};

const resolvers = {
  // Queries
  shipments: ({ page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc', status }, context) => {
   
    if (!context.user) {
      throw new Error('Authentication required');
    }

    // Filter by status if provided
    let filteredShipments = status 
      ? shipments.filter(s => s.status === status)
      : [...shipments];

    // Sort shipments
    filteredShipments.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      // Handle date strings
      if (sortBy.includes('Date') || sortBy === 'createdAt' || sortBy === 'updatedAt' || sortBy === 'estimatedDelivery') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    // Calculate pagination
    const totalCount = filteredShipments.length;
    const totalPages = Math.ceil(totalCount / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    // Get paginated results
    const paginatedShipments = filteredShipments.slice(startIndex, endIndex);

    return {
      shipments: paginatedShipments,
      totalCount,
      currentPage: page,
      totalPages
    };
  },

  shipment: ({ id }, context) => {
    if (!context.user) {
      throw new Error('Authentication required');
    }

    return shipments.find(s => s.id === id);
  },

  me: (args, context) => {
    if (!context.user) {
      return null;
    }

    const user = users.find(u => u.id === context.user.id);
    if (!user) {
      return null;
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };
  },

  // Mutations
  login: async ({ email, password }) => {
    const user = users.find(u => u.email === email);
    
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isValid = await bcrypt.compare(password, user.password);
    
    if (!isValid) {
      throw new Error('Invalid credentials');
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    };
  },

  createShipment: ({ input }, context) => {
    // Authentication check
    if (!context.user) {
      throw new Error('Authentication required');
    }

    // Role check - only admin can create
    if (!checkRole(context.user, ['admin'])) {
      throw new Error('Admin access required');
    }

    const newShipment = {
      id: uuidv4(),
      ...input,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    shipments.push(newShipment);
    return newShipment;
  },

  updateShipment: ({ id, input }, context) => {
    // Authentication check
    if (!context.user) {
      throw new Error('Authentication required');
    }

    // Role check - only admin can update
    if (!checkRole(context.user, ['admin'])) {
      throw new Error('Admin access required');
    }

    const index = shipments.findIndex(s => s.id === id);
    
    if (index === -1) {
      throw new Error('Shipment not found');
    }

    shipments[index] = {
      ...shipments[index],
      ...input,
      id,
      updatedAt: new Date().toISOString()
    };

    return shipments[index];
  },

  deleteShipment: ({ id }, context) => {
    // Authentication check
    if (!context.user) {
      throw new Error('Authentication required');
    }

    // Role check - only admin can delete
    if (!checkRole(context.user, ['admin'])) {
      throw new Error('Admin access required');
    }

    const index = shipments.findIndex(s => s.id === id);
    
    if (index === -1) {
      throw new Error('Shipment not found');
    }

    shipments.splice(index, 1);
    return true;
  }
};

module.exports = { resolvers, verifyToken };
