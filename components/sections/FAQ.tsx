"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const faqs = [
  {
    question: "初めてでも大丈夫ですか？",
    answer:
      "はい、ご安心ください。カウンセリングでお悩みや体の状態を伺ったうえで、無理のない施術を行います。着替えもご用意しております。",
  },
  {
    question: "どのくらいの頻度で通えばよいですか？",
    answer:
      "お体の状態によりますが、初めのうちは2〜3週間に1度、落ち着いてきたら月1回のメンテナンスをおすすめしています。",
  },
  {
    question: "産後でも施術を受けられますか？",
    answer:
      "産後2ヶ月以降、順調に回復されている方であれば施術可能です。ご不安な場合は、かかりつけ医にご相談のうえお越しください。",
  },
  {
    question: "予約の変更・キャンセルはできますか？",
    answer:
      "前日18時までにLINEにてご連絡いただければ無料で変更・キャンセルが可能です。それ以降はキャンセル料が発生する場合があります。",
  },
  {
    question: "駐車場・駐輪場はありますか？",
    answer:
      "専用駐車場はございません。近隣のコインパーキングをご利用ください。自転車はビル入口前に駐輪スペースがございます。",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad bg-white">
      <Container>
        <SectionHeading label="FAQ" title="よくあるご質問" />

        <ul className="divide-y divide-cream-200 border-y border-cream-200">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <li key={faq.question}>
                <button
                  type="button"
                  className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors hover:bg-cream-50/50 sm:py-7"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span className="text-[15px] font-medium leading-relaxed text-ink sm:text-base">
                    <span className="mr-3 font-serif text-accent/50">Q.</span>
                    {faq.question}
                  </span>
                  <span
                    className={`mt-1 shrink-0 text-xl font-light text-accent transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pl-8 text-[14px] leading-[1.95] text-ink-muted sm:pb-7 sm:text-[15px]">
                      <span className="mr-2 font-serif text-accent">A.</span>
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
