import React from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';

const ModelDetailWrapper = styled.div`
  padding: 80px;
  text-align: center;
  background-color:black;
  color:white;

  img {
    width: 500px;
    height: 400px;
    object-fit: cover;
    border-radius:25 px;
  }
`;

const SpecsList = styled.ul`
  list-style-type: none;
  padding: 0;

  li {
    margin: 10px 0;
  }
`;

const models = [
  {
    id: 1,
    name: 'Ferrari 488',
    image: '/images/Ferrari_488.jpg',
    description: 'The Ferrari 488 is a mid-engine sports car that exemplifies the brands commitment to performance and design. Introduced in 2015, it features a 3.9-liter twin-turbocharged V8 engine producing 661 horsepower, allowing it to accelerate from 0 to 60 mph in just 3 seconds. With its aerodynamic styling, advanced electronics, and luxurious interior, the Ferrari 488 offers an exhilarating driving experience that combines speed, agility, and elegance.',
    specs: [
      { key: 'Engine', value: '3.9-liter twin-turbocharged V8' },
      { key: 'Power', value: '661 horsepower at 8,000 rpm' },
      { key: 'Torque', value: '561 lb-ft at 3,000 rpm' },
      { key: '0-60 mph', value: '3.0 seconds' },
      { key: 'Top Speed', value: '205 mph (330 km/h)' },
      { key: 'Transmission', value: '7-speed dual-clutch automatic' },
      { key: 'Drivetrain', value: 'Rear-wheel drive (RWD)' },
      { key: 'Curb Weight', value: 'Approximately 3,252 lbs (1,476 kg)' },
      { key: 'Dimensions (L x W x H)', value: '179.8 in x 76.9 in x 47.8 in (4,568 mm x 1,953 mm x 1,214 mm)' },
      { key: 'Fuel Economy', value: '15 mpg city / 22 mpg highway' },
      { key: 'Brakes', value: 'Carbon-ceramic' },
      { key: 'Suspension', value: 'Double wishbone (front), Multi-link (rear)' },
      { key: 'Tires', value: '245/35 ZR20 (front), 305/30 ZR20 (rear)' },
      { key: 'Interior', value: 'Leather upholstery, advanced infotainment system, and customizable options' },
      { key: 'Price', value: 'Starting around $262,647 (base model)' }
    ],
  },
  {
    id: 2,
    name: 'Ferrari F8',
    image: '/images/ferrari f8.avif',
    description: 'The Ferrari F8 Tributo is the successor to the 488, unveiled in 2019. It boasts a 3.9-liter twin-turbocharged V8 engine, generating an impressive 710 horsepower. This powerhouse enables the F8 to sprint from 0 to 60 mph in a mere 2.9 seconds. The F8 Tributo incorporates cutting-edge aerodynamics, refined styling, and state-of-the-art technology, offering unparalleled performance and driving pleasure. It stands as a tribute to Ferrari\'s engineering excellence and racing heritage.',
    specs: [
      { key: 'Engine', value: '3.9-liter twin-turbocharged V8' },
      { key: 'Power', value: '710 horsepower' },
      { key: '0-60 mph', value: '2.9 seconds' },
      { key: 'Top Speed', value: '211 mph' },
      { key: 'Price', value: '$300,000' }
    ],
  },
];


const ModelDetail = () => {
  //Funksioni parseInt konverton argumentin e tij të parë në një varg, analizon atë varg dhe më pas kthen një numër të plotë ose NaN.//
  const { id } = useParams();
  //the find method to locate the model where the id matches the given id
  const model = models.find(model => model.id === parseInt(id));

  if (!model) return <div>Model not found</div>;

  return (
    <ModelDetailWrapper>
      <h2>{model.name}</h2>
      <img src={model.image} alt={model.name} />
      <p>{model.description}</p>
      <h3>Specifications:</h3>
      <SpecsList>
        {model.specs.map((spec, index) => (
          <li key={index}>
            <strong>{spec.key}:</strong> {spec.value}
          </li>
        ))}
      </SpecsList>
    </ModelDetailWrapper>
  );
};

export default ModelDetail;
