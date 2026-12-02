import type { Inquiry } from "@/types"

import { daysAgo } from "./seed-utils"

export const seedInquiries: Inquiry[] = [
  {
    id: "inq-1", propertyId: "prop-01", agentId: "agent-1", userId: "user-1",
    name: "Thanakorn Boonmee", email: "user1@demo.com", phone: "+66 89 123 4567",
    message: "Sawasdee, is the price negotiable? I would like to visit this weekend.",
    status: "new", createdAt: daysAgo(1), updatedAt: daysAgo(1),
  },
  {
    id: "inq-2", propertyId: "prop-02", agentId: "agent-3", userId: "user-2",
    name: "Kanokwan Saelim", email: "user2@demo.com", phone: "+66 86 765 4321",
    message: "Is the apartment available from next month? Are pets allowed?",
    status: "contacted", createdAt: daysAgo(4), updatedAt: daysAgo(3),
  },
  {
    id: "inq-3", propertyId: "prop-03", agentId: "agent-2", userId: null,
    name: "David Miller", email: "david.miller@example.com", phone: "+1 415 555 0134",
    message: "I am relocating to Phuket. Could you share more photos of the balcony view?",
    status: "new", createdAt: daysAgo(2), updatedAt: daysAgo(2),
  },
  {
    id: "inq-4", propertyId: "prop-05", agentId: "agent-1", userId: "user-1",
    name: "Thanakorn Boonmee", email: "user1@demo.com", phone: "+66 89 123 4567",
    message: "What are the monthly maintenance charges for this condo?",
    status: "closed", createdAt: daysAgo(15), updatedAt: daysAgo(10),
  },
  {
    id: "inq-5", propertyId: "prop-06", agentId: "agent-2", userId: null,
    name: "Wichai Phromma", email: "wichai.phromma@example.com", phone: "0845001122",
    message: "Is the land suitable for a bank loan? Please call me in the evening.",
    status: "new", createdAt: daysAgo(5), updatedAt: daysAgo(5),
  },
  {
    id: "inq-6", propertyId: "prop-07", agentId: "agent-3", userId: null,
    name: "Malee Chanthara", email: "malee.chanthara@example.com", phone: "+66 80 112 2334",
    message: "We are an NGO looking for office space. Can we rent half of the floor?",
    status: "contacted", createdAt: daysAgo(8), updatedAt: daysAgo(6),
  },
  {
    id: "inq-7", propertyId: "prop-09", agentId: "agent-1", userId: "user-2",
    name: "Kanokwan Saelim", email: "user2@demo.com", phone: "+66 86 765 4321",
    message: "Beautiful bungalow. Is there any flexibility on the price?",
    status: "new", createdAt: daysAgo(3), updatedAt: daysAgo(3),
  },
  {
    id: "inq-8", propertyId: "prop-12", agentId: "agent-2", userId: null,
    name: "Arthit Somboon", email: "arthit.somboon@example.com", phone: "0806543210",
    message: "I want to open a cafe. What advance and deposit are required?",
    status: "closed", createdAt: daysAgo(20), updatedAt: daysAgo(18),
  },
]
