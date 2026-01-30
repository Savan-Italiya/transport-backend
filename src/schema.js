const { buildSchema } = require('graphql');

const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    email: String!
    role: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Shipment {
    id: ID!
    shipperName: String!
    carrierName: String!
    pickupLocation: String!
    deliveryLocation: String!
    trackingNumber: String!
    status: String!
    weight: Float!
    rate: Float!
    estimatedDelivery: String!
    actualDelivery: String
    createdAt: String!
    updatedAt: String!
  }

  type ShipmentConnection {
    shipments: [Shipment!]!
    totalCount: Int!
    currentPage: Int!
    totalPages: Int!
  }

  input ShipmentInput {
    shipperName: String!
    carrierName: String!
    pickupLocation: String!
    deliveryLocation: String!
    trackingNumber: String!
    status: String!
    weight: Float!
    rate: Float!
    estimatedDelivery: String!
    actualDelivery: String
  }

  type Query {
    shipments(
      page: Int
      limit: Int
      sortBy: String
      sortOrder: String
      status: String
    ): ShipmentConnection!
    
    shipment(id: ID!): Shipment
    
    me: User
  }

  type Mutation {
    login(email: String!, password: String!): AuthPayload!
    
    createShipment(input: ShipmentInput!): Shipment!
    
    updateShipment(id: ID!, input: ShipmentInput!): Shipment!
    
    deleteShipment(id: ID!): Boolean!
  }
`);

module.exports = schema;
