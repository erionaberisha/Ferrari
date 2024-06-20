import React, { useState } from 'react';
import styled from 'styled-components';

const photos = [
  { id: 1, src: '/images/1934.jpg', description: 'Three Scuderia Ferrari cars in 1934' },
  { id: 2, src: '/images/1952.jpg', description: 'Ascari and Villoresi at the 1952 Italian Grand Prix, both driving Ferrari Tipo 500s.' },
  { id: 3, src: '/images/1960.jpg', description: 'In the early 1960s: everything in its production line was handmade by machinists, who followed technical drawings with extreme precision' },
  { id: 4, src: '/images/1967.jpg', description: 'The Dino 206 GT, first produced for the 1967 model year, was Ferrari'},
  { id: 5, src: '/images/1996.jfif', description: '1996 – champion Schumacher to Scuderia Ferrari' },
  { id: 6, src: '/images/schumacher.jpg', description: '2000–2004 – Schumacher dominates Formula One' },
  { id: 7, src: '/images/70th.jpg', description: '2017 – Ferrari 70th anniversary' },
  { id: 8, src: '/images/90th.jpg', description: '2019 – Scuderia Ferrari-s 90th anniversary' },
  { id: 9, src: '/images/2024.jpg', description: 'Fromula 1 -2024' },
];

const AboutWrapper = styled.div`
  padding: 80px;
  text-align: center;
  background-color: black;
  color:#ffffff;
`;

const PhotoContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
  position: relative;
  overflow: hidden;
  border-radius: 25px;

`;

const PhotoImage = styled.img`
  width: 50%;
  height: auto;
  object-fit: contain;
  transition: transform 0.9s ease;
`;

const PhotoDescription = styled.p`
  font-style: italic;
  width: 50%;
  padding-left: 20px;
  text-align: left;
  color:#ffffff;
`;

const ButtonContainer = styled.div`
  margin-top: 20px;
`;

const Button = styled.button`
  padding: 10px 20px;
  margin: 10px;
  background-color: red;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: darkred;
  }
`;

const About = () => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState('next');

  const handlePrevious = () => {
    setSlideDirection('prev');
    setTimeout(() => {
      setCurrentPhotoIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : photos.length - 1));
      setSlideDirection('next');
    }, 900);
  };

  const handleNext = () => {
    setSlideDirection('next');
    setTimeout(() => {
      setCurrentPhotoIndex((prevIndex) => (prevIndex < photos.length - 1 ? prevIndex + 1 : 0));
      setSlideDirection('prev');
    }, 900);
  };

  return (
    <AboutWrapper>
      <h2><b>About Ferrari</b></h2>
      <p><span><i> Our History: Celebrating Passion and Excellence</i></span></p>
      <p>
        Founded by Enzo Ferrari in 1929, Scuderia Ferrari initially served as a racing team under Alfa Romeo. By 1947, Ferrari emerged as an independent automobile manufacturer with the launch of the iconic Ferrari 125 S.
        In recent years, Ferrari has embraced hybrid technology and sustainability with models like the LaFerrari and SF90 Stradale. These cars blend performance with eco-consciousness, showcasing Ferrari's continued pursuit of excellence in automotive engineering.
        Ferrari's journey is not just about cars; it's a celebration of passion, craftsmanship, and Italian heritage. With a legacy rooted in racing success, innovation, and timeless design, Ferrari remains an enduring symbol of automotive excellence and luxury.
      </p>
      <PhotoContainer>
        <PhotoImage
          src={photos[currentPhotoIndex].src}
          alt={`Photo ${currentPhotoIndex + 1}`}
          className={`${slideDirection === 'next' ? 'slide-left' : 'slide-right'}`}
        />
        <PhotoDescription>{photos[currentPhotoIndex].description}</PhotoDescription>
      </PhotoContainer>
      <ButtonContainer>
        <Button onClick={handlePrevious}>Prev</Button>
        <Button onClick={handleNext}>Next</Button>
      </ButtonContainer>
      <b>Join us as we continue to drive forward with a relentless pursuit of perfection and a commitment to delivering unparalleled driving experiences.</b>
    </AboutWrapper>
  );
};

export default About;
