import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    question: "Зошто да ги одберете Digitalis а не некој друг?",
    answer: "Ние сме експерти во органски и платен маркетинг, со долго искуство и примена на гарантирани техники за раст и развој на бизниси од секое поле. Без разлика дали имате е-продавница, нудите услуги или продавате продукти, ги знаеме сценаријата за раст во секоја индустријa."
  },
  {
    question: "Што ми е потребно за да започнам?",
    answer: "За почеток, потребно е да закажете консултација по која доколку се решите за соработка со нас, изготвуваме план врз база на вашите цели. Ги формираме главните цели кои треба да се достигнат, сите канали на комуникација и сите промени кои се потребни."
  },
  {
    question: "Како ќе ми помогнете да го зголемам онлајн присуството на мојот бизнис?",
    answer: "Ќе анализираме каде се наоѓа вашиот бизнис во моментов, ќе поставиме јасна стратегија и ќе имплементираме тактики како што се оптимизација на вашата веб-страница, креирање квалитетна содржина, реклами насочени кон вистинската публика и користење на најновите трендови."
  },
  {
    question: "Колку време е потребно за да се видат резултатите?",
    answer: "Времето за резултати зависи од стратегијата. SEO резултатите обично се видливи за 3-6 месеци, додека платените реклами и маркетинг на социјални медиуми можат да покажат резултати за неколку недели."
  },
  {
    question: "Дали потпишуваме договор за соработка и кој е минималниот период?",
    answer: "Да, најчесто работиме со договори за соработка за период од најмалку 3-6 месеци за да овозможиме квалитетна имплементација на стратегиите и мерливи резултати."
  },
  {
    question: "Како ќе ја мериме успешноста на кампањите?",
    answer: "Пред да започнеме, ќе направиме анализа на вашите клучни индикатори и дефинирање на истите. Ќе користиме алатки како Google Analytics, Facebook Business Manager и други платформи за следење на KPI како што се сообраќај, конверзии, ROI и други релевантни метрики."
  },
  {
    question: "Што вклучува вашиот SEO пакет?",
    answer: "Нашите SEO пакети вклучуваат техничка анализа на веб-страницата, on-page оптимизација, off-page линк билдинг, клучни зборови истражување, оптимизација на содржина и локален SEO."
  },
  {
    question: "Кога можам да очекувам подобрување на позициите на Google?",
    answer: "SEO е долгорочен процес, а првите резултати се гледаат по 3-6 месеци. Сепак, времето зависи од конкуренцијата и состојбата на вашата веб-страница."
  },
  {
    question: "Ќе добивам ли редовни SEO извештаи и анализи?",
    answer: "Да, испраќаме детални извештаи со напредокот, рангирањето и препораки за подобрување секој месец."
  },
  {
    question: "На кои социјални мрежи препорачувате да бидам активен?",
    answer: "Зависи од вашата индустрија и публика. Најчесто препорачуваме Facebook, Instagram, LinkedIn, TikTok или YouTube, во зависност од вашите цели."
  },
  {
    question: "Колку често ќе се објавува содржина?",
    answer: "Зависи од стратегијата, но обично препорачуваме 3-5 објави неделно за оптимален ангажман."
  },
  {
    question: "Дали нудите пакети или работите според индивидуални барања?",
    answer: "Нудиме и пакети но и персонализирани решенија според потребите на вашиот бизнис. Доколку обемот на работа или проектот е уникатен, можете да не контактирате за персонализирано решение."
  },
  {
    question: "Како се наплаќаат услугите – месечно, квартално или по проект?",
    answer: "Склучуваме првичен договор на 3 месеци, со можност за продолжување. За клиенти со кои соработуваме на подолг рок следи и попуст."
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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Чести прашања</h2>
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