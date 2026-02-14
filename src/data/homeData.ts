export const services = [
  {
    id: 'elderly',
    title: 'Elderly Care',
    image: '/images/SeniorCare.jpg',
    imageClassName: 'object-[50%_28%]',
    features: [
      'Mobility Support',
      'Medication',
      'Bathing & Hygiene',
      'Diaper Care',
      'Feeding',
      'Room Cleaning',
    ],
  },
  {
    id: 'baby',
    title: 'Baby Care / Nanny',
    image: '/images/BabyCare.jpg',
    imageClassName: 'object-center',
    features: ['Bathing', 'Feeding', 'Playtime', 'Sleep Routines', 'School Escort', 'Baby Laundry'],
  },
]

export const detailedFeatures = [
  {
    title: 'Medical & Clinical',
    items: [
      'Skilled Nursing & Wound Care',
      'Vital Signs Monitoring',
      'Physiotherapy Assistance',
      'Medication Management',
      'Post-Operative Care',
    ],
    icon: '🩺',
  },
  {
    title: 'Daily Living Assistance',
    items: [
      'Personal Care (Bathing/Grooming)',
      'Nutritious Meal Planning',
      'Housekeeping & Laundry',
      'Mobility Assistance',
      'Feeding Support',
    ],
    icon: '🚿',
  },
  {
    title: 'Emotional & Social',
    items: ['Companionship', 'Cognitive & Brain Games', 'Tech Support', 'Social Outings', 'Reading & Hobbies'],
    icon: '🤝',
  },
  {
    title: 'Logistics & Emergency',
    items: ['24/7 Emergency Response', 'Hospital & Bank Escort', 'Medical Concierge', 'Bill Payment Assistance'],
    icon: '🚑',
  },
  {
    title: 'Specialized Care',
    items: ['Dementia & Alzheimer Care', 'Palliative Care', 'Respite Care', "Parkinson's Support"],
    icon: '🧠',
  },
]

export const pricingPlans = [
  {
    name: 'Basic',
    price: 'INR 15k',
    summary: 'Essential assistance for daily living.',
    features: ['8 Hours / Day', 'Companionship', 'Meal Assistance', 'Basic Hygiene'],
  },
  {
    name: 'Standard',
    price: 'INR 25k',
    summary: 'Full-day support for elderly & recovery.',
    features: ['12 Hours / Day', 'Medication Mgmt', 'Mobility Support', 'Light Housekeeping'],
    highlight: true,
  },
  {
    name: 'Premium',
    price: 'INR 40k',
    summary: '24/7 specialized & critical care.',
    features: ['24/7 Live-in Care', 'Certified Nurse', 'Vitals Monitoring', 'Emergency Support'],
  },
]

export const testimonials = [
  'Very professional and caring staff. They treated my mother like their own family.',
  'Reliable nanny service. The background checks gave us peace of mind.',
  'Peace of mind for elderly care. The medical monitoring is excellent.',
]
