import React, { useState } from "react";

const faqs = [
  {
    question: "Is HelloBooks.ai built specifically for restaurants?",
    answer:
      "Yes, HelloBooks.ai is designed specifically for restaurants to track orders, food costs, and revenue across dine-in, takeaway, and delivery channels.",
  },
  {
    question: "Can I track delivery platform orders like Zomato or Swiggy?",
    answer:
      "Absolutely. You can monitor all your delivery platform orders in one place and analyze performance across different channels.",
  },
  {
    question: "Does it help with food cost tracking?",
    answer:
      "Yes, HelloBooks.ai automatically calculates and tracks food cost percentages so you can maintain healthy profit margins.",
  },
  {
    question: "Is it suitable for small restaurants?",
    answer:
      "Yes, it works perfectly for small to large restaurants by providing simple yet powerful insights into daily operations.",
  },
  {
    question: "Can I see daily performance reports?",
    answer:
      "You get real-time daily performance insights including orders, revenue, and profitability at a glance.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-slate-900 text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold">
            General FAQs
          </h2>
          <p className="text-gray-400 mt-4 text-sm md:text-base">
            Everything you need to know about how HelloBooks.ai helps restaurants manage accounting and operations.
          </p>
        </div>

        {/* FAQ LIST */}
        <div className="mt-14 max-w-3xl mx-auto space-y-4">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-slate-900/60 border border-white/10 rounded-xl p-5 cursor-pointer hover:bg-slate-800 transition"
              onClick={() => toggleFAQ(index)}
            >

              <div className="flex justify-between items-center">
                <p className="text-sm md:text-base font-medium">
                  {faq.question}
                </p>

                <span className="text-gray-400 text-xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </div>

              {openIndex === index && (
                <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default FAQ;