'use client';
import { useState } from 'react';

interface ProductSpecifications {
  [key: string]: string;
}

interface Product {
  id: number;
  title: string;
  description: string;
  image: string;
  category: 'Speaker' | 'Soundbar' | 'TWS' | 'Car Chargers' | 'Mobile Chargers' | 'Accessories';
  features: string[];
  price: string;
  specifications: ProductSpecifications;
  detailedDescription: string;
}

type CategoryType = 'All' | 'Speaker' | 'Soundbar' | 'TWS' | 'Car Chargers' | 'Mobile Chargers' | 'Accessories';

export default function ProductsGrid(): JSX.Element {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const products: Product[] = [
    // Speakers
   

    // Soundbars
    {
      id: 1,
      title: 'R-13',
      description: 'Advanced soundbar systems with surround sound technology, wireless subwoofer, and multiple connectivity options.',
      image: '/sb1.jpg',
      category: 'Soundbar',
      features: ['Surround Sound', 'Wireless Subwoofer', 'HDMI ARC', 'Voice Control'],
      price: 'Custom Solutions',
      specifications: {
        'Model': 'R-13',
        'Charging Port': 'Type-C',
        'Wireless Technology': 'True Wireless Stereo',
        'Connectivity': 'BT 5.3, USB, TF Card, FM Radio, AUX-In',
        'Power Output': '16W (8W x 2)',
        'Battery Capacity': '1200 mAh',
        'Special Features': 'RGB Light, Hands Free, Deep Bass',
        'Sound Quality': 'Crystal Clear Sound with Deep Bass',
        'Dimensions': 'Compact Portable Design',
        'Weight': 'Lightweight Construction'
      },
      detailedDescription: 'Transform your home entertainment with our premium soundbar featuring immersive surround sound technology and wireless connectivity for seamless integration.'
    },
     {
      id: 2,
      title: 'R-16',
      description: 'Advanced soundbar systems with surround sound technology, wireless subwoofer, and multiple connectivity options.',
      image: '/sb2.jpg',
      category: 'Soundbar',
      features: ['Surround Sound', 'Wireless Subwoofer', 'HDMI ARC', 'Voice Control'],
      price: 'Custom Solutions',
       specifications: {
        'Model': 'R-16',
        'Charging Port': 'Type-C',
        'Wireless Technology': 'True Wireless Stereo',
        'Connectivity': 'BT 5.3, USB, TF Card, FM Radio, AUX-In',
        'Power Output': '16W (8W x 2)',
        'Battery Capacity': '1200 mAh',
        'Special Features': 'RGB Light, Hands Free, Deep Bass',
        'Sound Quality': 'Crystal Clear Sound with Deep Bass',
        'Dimensions': 'Compact Portable Design',
        'Weight': 'Lightweight Construction'
      },
      detailedDescription: 'Transform your home entertainment with our premium soundbar featuring immersive surround sound technology and wireless connectivity for seamless integration.'
    },
     {
      id: 3,
      title: 'R-18L',
      description: 'Advanced soundbar systems with surround sound technology, wireless subwoofer, and multiple connectivity options.',
      image: '/sb3.jpg',
      category: 'Soundbar',
      features: ['Surround Sound', 'Wireless Subwoofer', 'HDMI ARC', 'Voice Control'],
      price: 'Custom Solutions',
        specifications: {
        'Model': 'R-18L',
        'Charging Port': 'Type-C',
        'Wireless Technology': 'True Wireless Stereo',
        'Connectivity': 'BT 5.3, USB, TF Card, FM Radio, AUX-In',
        'Power Output': '10W (5W x 2)',
        'Battery Capacity': '1200 mAh',
        'Special Features': 'RGB Light, Hands Free, Deep Bass',
        'Sound Quality': 'Crystal Clear Sound with Deep Bass',
        'Dimensions': 'Compact Portable Design',
        'Weight': 'Lightweight Construction'
      },
      detailedDescription: 'Transform your home entertainment with our premium soundbar featuring immersive surround sound technology and wireless connectivity for seamless integration.'
    },
    {
      id: 4,
      title: 'R-18N',
      description: 'Sleek and compact soundbar perfect for small to medium TVs with enhanced dialogue clarity and easy setup.',
      image: '/sb4.jpg',
      category: 'Soundbar',
      features: ['Dialogue Enhancement', 'Easy Setup', 'Remote Control', 'Wall Mountable'],
      price: 'Competitive Pricing',
     specifications: {
        'Model': 'R-18N',
        'Charging Port': 'Type-C',
        'Wireless Technology': 'True Wireless Stereo',
        'Connectivity': 'BT 5.3, USB, TF Card, FM Radio, AUX-In',
        'Power Output': '10W (5W x 2)',
        'Battery Capacity': '1200 mAh',
        'Special Features': 'RGB Light, Hands Free, Deep Bass',
        'Sound Quality': 'Crystal Clear Sound with Deep Bass',
        'Dimensions': 'Compact Portable Design',
        'Weight': 'Lightweight Construction'
      },
      detailedDescription: 'Ideal for smaller spaces, this compact soundbar delivers clear dialogue and enhanced audio without taking up much space.'
    },

       {
      id: 5,
      title: 'R-19',
      description: 'Sleek and compact soundbar perfect for small to medium TVs with enhanced dialogue clarity and easy setup.',
      image: '/sb5.jpg',
      category: 'Soundbar',
      features: ['Dialogue Enhancement', 'Easy Setup', 'Remote Control', 'Wall Mountable'],
      price: 'Competitive Pricing',
     specifications: {
        'Model': 'R-19',
        'Charging Port': 'Type-C',
        'Wireless Technology': 'True Wireless Stereo',
        'Connectivity': 'BT 5.3, USB, TF Card, FM Radio, AUX-In',
        'Power Output': '10W (5W x 2)',
        'Battery Capacity': '1200 mAh',
        'Special Features': 'RGB Light, Hands Free, Deep Bass',
        'Sound Quality': 'Crystal Clear Sound with Deep Bass',
        'Dimensions': 'Compact Portable Design',
        'Weight': 'Lightweight Construction'
      },
      detailedDescription: 'Ideal for smaller spaces, this compact soundbar delivers clear dialogue and enhanced audio without taking up much space.'
    },

    

     {
  id: 6,
  title: '10W Sprint',
  description: 'Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.',
  image: '/M1.png',
  category: 'Mobile Chargers',
  features: [
    'BIS Approved',
    '10W Fast Charging',
    'Low Ripple Voltage',
    'Stabilized Output',
    'Surge & Over Temperature Protection',
    'Glossy White PC Cabinet',
    'Compact & Lightweight',
    'Shock Proof',
    'All Protocols Supported'
  ],
  price: 'Competitive Pricing',
  specifications: {
    'Total Output Power': '10W',
    'Output': 'Single Output – Port A',
    'USB Output': '5V 2.1A',
    'AC Input': '100V - 240VAC',
    'Charging Protocols': 'AUTO'
  
  },
  detailedDescription: 'The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices.'
},

   {
  id: 7,
  title: '12W Sprint',
  description: 'Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.',
  image: '/M2.png',
  category: 'Mobile Chargers',
  features: [
    'BIS Approved',
    '10W Fast Charging',
    'Low Ripple Voltage (>5%)',
    'Stabilized Output',
    'Surge & Over Temperature Protection',
    'Glossy White PC Cabinet',
    'Compact & Lightweight',
    'All Protocols Supported'
  ],
  price: 'Competitive Pricing',
  specifications: {
    'Total Output Power': '12W',
    'Output': 'Single Output – Port A',
    'USB Output': '5V 2.4A',
    'AC Input': '100V - 240VAC',
    'Charging Protocols': 'AUTO'
  
  },
  detailedDescription: 'The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices.'
},



  {
  id: 8,
  title: '12W Sprint Dual USB',
  description: 'Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.',
  image: '/M3.png',
  category: 'Mobile Chargers',
  features: [
    'BIS Approved',
    '12W Fast Charging',
    'Low Ripple Voltage (>5%)',
    'Stabilized Output',
    'Surge & Over Temperature Protection',
    'Glossy White PC Cabinet',
    'Compact & Lightweight',
    'All Protocols Supported'
  ],
  price: 'Competitive Pricing',
  specifications: {
    'Total Output Power': '12W',
    'Output': 'Dual Output – Port A',
    'USB Output': '5V 2.4A',
    'AC Input': '100V - 240VAC',
    'Charging Protocols': 'AUTO'
  
  },
  detailedDescription: 'The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices.'
},




  {
  id: 9,
  title: '18W Flash',
  description: 'Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.',
  image: '/M4.png',
  category: 'Mobile Chargers',
  features: [
    'BIS Approved',
    '15W Fast Charging',
    'Low Ripple Voltage (>5%)',
    'Stabilized Output',
    'Surge & Over Temperature Protection',
    'Glossy White PC Cabinet',
    'Compact & Lightweight',
    'All Protocols Supported'
  ],
  price: 'Competitive Pricing',
  specifications: {
    'Total Output Power': '18W',
    'Output': 'Single Output – Port A',
    'USB Output': '5V3A,9V2A,12V1.5A',
    'AC Input': '100V - 240VAC',
    'Charging Protocols': 'AUTO'
  
  },
  detailedDescription: 'The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices.'
},


  {
  id: 10,
  title: '18W ',
  description: 'Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.',
  image: '/M5.png',
  category: 'Mobile Chargers',
  features: [
    'BIS Approved',
    '18W Fast Charging',
    'Low Ripple Voltage (>5%)',
    'Stabilized Output',
    'Surge & Over Temperature Protection',
    'Glossy White PC Cabinet',
    'Compact & Lightweight',
    'All Protocols Supported'
  ],
  price: 'Competitive Pricing',
  specifications: {
    'Total Output Power': '18W',
    'Output': 'Single Output – Port A',
    'USB Output': '5V3A,9V2A,12V1.5A',
    'AC Input': '100V - 240VAC',
    'Charging Protocols': 'AUTO'
  
  },
  detailedDescription: 'The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices.'
},





  {
  id: 12,
  title: '22.5W Flash',
  description: 'Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.',
  image: '/M7.png',
  category: 'Mobile Chargers',
  features: [
    'BIS Approved',
    '22.5W PD Charging',
    'Low Ripple Voltage (>5%)',
    'Stabilized Output',
    'Surge & Over Temperature Protection',
    'Glossy White PC Cabinet',
    'Compact & Lightweight',
    'All Protocols Supported'
  ],
  price: 'Competitive Pricing',
  specifications: {
    'Total Output Power': '22.5W',
    'Output': 'Single Output – Port A',
    'USB Output': ' 5V3A,9V2.5A,12V1.87A',
    'AC Input': '100V - 240VAC',
    'Charging Protocols': 'AUTO'
  
  },
  detailedDescription: 'The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices.'
},



  {
  id: 13,
  title: '24W Flash',
  description: 'Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.',
  image: '/M8.png',
  category: 'Mobile Chargers',
  features: [
    'BIS Approved',
    '24W PD Charging',
    'Low Ripple Voltage (>5%)',
    'Stabilized Output',
    'Surge & Over Temperature Protection',
    'Glossy White PC Cabinet',
    'Compact & Lightweight',
    'All Protocols Supported'
  ],
  price: 'Competitive Pricing',
  specifications: {
    'Total Output Power': '24W',
    'Output': 'Single Output – Port A',
    'USB Output': '5V3A,9V2.67A,12V2A',
    'AC Input': '100V - 240VAC',
    'Charging Protocols': 'AUTO'
  
  },
  detailedDescription: 'The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices.'
},


 


  {
  id: 15,
  title: ' 20W Dual',
  description: 'Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.',
  image: '/M10.png',
  category: 'Mobile Chargers',
  features: [
    'BIS Approved',
    '20 W PD and QC charging',
    'Low Ripple Voltage (>5%)',
    'Stabilized Output',
    'Surge & Over Temperature Protection',
    'Glossy White PC Cabinet',
    'Compact & Lightweight',
    'All Protocols Supported'
  ],
  price: 'Competitive Pricing',
  specifications: {
    'Total Output Power': '20W',
    'Dual Output': ' Port A & C',
    'USB Output': ' 5V3A,9V2.2A,12V1.67A',
    'AC Input': '100V - 240VAC',
    'Charging Protocols': 'AUTO'
  
  },
  detailedDescription: 'The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices.'
},


{
  id: 16,
  title: '30W PD',
  description: 'Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.',
  image: '/M11.png',
  category: 'Mobile Chargers',
  features: [
    'BIS Approved',
    ' 30W flash charging',
    'Low Ripple Voltage (>5%)',
    'Stabilized Output',
    'Surge & Over Temperature Protection',
    'Glossy White PC Cabinet',
    'Compact & Lightweight',
    'All Protocols Supported'
  ],
  price: 'Competitive Pricing',
  specifications: {
    'Total Output Power': '30W',
    'Single Output': 'Type C',
    'USB Output': ' 5V3A,9V3A,12V2.5A,15V2A,20V1.5A',
    'AC Input': '100V - 240VAC',
    'Charging Protocols': 'AUTO'
  
  },
  detailedDescription: 'The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices.'
},


{
  id: 17,
  title: '45W PD',
  description: 'Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.',
  image: '/M14.png',
  category: 'Mobile Chargers',
  features: [
    'BIS Approved',
    '45W flash charging',
    'Low Ripple Voltage (>5%)',
    'Stabilized Output',
    'Surge & Over Temperature Protection',
    'Glossy White PC Cabinet',
    'Compact & Lightweight',
    'All Protocols Supported'
  ],
  price: 'Competitive Pricing',
  specifications: {
    'Total Output Power': '45W',
    'Dual Output': 'Type C',
    'USB Output': '5V3A,9V3A,12V3A,15V3A,20V2.25A',
    'AC Input': '100V - 240VAC',
    'Charging Protocols': 'AUTO'
  
  },
  detailedDescription: 'The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices.'
},




{
  id: 18,
  title: '30W Flash',
  description: 'Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.',
  image: '/M12.png',
  category: 'Mobile Chargers',
  features: [
    'BIS Approved',
    ' 30W PD and QC charging',
    'Low Ripple Voltage (>5%)',
    'Stabilized Output',
    'Surge & Over Temperature Protection', 
    'Glossy White PC Cabinet',
    'Compact & Lightweight',
    'All Protocols Supported'
  ],
  price: 'Competitive Pricing',
  specifications: {
    'Total Output Power': '30W',
    'Dual Output': 'Port A ',
    'USB Output': '5V4A,9V3.33A,12V2.5A',
    'AC Input': '100V - 240VAC',
    'Charging Protocols': 'AUTO'
  
  },
  detailedDescription: 'The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices.'
},


{
  id: 19,
  title: '65W PD',
  description: 'Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.',
  image: '/M14.png',
  category: 'Mobile Chargers',
  features: [
    'BIS Approved',
    '65W flash charging',
    'Low Ripple Voltage (>5%)',
    'Stabilized Output',
    'Surge & Over Temperature Protection',
    'Glossy White PC Cabinet',
    'Compact & Lightweight',
    'All Protocols Supported'
  ],
  price: 'Competitive Pricing',
  specifications: {
    'Total Output Power': '65W',
    'Dual Output': 'Type C',
    'USB Output': '5V3A,9V3A,12V3A,15V3A,20V3.25A',
    'AC Input': '100V - 240VAC',
    'Charging Protocols': 'AUTO'
  
  },
  detailedDescription: 'The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices.'
},


{
  id: 20,
  title: '44W Flash',
  description: 'Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.',
  image: '/M15.png',
  category: 'Mobile Chargers',
  features: [
    'BIS Approved',
    '44W flash charging',
    'Low Ripple Voltage (>5%)',
    'Stabilized Output',
    'Surge & Over Temperature Protection',
    'Glossy White PC Cabinet',
    'Compact & Lightweight',
    'All Protocols Supported'
  ],
  price: 'Competitive Pricing',
  specifications: {
    'Total Output Power': '44W',
    'Dual Output': 'Port A',
    'USB Output': '5V4A,9V4.88A,12V3.67A,20V2.2A OR 11V4A',
    
    'AC Input': '100V - 240VAC',
    'Charging Protocols': 'AUTO'
  
  },
  detailedDescription: 'The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices.'
},




{
  id: 21,
  title: ' 65W Dual',
  description: 'Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.',
  image: '/M16.png',
  category: 'Mobile Chargers',
  features: [
    'BIS Approved',
    ' 65W PD and QC charging',
    'Low Ripple Voltage (>5%)',
    'Stabilized Output',
    'Surge & Over Temperature Protection',
    'Glossy White PC Cabinet',
    'Compact & Lightweight',
    'All Protocols Supported'
  ],
  price: 'Competitive Pricing',
  specifications: {
    'Total Output Power': '65W',
    'Dual Output': 'Port A & C',
    'USB Output': '5 5V3A,9V3A',
    'AC Input': '100V - 240VAC',
    'Charging Protocols': 'AUTO'
  
  },
  detailedDescription: 'The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices.'
},


{
  "id": 22,
  "title": "YD-108",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/s1.png",
  "category": "Speaker",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "YD-108",
    "Charging Port": "Type-C Charging Port",
    "Built-in Features": "Built-in Mic, FM Radio, AUX-In",
    "Driver": "52mm Driver",
    "Play Time": "8hrs of Play Time",
    "Sound Quality": "Crystal Clear Sound",

  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices."
},


{
  "id": 23,
  "title": "YD-06",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/s2.png",
  "category": "Speaker",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "YD-06",
    "Charging Port": "Type-C Charging Port",
    "Built-in Features": "Built-in Mic, FM Radio, AUX-In",
    "Driver": "52mm Driver",
    "Play Time": "2hrs of Play Time",
    "Sound Quality": "Crystal Clear Sound",

  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices."
},

{
  "id": 24,
  "title": "Q-37",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/s3.png",
  "category": "Speaker",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "Q-37",
    "Charging Port": "Type-C Charging Port",
    "Built-in Features": "Built-in Mic, FM Radio, AUX-In",
    "Driver": "52mm Driver",
    "Play Time": "2hrs of Play Time",
    "Sound Quality": "Crystal Clear Sound",

  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices."
},

{
  "id": 25,
  "title": "H-37",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/s4.png",
  "category": "Speaker",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "H-37",
    "Charging Port": "Type-C Charging Port",
    "Built-in Features": "Built-in Mic, FM Radio, AUX-In",
    "Driver": "52mm Driver",
    "Play Time": "2hrs of Play Time",
    "Sound Quality": "Crystal Clear Sound",

  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices."
},

{
  "id": 26,
  "title": "H-200",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/s5.png",
  "category": "Speaker",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "H-200",
    "Charging Port": "Type-C Charging Port",
    "Built-in Features": "Built-in Mic, FM Radio, AUX-In",
    "Driver": "52mm Driver",
    "Play Time": "2hrs of Play Time",
    "Sound Quality": "Crystal Clear Sound",

  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices."
},

{
  "id": 27,
  "title": "H-36",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/s6.png",
  "category": "Speaker",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "H-36",
    "Charging Port": "Type-C Charging Port",
    "Built-in Features": "Built-in Mic, FM Radio, AUX-In",
    "Driver": "52mm Driver",
    "Play Time": "2hrs of Play Time",
    "Sound Quality": "Crystal Clear Sound",

  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices."
},



{
  "id": 28,
  "title": "AC20E",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/T1.png",
  "category": "TWS",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "AC20E",
    "Earbud Battery": "30/35mAh",
    "Charging Case Battery": "230/400mAh",
    "Standby Time": "2300/4000hrs",
    "Charging Time": "1.2 hr",
    "Talk Time": "8–10 hr",
    "Waterproof Rating": "IPX4",
    "Smart Features": "Dual call support, automatic pairing on boot"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 29,
  "title": "AC60",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/T2.png",
  "category": "TWS",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "AC60",
    "Earbud Battery": "25/30mAh",
    "Charging Case Battery": "200/250mAh",
    "Standby Time": "3000hrs",
    "Charging Time": "1.2 hr",
    "Talk Time": "8–10 hr",
    "Waterproof Rating": "IPX4",
    "Smart Features": "Dual call support, automatic pairing on boot"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},







{
  "id": 31,
  "title": "A42",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/T4.png",
  "category": "TWS",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "A42",
    "Earbud Battery": "25/30mAh",
    "Charging Case Battery": "200/250/300mAh",
    "Standby Time": "2000/2500/3000hrs",
    "Charging Time": "1.3 hr",
    "Talk Time": "8–10 hr",
    "Waterproof Rating": "IPX4",
    "Smart Features": "Dual call support, automatic pairing on boot"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 32,
  "title": "BK-33",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/T5.png",
  "category": "TWS",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "BK-33",
    "Earbud Battery": "25/30mAh",
    "Charging Case Battery": "200/250mAh",
    "Standby Time": "2000/2300hrs",
    "Charging Time": "1.2 hr",
    "Talk Time": "8–10 hr",
    "Waterproof Rating": "IPX4",
    "Smart Features": "Dual call support, automatic pairing on boot"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 33,
  "title": "BK-54",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/T6.png",
  "category": "TWS",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "BK-54",
    "Earbud Battery": "25/30mAh",
    "Charging Case Battery": "200/250mAh",
    "Standby Time": "2000/2300hrs",
    "Charging Time": "1.2 hr",
    "Talk Time": "8–10 hr",
    "Waterproof Rating": "IPX4",
    "Smart Features": "Dual call support, automatic pairing on boot"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 34,
  "title": "A-1",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/T7.png",
  "category": "TWS",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "A-1",
    "Earbud Battery": "65mAh",
    "Charging Case Battery": "650mAh",
    "Standby Time": "100hrs",
    "Charging Time": "1hr",
    "Talk Time": "8–10 hr",
    "Waterproof Rating": "IPX4",
    "Smart Features": "Dual call support, automatic pairing on boot"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},



{
  "id": 35,
  "title": "A-2",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/T8.png",
  "category": "TWS",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "A-2",
    "Earbud Battery": "35mAh",
    "Charging Case Battery": "200mAh",
    "Standby Time": "100hrs",
    "Charging Time": "1hr",
    "Talk Time": "8–10 hr",
    "Waterproof Rating": "IPX4",
    "Smart Features": "Dual call support, automatic pairing on boot"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},



{
  "id": 36,
  "title": "218 (12W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/C1.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "218 (12W)",
    "Charger Type": "Dual USB Car Charger",
    "Material": "PC",
    "Input": "12-24V",
    "Output": "5V-2.4A (12W)",
    "LED": "Blue",
    "USB Colour": "Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},

{
  "id": 37,
  "title": "219 (12W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/C2.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "219 (12W)",
    "Charger Type": "Dual USB Car Charger",
    "Material": "Alumium+PC",
    "Input": "12-24V",
    "Output": "5V-2.4A (12W)",
    "LED": "Blue",
    "USB Colour": "Green/Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 38,
  "title": "215 (12W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/C3.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "215 (12W)",
    "Charger Type": "Dual USB Car Charger",
    "Material": "Alumium+PC",
    "Input": "12-24V",
    "Output": "5V-2.4A (12W)",
    "LED": "Blue",
    "USB Colour": "Green/Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 39,
  "title": "216 (12W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/C4.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "216 (12W)",
    "Charger Type": "Dual USB Car Charger",
    "Material": "Alumium+PC",
    "Input": "12-24V",
    "Output": "5V-2.4A (12W)",
    "LED": "Blue",
    "USB Colour": "Green/Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 40,
  "title": "C01 (12W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/C5.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "C01 (12W)",
    "Charger Type": " Mini Dual USB car charger",
    "Material": "ABS",
    "Input": "12-24V",
    "Output": "5V-2.4A Total (12W)",
    "LED": "Blue",
    "USB Colour": "Green/Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 41,
  "title": "218 (17W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/C6.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "218 (17W)",
    "Charger Type": " Dual USB Car Charger",
    "Material": "PC",
    "Input": "12-24V",
    "Output": "5V-3.4A Total (17W)",
    "LED": "Blue",
    "USB Colour": "Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 42,
  "title": "217 (17W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/C7.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "217 (17W)",
    "Charger Type": " Dual USB Car Charger",
    "Material": "PC",
    "Input": "12-24V",
    "Output": "5V-3.4A Total (17W)",
    "LED": "Blue",
    "USB Colour": "Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},





{
  "id": 43,
  "title": "PBK106-10K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/pb1.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PBK106-10K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 44,
  "title": " PBK105-10K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/pb2.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PBK105-10K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},

{
  "id": 45,
  "title": "PBK310-10K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/pb3.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PBK310-10K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 46,
  "title": "PBK169-10K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/pb4.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PBK169-10K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},

{
  "id": 47,
  "title": "PBK104-10K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/pb6.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PBK104-10K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},

{
  "id": 48,
  "title": "PBK210-10K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/pb7.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PBK210-10K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 49,
  "title": " TS-4N01",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/iot.png",
  "category": "IOT",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": " TS-4N01",
   

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},

{
  "id": 50,
  "title": "TS-F01",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/iot1.png",
  "category": "IOT",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "TS-F01",
   

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},

{
  "id": 51,
  "title": " TS-2401",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/iot2.png",
  "category": "IOT",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "TS-F01",
   

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 52,
  "title": "10A SMART SOCKET",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/iot3.png",
  "category": "IOT",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "10A SMART SOCKET",
   

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 53,
  "title": " BMTEBW20132S1A1C",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/ex2.png",
  "category": "Extension",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
   "Model": "BMTEBW20132S1A1C",
  
   

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 54,
  "title": "BMTEBC20132S1A2C",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/ex3.png",
  "category": "Extension",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
   "Model": "BMTEBC20132S1A2C",
  
   

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 55,
  "title": " BMTEBC30233S1A2C", 
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/ex4.png",
  "category": "Extension",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
   "Model": "BMTEBC30233S1A2C",
  
   

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 56,
  "title": "BMTEBC30033S1A2C", 
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/ex5.png",
  "category": "Extension",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
   "Model": "BMTEBC30033S1A2C",
  
   

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 57,
  "title": "BMTEBC40134S1A2C", 
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/ex6.png",
  "category": "Extension",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
   "Model": "BMTEBC40134S1A2C",
  
   

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},



{
  "id": 58,
  "title": "C-12 (38W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/niss1.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "C-12 (38W)",
    "Charger Type": "Dual USB Car Charger",
    "Material": "ABS+PC",
    "Input": "12-24V",
    "Output": "A18W+C30W ",
    "LED": "Blue",
    "USB Colour": "Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},



{
  "id": 59,
  "title": " C-12 C3 (38W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/niss2.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "C-12 C3",
    "Charger Type": "Dual USB Car Charger",
    "Material": "Alumium+PC",
    "Input": "12-24V",
    "Output": "A18W+C30W Total 38W ",
    "LED": "Blue",
    "USB Colour": "Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 60,
  "title": " 246 52.5W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/niss3.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": " 246 52.5W",
    "Charger Type": "Dual USB Car Charger",
    "Material": "Alumium+PC",
    "Input": "12-24V",
    "Output": " 5V/3A,9V/2.22A,12/1.67A ",
    "LED": "Blue",
    "USB Colour": "Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 61,
  "title": " C-12 C2 (75W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/niss4.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "C-12 C2 (75W)",
    "Charger Type": "Dual USB Car Charger",
    "Material": "Alumium+PC",
    "Input": "12-24V",
    "Output": " A30W+C45W Total 75W ",
    "LED": "Blue",
    "USB Colour": "Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},



{
  "id": 62,
  "title": "C-12 C1 (95W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/niss5.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "C-12 C1 (95W)",
    "Charger Type": "Dual USB Car Charger",
    "Material": "Alumium+PC",
    "Input": "12-24V",
    "Output": "A30W+C65W Total 95W ",
    "LED": "Blue",
    "USB Colour": "Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},



{
  "id": 63,
  "title": "C-12 C1 (95W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/nis1.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "C-12 C1 (95W)",
    "Charger Type": "Dual USB Car Charger",
    "Material": "Alumium+PC",
    "Input": "12-24V",
    "Output": "A30W+C65W Total 95W ",
    "LED": "Blue",
    "USB Colour": "Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 64,
  "title": " 215 (30W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/nis1.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "C 215 (30W)",
    "Charger Type": "Dual USB Car Charger",
    "Material": "PC",
    "Input": "12-24V",
    "Output": "5V-3.4A (30W)",
    "LED": "Blue",
    "USB Colour": "Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},





{
  "id": 65,
  "title": "239 (38W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/nis3.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "239 (38W)",
    "Charger Type": "Dual USB Car Charger",
    "Material": "PC",
    "Input": "12-24V",
    "Output": "5V-2.4 (12W)  ",
    "LED": "Blue",
    "USB Colour": "Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 66,
  "title": "SC070 (63W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/nis4.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": " SC070 (63W)",
    "Charger Type": "Dual USB Car Charger",
    "Material": "ABS+PC",
    "Input": "12-24V",
    "Output": "PD45+QC3.0, Total  63W",
    "LED": "Blue",
    "USB Colour": "Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 68,
  "title": " SC070A (83W)",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/nis4.png",
  "category": "Car Chargers",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "SC070A (83W)",
    "Charger Type": "Dual USB Car Charger",
    "Material": "ABS+PC",
    "Input": "12-24V",
    "Output": "PD45+QC3.0, Total  63W",
    "LED": "Blue",
    "USB Colour": "Black"
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},

{
  "id": 69,
  "title": "PBK06-10K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/nisss1.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PBK106-10K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 70,
  "title": "PBK169-20K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/nisss2.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PBK169-20K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},

{
  "id": 71,
  "title": "PBK104-20K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/nisss3.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PBK104-20K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 72,
  "title": "PBK104-20K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/nisss3.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PBK104-20K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},



{
  "id": 73,
  "title": "PBK105-20K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/nisss4.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PBK105-20K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},


{
  "id": 74,
  "title": "PBK310-20K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/nisss5.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PBK310-20K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},










{
  "id": 77,
  "title": "PBK210-20K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/nisss8.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PBK210-20K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},

{
  "id": 78,
  "title": "PBK170-20K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/nisss9.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PPBK170-20K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},

{
  "id": 79,
  "title": "PBK169-30K 12W",
  "description": "Compact and efficient 10W fast mobile charger with advanced protection features and universal compatibility.",
  "image": "/nisss10.png",
  "category": "Power Bank",
  "features": [
    "BIS Approved",
    "24W Flash charging",
    "Low Ripple Voltage",
    "Stabilized Output",
    "Surge & Over Temperature Protection",
    "Glossy White PC Cabinet",
    "Compact & Lightweight",
    "Shock Proof",
    "All Protocols Supported"
  ],
  "price": "Competitive Pricing",
  "specifications": {
    "Model": "PBK169-30K 12W",
    "Charger Type": " Type C",
    "Material": "PC+ABS",
    "Input": "5V-2.4A",
    "Output": "5V-2.4A",
    "LED": "Blue",
    "USB Colour": "Black,White"

  
  },
  "detailedDescription": "The 10W Sprint charger is a BIS-approved fast charger designed for safety and efficiency. With low ripple voltage, surge protection, and universal protocol support, it ensures reliable charging for a wide range of devices"
},

  ];

  const categories: CategoryType[] = ['All', 'Speaker', 'Soundbar', 'TWS', 'Car Chargers', 'Mobile Chargers', 'Power Bank', 'IOT', 'Extension'];

  const filteredProducts: Product[] = selectedCategory === 'All' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const getCategoryIcon = (category: string): JSX.Element => {
    const iconStyle = "w-5 h-5 flex items-center justify-center text-center";
    
    switch(category) {
      case 'Speaker': 
        return <div className={iconStyle} style={{fontSize: '16px'}}></div>;
      case 'Soundbar': 
        return <div className={iconStyle} style={{fontSize: '16px'}}></div>;
      case 'TWS': 
        return <div className={iconStyle} style={{fontSize: '16px'}}></div>;
      case 'Car Chargers': 
        return <div className={iconStyle} style={{fontSize: '16px'}}></div>;
      case 'Mobile Chargers': 
        return <div className={iconStyle} style={{fontSize: '16px'}}></div>;
      case 'Power Bank': 
        return <div className={iconStyle} style={{fontSize: '16px'}}></div>;
         case 'IOT': 
        return <div className={iconStyle} style={{fontSize: '16px'}}></div>;
            case 'Extension': 
        return <div className={iconStyle} style={{fontSize: '16px'}}></div>;
      default: 
        return <div className={iconStyle} style={{fontSize: '16px'}}></div>;
    }
  };

  const openProductDetail = (product: Product): void => {
    setSelectedProduct(product);
  };

  const closeProductDetail = (): void => {
    setSelectedProduct(null);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-indigo-900 mb-6">
            Our Product
           
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Supplying quality electronics to OEMs worldwide. Specialized in Speakers, Soundbars, TWS Earbuds, Car Chargers, Mobile Chargers, and Premium Accessories.
          </p>
          <div className="mt-8 flex justify-center">
            <div className="bg-white px-6 py-3 rounded-full shadow-lg">
              <span className="text-indigo-900 font-semibold">Total Products: {products.length}</span>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category: CategoryType) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === category
                  ? 'bg-indigo-900 text-white shadow-lg shadow-indigo-200'
                  : 'bg-white text-gray-700 hover:bg-indigo-900 hover:text-white shadow-md hover:shadow-lg'
              }`}
            >
              {getCategoryIcon(category)}
              {category}
              <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full ml-1">
                {category === 'All' ? products.length : products.filter(p => p.category === category).length}
              </span>
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product: Product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2">
              {/* Product Image */}
              <div className="relative h-40 overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-indigo-900 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 shadow-lg">
                    {getCategoryIcon(product.category)}
                    {product.category}
                  </span>
                </div>
                {product.id === 10 && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-green-500 to-green-600 text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse">
                      NEW
                    </span>
                  </div>
                )}
              </div>
              
              {/* Product Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-indigo-900 transition-colors">
                  {product.title}
                </h3>
                
                {/* Key Specifications */}
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <h4 className="text-sm font-bold text-gray-700 mb-3">Key Specifications</h4>
                  <div className="space-y-2">
                    {Object.entries(product.specifications).slice(0, 3).map(([key, value]: [string, string]) => (
                      <div key={key} className="flex justify-between text-xs">
                        <span className="text-gray-600 font-medium">{key}:</span>
                        <span className="font-semibold text-gray-900 text-right max-w-[60%] truncate">{value}</span>
                      </div>
                    ))}
                    {Object.keys(product.specifications).length > 3 && (
                      <div className="text-xs text-indigo-900 font-medium pt-1 border-t">
                        +{Object.keys(product.specifications).length - 3} more specifications
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="text-lg font-bold text-transparent bg-clip-text bg-indigo-900 to-teal-600">
                    {product.price}
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button 
                    onClick={() => openProductDetail(product)}
                    className="flex-1 bg-indigo-900 text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 text-sm whitespace-nowrap transform hover:scale-105"
                  >
                    View Details
                  </button>
                  <a 
                    href="/contact" 
                    className="flex-1 border-2 border-indigo-500 text-indigo-500 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-indigo-600 hover:text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 text-sm whitespace-nowrap transform hover:scale-105 text-center"
                  >
                    Get Quote
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Product Detail Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-orange-50 to-teal-50">
                <div className="flex items-center gap-3">
                  {getCategoryIcon(selectedProduct.category)}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{selectedProduct.title}</h3>
                    <span className="text-orange-600 font-medium">{selectedProduct.category}</span>
                  </div>
                </div>
                <button 
                  onClick={closeProductDetail}
                  className="text-gray-500 hover:text-gray-700 p-2 text-2xl leading-none hover:bg-gray-100 rounded-full transition-colors"
                >
                  ×
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Product Image */}
                  <div className="space-y-4">
                    <img 
                      src={selectedProduct.image}
                      alt={selectedProduct.title}
                      className="w-full h-80 object-cover rounded-lg shadow-md"
                    />
                    <div className="bg-gradient-to-r from-orange-50 to-teal-50 p-4 rounded-lg">
                      <h4 className="font-bold text-orange-600 mb-2">Product Category</h4>
                      <span className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 w-fit">
                        {getCategoryIcon(selectedProduct.category)}
                        {selectedProduct.category}
                      </span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="space-y-6">
                   

                    

                    <div>
                      <h4 className="font-bold text-gray-900 mb-3 text-lg">Technical Specifications</h4>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="space-y-3">
                          {Object.entries(selectedProduct.specifications).map(([key, value]: [string, string]) => (
                            <div key={key} className="flex justify-between text-sm border-b border-gray-200 pb-2">
                              <span className="text-gray-600 font-medium">{key}:</span>
                              <span className="font-semibold text-gray-900 text-right">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-teal-50 to-blue-50 p-4 rounded-lg border border-teal-200">
                      <h4 className="font-bold text-teal-600 mb-2">Pricing Information</h4>
                      <p className="text-lg font-bold text-teal-700">{selectedProduct.price}</p>
                      <p className="text-sm text-teal-600 mt-1">Contact us for bulk pricing and customization options</p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                      
                      <a 
                        href="/contact" 
                        className="flex-1 border-2 border-orange-500 text-orange-500 hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:text-white py-3 px-6 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 text-center"
                      >
                       Request Quote
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* No Products Message */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-xl font-bold text-gray-600 mb-2">No products found</h3>
            <p className="text-gray-500">Try selecting a different category</p>
          </div>
        )}
      </div>
    </section>
  );
}