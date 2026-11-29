import type { Inquiry } from "@/types"

import { daysAgo } from "./seed-utils"

export const seedInquiries: Inquiry[] = [
  {
    id: "inq-1", propertyId: "prop-01", agentId: "agent-1", userId: "user-1",
    name: "Prakash Thapa", email: "user1@demo.com", phone: "+977 9812345678",
    message: "Namaste, is the price negotiable? I would like to visit this weekend.",
    status: "new", createdAt: daysAgo(1), updatedAt: daysAgo(1),
  },
  {
    id: "inq-2", propertyId: "prop-02", agentId: "agent-3", userId: "user-2",
    name: "Nisha Maharjan", email: "user2@demo.com", phone: "+977 9867654321",
    message: "Is the apartment available from next month? Are pets allowed?",
    status: "contacted", createdAt: daysAgo(4), updatedAt: daysAgo(3),
  },
  {
    id: "inq-3", propertyId: "prop-03", agentId: "agent-2", userId: null,
    name: "David Miller", email: "david.miller@example.com", phone: "+1 415 555 0134",
    message: "I am relocating to Pokhara. Could you share more photos of the balcony view?",
    status: "new", createdAt: daysAgo(2), updatedAt: daysAgo(2),
  },
  {
    id: "inq-4", propertyId: "prop-05", agentId: "agent-1", userId: "user-1",
    name: "Prakash Thapa", email: "user1@demo.com", phone: "+977 9812345678",
    message: "What are the monthly maintenance charges for this condo?",
    status: "closed", createdAt: daysAgo(15), updatedAt: daysAgo(10),
  },
  {
    id: "inq-5", propertyId: "prop-06", agentId: "agent-2", userId: null,
    name: "Hari Poudel", email: "hari.poudel@example.com", phone: "9845001122",
    message: "Is the land suitable for a bank loan? Please call me in the evening.",
    status: "new", createdAt: daysAgo(5), updatedAt: daysAgo(5),
  },
  {
    id: "inq-6", propertyId: "prop-07", agentId: "agent-3", userId: null,
    name: "Sunita KC", email: "sunita.kc@example.com", phone: "+977 9801122334",
    message: "We are an NGO looking for office space. Can we rent half of the floor?",
    status: "contacted", createdAt: daysAgo(8), updatedAt: daysAgo(6),
  },
  {
    id: "inq-7", propertyId: "prop-09", agentId: "agent-1", userId: "user-2",
    name: "Nisha Maharjan", email: "user2@demo.com", phone: "+977 9867654321",
    message: "Beautiful bungalow. Is there any flexibility on the price?",
    status: "new", createdAt: daysAgo(3), updatedAt: daysAgo(3),
  },
  {
    id: "inq-8", propertyId: "prop-12", agentId: "agent-2", userId: null,
    name: "Rajan Tamang", email: "rajan.tamang@example.com", phone: "9806543210",
    message: "I want to open a cafe. What advance and deposit are required?",
    status: "closed", createdAt: daysAgo(20), updatedAt: daysAgo(18),
  },
]
