import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import "../styles/FAQ.css";

function FAQ() {

  const faqs = [
    {
      question: "What is KYC?",
      answer:
        "KYC (Know Your Customer) is a mandatory process used by banks to verify the identity and address of customers before providing banking services."
    },
    {
      question: "What documents are required to open a bank account?",
      answer:
        "Generally, Aadhaar Card, PAN Card, Passport, Driving Licence or Voter ID along with address proof are required."
    },
    {
      question: "Can I apply for a home loan online?",
      answer:
        "Yes. Most banks allow customers to apply for home loans online by submitting digital documents and completing verification."
    },
    {
      question: "How does the AI Banking Assistant work?",
      answer:
        "The AI Assistant understands your banking policy questions and provides quick responses using stored banking policies and FAQs."
    },
    {
      question: "Is my information secure?",
      answer:
        "Yes. User authentication and secure database storage help protect your information and conversations."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">

      <div className="faq-header">
        <h2>Frequently Asked Questions</h2>
        <p>
          Find quick answers to the most common banking policy questions.
        </p>
      </div>

      <div className="faq-container">

        {faqs.map((faq, index) => (
          <div className="faq-item" key={index}>

            <div
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <h3>{faq.question}</h3>

              {activeIndex === index ? (
                <FaChevronUp />
              ) : (
                <FaChevronDown />
              )}
            </div>

            {activeIndex === index && (
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            )}

          </div>
        ))}

      </div>

    </section>
  );
}

export default FAQ;