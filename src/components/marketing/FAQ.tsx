import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ_ITEMS = [
    {
        question: "Does this integrate with my DMS (Reynolds/CDK)?",
        answer: "Yes. We have direct API integrations with CDK Drive, Reynolds & Reynolds, and Tekion. We sync customer data and service appointments in real-time.",
    },
    {
        question: "How long does onboarding take?",
        answer: "Typical setup takes 5-7 business days. We configure your AI agents, train them on your specific pricing, and plug into your calendar.",
    },
    {
        question: "Is there a long-term contract?",
        answer: "No. We operate on a month-to-month basis. We believe our results should keep you as a customer, not a contract lock-in.",
    },
    {
        question: "Can the AI handle angry customers?",
        answer: "Our agents are trained to de-escalate. If a sentiment threshold is breached, the call/chat is immediately routed to your Service Manager with a full transcript.",
    },
];

export function FAQ() {
    return (
        <section id="faq" className="py-24 bg-zinc-900/30">
            <div className="container px-4 md:px-8 max-w-3xl">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-white mb-12">
                    Frequently Asked Questions
                </h2>

                <Accordion type="single" collapsible className="w-full">
                    {FAQ_ITEMS.map((item, i) => (
                        <AccordionItem key={i} value={`item-${i}`} className="border-zinc-800">
                            <AccordionTrigger className="text-left text-zinc-100 hover:text-primary transition-colors hover:no-underline py-6 text-lg">
                                {item.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-zinc-400 text-base leading-relaxed pb-6">
                                {item.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
