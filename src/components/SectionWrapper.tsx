import React, { ReactNode } from "react";
import styles from "./SectionWrapper.module.css";

type SectionWrapperProps = {
  children: ReactNode;
  backgroundColor?: string;
  className?: string;
  id?: string;
};

const SectionWrapper = ({ 
  children, backgroundColor = "white", className = "", id }: SectionWrapperProps) => {
  return (
    <section
      id={id}
      className={`px-6 py-12 m-6 md:py-24 rounded-xl ${className}`}
      style={{ backgroundColor }}
    >
      {children}
    </section>
  );
};

export default SectionWrapper;
