"use client";
import Image from "next/image";
import styles from "./page.module.css";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import getAccordionData from "@/utils/getAccordionData";

export default function Home() {
  const [accordionData, setAccordionData] = useState([]);
  // const [isOpen, setIsOpen] = useState(null);
  const [isAccordionOpen, setIsAccordionOpen] = useState([]);

  useEffect(() => {
    const data = getAccordionData();
    setAccordionData(data);
  }, []);

  const data = accordionData;

  // const toggleAccordion = (index) => {
  //   setIsOpen((prevIsOpen) => (prevIsOpen === index ? null : index));
  // };
  const toggleAccordion = (index) => {
    setIsAccordionOpen((prevIsAccordionOpen) => {
      return prevIsAccordionOpen.includes(index)
        ? prevIsAccordionOpen.filter((item) => item !== index)
        : [...prevIsAccordionOpen, index];
    });
  };
  return (
    <div className={styles.container}>
      {/* <div className={styles.backgroundContainer}>
        <div className={styles.background}>
          <Image
            src="/assets/background-pattern-desktop.svg"
            alt="background pattern"
            priority
            width={500}
            height={300}
            // fill
            className={styles.backgroundImage}
          />
        </div>
      </div> */}
      <section className={styles.accordionSection}>
        <div className={styles.accordionHeader}>
          <Image
            src="/assets/icon-star.svg"
            alt="Icon star"
            priority
            width={30}
            height={30}
            className={styles.accordionHeaderImage}
          />
          <h1 className={styles.accordionTitle}>FAQS</h1>
        </div>

        <section className={styles.accordionContent}>
          {data.map((item, index) => (
            <>
              <section className={styles.accordionCard} key={index}>
                <div
                  className={styles.accordionItem}
                  onClick={() => toggleAccordion(index)}
                >
                  <h4> {item.question}</h4>
                  <Image
                    key={index}
                    src={
                      isAccordionOpen.includes(index)
                        ? "/assets/icon-minus.svg"
                        : "/assets/icon-plus.svg"
                    }
                    // src={isOpen === index ? "/assets/icon-minus.svg" : "/assets/icon-plus.svg"}
                    alt="Icon plus"
                    priority
                    width={25}
                    height={25}
                    className={styles.accordionIcon}
                  />
                </div>
                <AnimatePresence>
                  {isAccordionOpen.includes(index) && (
                    <motion.p
                      className={styles.accordionDescription}
                      //  key={index}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.9, ease: "easeInOut" }}
                      // className={styles.accordionDescription}
                      // initial={{ width: 0, opacity: 0 }}
                      // animate={{ width: "auto", opacity: 1 }}
                      // exit={{ width: 0, opacity: 0 }}
                      //  transition={{ duration: 0.9, ease: "easeInOut" }}
                    >
                      {item.answer}
                    </motion.p>
                  )}
                  {/* {isOpen === index && (
                    <motion.p
                     className={styles.accordionDescription}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                       transition={{ duration: 0.9, ease: "easeInOut" }}
                      // className={styles.accordionDescription}
                      // initial={{ width: 0, opacity: 0 }}
                      // animate={{ width: "auto", opacity: 1 }}
                      // exit={{ width: 0, opacity: 0 }}
                      //  transition={{ duration: 0.9, ease: "easeInOut" }}
                    >
                      {item.answer}
                    </motion.p>
                  )} */}
                </AnimatePresence>
              </section>

              <span className={styles.accordionDivider}></span>
            </>
          ))}
        </section>
      </section>
    </div>
  );
}

{
  /* <details className={styles.accordionItem} close>
            <summary className={styles.accordionQuestion}>
              What is the purpose of this FAQ section?
            </summary>
            <div className={styles.accordionAnswer}>
              This FAQ section is designed to provide answers to common questions
              about our services and policies.
            </div>
          </details> */
}
