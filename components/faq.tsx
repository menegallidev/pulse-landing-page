import { SectionHeading } from "@/components/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/lib/content";

export function FAQ() {
  return (
    <section id="faq" className="section-spacing" aria-labelledby="faq-title">
      <div className="container-shell space-y-10">
        <SectionHeading
          badge="FAQ"
          titleId="faq-title"
          title="Perguntas frequentes"
          description="Tudo o que você precisa para começar com o Pulse de forma segura e simples."
        />

        <Accordion>
          {faqItems.map((item, index) => (
            <AccordionItem key={item.question} value={`item-${index + 1}`} defaultOpen={index === 0}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
