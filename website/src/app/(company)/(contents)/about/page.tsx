import React from 'react';
import AboutSections from '@/component/article/AboutSections';
import AboutIntro from '@/component/article/AboutIntro';

const AboutPage: React.FC = () => {
  return (
    <>
      <AboutIntro />
      <AboutSections />
    </>
  );
};

export default AboutPage;
