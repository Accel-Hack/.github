import React from 'react';
import ServiceSections from '@/component/article/ServiceSections';
import ServiceIntro from '@/component/article/ServiceIntro';

const ServicesPage: React.FC = () => {
  return (
    <>
      <ServiceIntro />
      <ServiceSections />
    </>
  );
};

export default ServicesPage;
