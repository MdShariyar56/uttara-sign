
import GetAQuoteHero from "@/components/GetAQuote/GetAQuoteHero";
import QuoteForm from "@/components/GetAQuote/QuoteForm";
import QuoteProcess from "@/components/GetAQuote/QuoteProcess";
import QuoteCTA from "@/components/GetAQuote/QuoteCTA";

export default function GetAQuotePage() {
  return (
    <main>
      <GetAQuoteHero />
      <QuoteForm />
      <QuoteProcess />
      <QuoteCTA />
    </main>
  );
}
