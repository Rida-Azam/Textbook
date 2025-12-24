import React from 'react';
import ChatKitIntegration from '../components/ChatKitIntegration';

interface Props {
  children: React.ReactNode;
}

const Root = ({ children }: Props): JSX.Element => {
  return (
    <>
      {children}
      <ChatKitIntegration />
    </>
  );
};

export default Root;