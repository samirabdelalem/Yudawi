import { Router } from 'express';

const router = Router();

// Mock data (same as frontend for consistency)
const providers = [
  {
    id: "1",
    type: "DOCTOR",
    name: "Dr. Ahmed Hassan Kamal",
    specialty: "Interventional Cardiologist",
    address: "Nasr City Medical Tower, Tower 4, Floor 3",
    city: "Nasr City",
    governorate: "Cairo",
    country: "Egypt",
    phone: "010-1234-5678",
    rating: 4.9,
    reviewCount: 1240,
    experience: 18,
    waitTimeMin: 25,
    consultFee: 400,
    isVerified: true,
    images: ["https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed"],
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    type: "DOCTOR",
    name: "Dr. Sarah Mohamed",
    specialty: "Dermatologist",
    address: "Maadi Star Towers",
    city: "Maadi",
    governorate: "Cairo",
    country: "Egypt",
    phone: "012-3456-7890",
    rating: 4.8,
    reviewCount: 850,
    experience: 12,
    waitTimeMin: 45,
    consultFee: 350,
    isVerified: true,
    images: ["https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"],
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    type: "HOSPITAL",
    name: "Al Salam International Hospital",
    address: "Corniche El Nile",
    city: "Maadi",
    governorate: "Cairo",
    country: "Egypt",
    phone: "19888",
    rating: 4.7,
    reviewCount: 3200,
    isVerified: true,
    images: ["https://placehold.co/600x400?text=Hospital"],
    createdAt: new Date().toISOString(),
    beds: 350,
    specialties: ["Cardiology", "Oncology", "Orthopedics"],
  },
];

// Get all providers
router.get('/', (req, res) => {
  const { type, governorate } = req.query;
  let filtered = providers;

  if (type) {
    filtered = filtered.filter(p => p.type === String(type).toUpperCase());
  }

  if (governorate) {
    filtered = filtered.filter(p => p.governorate.toLowerCase() === String(governorate).toLowerCase());
  }

  res.json(filtered);
});

// Get provider by ID
router.get('/:id', (req, res) => {
  const provider = providers.find(p => p.id === req.params.id);
  if (provider) {
    res.json(provider);
  } else {
    res.status(404).json({ message: 'Provider not found' });
  }
});

export default router;
