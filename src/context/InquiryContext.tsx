import React, { createContext, useContext, useState } from "react";

interface InquiryContextType {
  isOpen: boolean;
  selectedService: string;
  openInquiry: (service?: string) => void;
  closeInquiry: () => void;
  setSelectedService: (service: string) => void;
}

const InquiryContext = createContext<InquiryContextType>({
  isOpen: false,
  selectedService: "Website Development",
  openInquiry: () => {},
  closeInquiry: () => {},
  setSelectedService: () => {},
});

export const InquiryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("Website Development");

  const openInquiry = (service?: string) => {
    if (service) setSelectedService(service);
    setIsOpen(true);
  };

  const closeInquiry = () => setIsOpen(false);

  return (
    <InquiryContext.Provider
      value={{ isOpen, selectedService, openInquiry, closeInquiry, setSelectedService }}
    >
      {children}
    </InquiryContext.Provider>
  );
};

export const useInquiry = () => useContext(InquiryContext);
