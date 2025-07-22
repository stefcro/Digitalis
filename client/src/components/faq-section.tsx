import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    question: "Колку чинат вашите дигитални маркетинг услуги?",
    answer: "Нудиме 3 пакети: Starter (14,500 MKD месечно), Growth (24,500 MKD месечно) и Scale (36,500 MKD месечно). Секој пакет има различен обем на SEO, Meta реклами и управување социјални мрежи. Минималниот договор е 6 месеци."
  },
  {
    question: "Што е SEO и зошто ми е потребен за мојот бизнис?",
    answer: "SEO (Search Engine Optimization) е процес на оптимизирање на вашата веб страна за да се појавува повисоко во Google резултатите. Ова носи органски сообраќај, повеќе потенцијални клиенти и долгорочен раст без плаќање за секој клик."
  },
  {
    question: "Како функционираат Meta Ads (Facebook/Instagram реклами)?",
    answer: "Meta Ads ви овозможуваат да допрете до вашата идеална публика преку таргетирани реклами на Facebook и Instagram. Ние креираме кампањи, дизајнираме креативи, управуваме со буџетот и континуирано оптимизираме за најдобар ROAS (Return on Ad Spend)."
  },
  {
    question: "Што вклучува управувањето на социјални мрежи?",
    answer: "Управувањето на социјални мрежи вклучува стратегија за содржина, дизајн на објави, редовно објавување (1-3 пати неделно според пакетот), одговарање на коментари и пораки, како и месечни извештаи за ангажманот и растот."
  },
  {
    question: "За колку време ќе видам резултати?",
    answer: "SEO резултатите обично се видливи по 2-4 месеци, Meta Ads можат да донесат резултати веднаш (во првите недели), а социјалните мрежи градат публика постепено за 1-3 месеци. Секој бизнис е различен, но просечно првите резултати се за 30-60 дена."
  },
  {
    question: "Дали обезбедувате извештаи за резултатите?",
    answer: "Да! Секој месец добивате детален извештај со клучни метрики: SEO рангирања и сообраќај, Meta Ads трошоци и конверзии, раст на социјални мрежи, како и препораки за следниот месец."
  },
  {
    question: "Можам ли да го откажам договорот пред да заврши?",
    answer: "Минималниот договор е 6 месеци. По тој период, можете да го откажете со 30 дена известување. Ова ни овозможува да постигнеме мерливи резултати, бидејќи дигиталниот маркетинг бара време за оптимизација."
  },
  {
    question: "Дали работите со бизниси од мојата индустрија?",
    answer: "Работиме со разновидни индустрии: ресторани, салони за убавина, адвокатски канцеларии, градежништво, е-трговија, консалтинг и повеќе. Нашиот пристап се адаптира според специфичностите на секоја индустрија."
  },
  {
    question: "Што ако немам веб страна?",
    answer: "Не е проблем! Можеме да започнеме со Meta Ads и социјални мрежи веднаш, а за SEO ќе ви препорачаме партнери за изработка на веб страна или ќе работиме со вашиот постоечки веб дизајнер."
  },
  {
    question: "Колкав буџет треба да одвојам за реклами?",
    answer: "За Meta Ads препорачуваме минимум 10,000-15,000 MKD месечен рекламен буџет (дополнително на нашата услуга). За Google Ads во Scale пакетот, препорачуваме 15,000-25,000 MKD месечно за оптимални резултати."
  },
  {
    question: "Дали можам да го сменам пакетот во тек на соработката?",
    answer: "Да, можете да го надградите пакетот во секое време. Намалувањето на пакет е можно само при обновување на договорот (по 6 месеци). Промените влегуваат во сила од следниот месец."
  },
  {
    question: "Како да започнам соработка со вас?",
    answer: "Едноставно! Закажете 15-минутен состанок преку нашиот контакт формулар или директно не повикајте. Ќе ја анализираме вашата моментална состојба, ќе ви објасниме како функционира нашиот систем и ќе препорачаме најдобар пакет за вас."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Често поставувани прашања</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Одговори на најчестите прашања за нашите услуги и процеси
          </p>
        </div>
        
        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div 
              key={index} 
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors flex justify-between items-center"
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-primary flex-shrink-0" size={20} />
                ) : (
                  <ChevronDown className="text-primary flex-shrink-0" size={20} />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Не го најдовте одговорот што го барате?</p>
          <button
            onClick={() => {
              const element = document.getElementById('контакт');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors"
          >
            Контактирајте не
          </button>
        </div>
      </div>
    </section>
  );
}