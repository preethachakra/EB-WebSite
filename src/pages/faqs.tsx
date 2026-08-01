import Footer from "@/components/footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/lib/data";

export default function Faqs() {
    return (
        <div className="flex flex-col w-full justify-center">
            <img src="/Company graph logos/faq1 .png" alt="faqs" className="w-full h-[300px] mt-5 object-contain" />
            <h1 className="text-4xl font-bold text-orange mb-3 text-center">Frequently Asked Questions</h1>
            <Accordion
                type="single"
                collapsible
                className="max-w-5xl px-4 pb-10 mx-auto w-full"
            >
                {
                    faqs.map((faq, index) => (
                        <AccordionItem key={index} value={index.toString()}>
                            <AccordionTrigger className="text-xl font-bold">{faq.question}</AccordionTrigger>
                            <AccordionContent className="text-lg">
                                {
                                    faq?.answer_list ? (
                                        <ul>
                                            {
                                                faq?.answer_list.map((answer, index) => (
                                                    <li key={index}>{answer}</li>
                                                ))
                                            }
                                        </ul>
                                    ) : (
                                        <p>{faq.answer}</p>
                                    )
                                }

                            </AccordionContent>
                        </AccordionItem>
                    ))
                }

            </Accordion>
            <Footer />
        </div>
    )
}