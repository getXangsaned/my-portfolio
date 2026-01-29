import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import ContactForm from "@/app/components/ContactForm";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: "6rem" }}>
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
