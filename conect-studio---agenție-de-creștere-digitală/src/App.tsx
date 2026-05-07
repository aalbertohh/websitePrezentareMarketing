import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ChevronRight, PlayCircle, Star, Phone, Globe, Video, MapPin, Gauge, Instagram, Facebook } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { cn } from '@/src/lib/utils';

// --- Components ---

const Logo = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center gap-2", className)}>
    <div className="relative w-8 h-8 flex items-center justify-center">
       {/* Square Frame */}
       <div className="absolute inset-0 border-2 border-brand-primary rounded-sm opacity-20" />
       <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-brand-primary" />
       <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-brand-primary" />
       <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-brand-primary" />
       <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-brand-primary" />
       
       <div className="relative flex items-center justify-center">
         <div className="w-1.5 h-1.5 bg-brand-primary rounded-full" />
         <div className="w-4 h-[1px] bg-brand-primary -rotate-45" />
         <div className="w-1.5 h-1.5 bg-brand-primary rounded-full absolute -right-2 top-0" />
       </div>
    </div>
    <span className="font-display font-bold text-xl tracking-tighter uppercase">CONECT STUDIO</span>
  </div>
);

const Section = ({ 
  children, 
  className, 
  id 
}: { 
  children: React.ReactNode; 
  className?: string; 
  id?: string 
}) => (
  <section id={id} className={cn("py-12 md:py-24 px-5 md:px-12", className)}>
    <div className="max-w-6xl mx-auto">
      {children}
    </div>
  </section>
);

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-brand-border">
    <div className="max-w-6xl mx-auto px-5 h-16 md:h-20 flex items-center justify-between">
      <Logo />
      <div className="flex items-center gap-4">
        <a href="#contact" className="bg-brand-primary text-white px-4 md:px-6 py-2 md:py-2.5 rounded-full font-bold text-xs md:text-sm hover:scale-105 active:scale-95 transition-all">
          Cere un Audit
        </a>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <Section className="pt-32 md:pt-48 pb-16 md:pb-32 overflow-hidden">
    <div className="grid lg:grid-cols-2 gap-10 md:gap-20 items-center">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-surface border border-brand-border rounded-full mb-6">
          <div className="w-1.5 h-1.5 bg-brand-accent rounded-full animate-pulse" />
          <span className="text-[10px] font-bold tracking-widest uppercase opacity-70">
            Strategic Growth Studio
          </span>
        </div>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-6 md:mb-8">
          Atragem clienți noi pentru <span className="text-accent">afacerea ta.</span>
        </h1>
        <p className="text-base md:text-xl text-neutral-500 mb-8 md:mb-12 max-w-xl leading-relaxed">
          Nu livrăm simple site-uri, ci ecosisteme de conversie: Strategie, Design Premium, Producție Video și SEO Local. Totul cu zero risc financiar până la validarea direcției.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 md:gap-5">
          <a href="#contact" className="bg-brand-primary text-white px-8 py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg inline-flex items-center justify-center gap-2 hover:bg-neutral-800 active:scale-[0.98] transition-all shadow-xl shadow-neutral-200">
            Începe Creșterea
            <ChevronRight className="w-5 h-5" />
          </a>
          <button className="px-8 py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg inline-flex items-center justify-center gap-2 border border-brand-border hover:bg-brand-surface transition-all">
            <PlayCircle className="w-5 h-5 opacity-60" />
            Vezi Procesul
          </button>
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.98, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative mt-8 md:mt-0"
      >
        <div className="aspect-[4/3] bg-neutral-100 rounded-[2.5rem] overflow-hidden relative group shadow-2xl border border-brand-border">
          <img 
            src="https://images.unsplash.com/photo-1600880212319-7832e5ef85ff?q=80&w=2070&auto=format&fit=crop" 
            alt="Conect Studio Strategy" 
            className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-105 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 md:w-24 h-16 md:h-24 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <PlayCircle className="w-10 md:w-14 h-10 md:h-14 text-white fill-white/20" />
            </div>
          </div>
          
          <div className="absolute bottom-6 left-6 right-6">
            <div className="bg-white/90 backdrop-blur-xl p-4 md:p-6 rounded-2xl flex items-center gap-4 border border-white/50">
              <div className="w-10 md:w-12 h-10 md:h-12 bg-brand-primary rounded-xl flex items-center justify-center">
                <Gauge className="text-brand-accent w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Performanță Reclamă</p>
                <p className="text-brand-primary font-bold text-sm md:text-base">ROAS mediu de 4.8x</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute -top-6 -right-6 hidden lg:block">
           <div className="bg-white p-5 rounded-2xl shadow-xl border border-brand-border flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-accent/10 rounded-lg flex items-center justify-center">
                <Star className="text-brand-accent w-5 h-5 fill-brand-accent" />
              </div>
              <div>
                <p className="font-bold text-sm">Rating 5.0</p>
                <p className="text-[10px] uppercase font-bold text-neutral-400">Feedback Clienți</p>
              </div>
           </div>
        </div>
      </motion.div>
    </div>
  </Section>
);

const Problem = () => (
  <Section className="bg-brand-surface">
    <div className="text-center mb-12 md:mb-20">
      <h2 className="text-3xl md:text-5xl font-bold mb-6">Produsul tău este excelent. <br /><span className="text-neutral-400">De ce este invizibil?</span></h2>
      <p className="text-neutral-500 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
        Antreprenorii pierd peste 60% din oportunități dintr-o singură cauză: deconectarea dintre calitatea serviciului lor și prezența lor digitală.
      </p>
    </div>
    <div className="grid md:grid-cols-2 gap-6 md:gap-8">
      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-brand-border group hover:border-brand-accent/30 transition-all">
        <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center mb-8">
          <Globe className="text-brand-primary w-6 h-6" />
        </div>
        <h3 className="text-2xl font-bold mb-4">Interfețe care Obosesc</h3>
        <p className="text-neutral-500 leading-relaxed text-sm md:text-base">
          Un site învechit sau lent nu e doar un detaliu tehnic. Este o barieră psihologică care sugerează lipsă de profesionalism. Clienții tăi decid în primele 3 secunde.
        </p>
      </div>
      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-brand-border group hover:border-brand-accent/30 transition-all">
        <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center mb-8">
          <MapPin className="text-brand-primary w-6 h-6" />
        </div>
        <h3 className="text-2xl font-bold mb-4">Absența de pe Hartă</h3>
        <p className="text-neutral-500 leading-relaxed text-sm md:text-base">
          Căutările locale domină piața. Dacă nu ești vizibil în topul Google Maps cu o strategie clară de recenzii și vizualuri, oferi clienții direct concurenței.
        </p>
      </div>
    </div>
  </Section>
);

const ServiceCard = ({ title, desc, icon: Icon, i }: { title: string, desc: string, icon: any, i: number, key?: React.Key }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: i * 0.1 }}
    viewport={{ once: true }}
    className="p-8 md:p-10 rounded-[2rem] border border-brand-border bg-white hover:shadow-2xl hover:shadow-neutral-100 transition-all group"
  >
    <div className="w-12 h-12 rounded-xl bg-brand-surface flex items-center justify-center mb-8 group-hover:bg-brand-primary group-hover:text-brand-accent transition-all duration-500">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="font-bold text-xl mb-4 tracking-tight">{title}</h3>
    <p className="text-neutral-500 text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

const Solutions = () => (
  <Section id="servicii">
    <div className="grid lg:grid-cols-3 gap-12 items-end mb-16 md:mb-24">
      <div className="lg:col-span-2">
        <span className="text-brand-accent font-bold tracking-widest text-[10px] uppercase mb-4 block">ECOSISTEMUL CONECT</span>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">Strategii care <span className="text-neutral-400">Convertesc.</span></h2>
      </div>
      <p className="text-neutral-500 text-sm md:text-base">Nu separăm serviciile în pachete rigide. Construim ce are nevoie afacerea ta pentru a crește acum.</p>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {[
        { title: "Design High-End", desc: "Interfețe minimaliste care inspiră încredere și justifică prețurile tale premium.", icon: Gauge },
        { title: "Video Production", desc: "Video-uri de prezentare și reclame care umanizează brandul și explică valoarea.", icon: Video },
        { title: "Local SEO Master", desc: "Optimizare agresivă pe Google Maps pentru a fi prima alegere în orașul tău.", icon: MapPin },
        { title: "Growth Marketing", desc: "Campanii de conversie focusate pe ROI, nu pe like-uri care nu plătesc facturile.", icon: CheckCircle2 }
      ].map((item, i) => (
        <ServiceCard 
          key={i} 
          title={item.title} 
          desc={item.desc} 
          icon={item.icon} 
          i={i} 
        />
      ))}
    </div>
  </Section>
);

const Process = () => (
  <Section className="bg-brand-primary text-white rounded-[3rem] md:rounded-[4rem] my-10 mx-4 md:mx-10 py-16 md:py-32">
    <div className="grid lg:grid-cols-5 gap-16 items-start">
      <div className="lg:col-span-2">
        <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-[1.1]">Risc Zero. <br /><span className="text-neutral-500">Focus pe Rezultat.</span></h2>
        <p className="text-neutral-400 text-base md:text-lg mb-12 max-w-sm">
          Am eliminat incertitudinea. Procesul nostru este transparent și orientat spre validarea rapidă a succesului.
        </p>
        <div className="inline-flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/10">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
             <Star className="text-brand-accent w-6 h-6 fill-brand-accent" />
          </div>
          <div>
            <p className="font-bold">Garanția Conect</p>
            <p className="text-xs text-neutral-500">Validare concept în 5 zile lucrătoare.</p>
          </div>
        </div>
      </div>
      <div className="lg:col-span-3 grid gap-10 md:gap-14">
        {[
          { num: "01", title: "Analiza Matematică", desc: "Audităm nișa ta. Dacă numerele nu arată potențial de creștere real, îți spunem direct." },
          { num: "02", title: "Arhitectura de Brand", desc: "Definim direcția vizuală și oferta care te va diferenția de toți competitorii." },
          { num: "03", title: "Dezvoltare & Lansare", desc: "Livrăm ecosistemul. Totul este testat, optimizat și gata de clienți noi." },
          { num: "04", title: "Scalare", desc: "Măsurăm rezultatele și mărim volumul acolo unde conversia este cea mai mare." }
        ].map((item, i) => (
          <div key={i} className="flex gap-8 group">
            <span className="font-display font-bold text-3xl md:text-4xl text-neutral-800 group-hover:text-brand-accent transition-colors duration-500">{item.num}</span>
            <div>
              <h4 className="text-xl md:text-2xl font-bold mb-2">{item.title}</h4>
              <p className="text-neutral-500 text-sm md:text-base leading-relaxed max-w-md">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

const Form = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [sent, setSent] = useState(false);

  const onSubmit = (data: any) => {
    console.log(data);
    setSent(true);
  };

  if (sent) return (
    <div className="text-center py-20 bg-brand-surface rounded-[3rem] border border-brand-border">
      <div className="w-20 h-20 bg-brand-primary rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-neutral-200">
         <CheckCircle2 className="text-brand-accent w-10 h-10" />
      </div>
      <h2 className="text-3xl font-bold mb-4">Mesaj Re recepționat</h2>
      <p className="text-neutral-500">Echipa noastră va analiza cererea ta și revenim în maxim 24h.</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 md:p-14 rounded-[3rem] border border-brand-border shadow-2xl shadow-neutral-100 space-y-8">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 ml-1">Nume Principal</label>
          <input 
            {...register("name", { required: true })}
            placeholder="Ex: Adrian Pop"
            className="w-full bg-brand-surface border-none rounded-2xl p-5 outline-none focus:ring-2 focus:ring-brand-accent/20 transition-all text-sm"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 ml-1">Contact Telefon</label>
          <input 
            {...register("phone", { required: true })}
            placeholder="07..."
            className="w-full bg-brand-surface border-none rounded-2xl p-5 outline-none focus:ring-2 focus:ring-brand-accent/20 transition-all text-sm"
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 ml-1">Prezență Online (Link/Social)</label>
        <input 
          {...register("link")}
          placeholder="Ex: instagram.com/afacereata"
          className="w-full bg-brand-surface border-none rounded-2xl p-5 outline-none focus:ring-2 focus:ring-brand-accent/20 transition-all text-sm"
        />
      </div>
      <div className="space-y-2">
        <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 ml-1">Care este obiectivul tău principal?</label>
        <textarea 
          {...register("message", { required: true })}
          rows={4}
          placeholder="Ex: Vreau să cresc numărul de cereri săptămânale prin Google Maps..."
          className="w-full bg-brand-surface border-none rounded-2xl p-5 outline-none focus:ring-2 focus:ring-brand-accent/20 transition-all resize-none text-sm"
        />
      </div>
      <button className="w-full bg-brand-primary text-white py-5 rounded-2xl font-bold text-lg hover:bg-neutral-800 transition-all active:scale-[0.99] shadow-lg shadow-neutral-300">
        Trimite pentru Audit
      </button>
      <p className="text-center text-[10px] text-neutral-400 uppercase tracking-widest leading-relaxed">
        Datele tale sunt securizate. Revenim cu o analiză personalizată.
      </p>
    </form>
  );
};

const CTA = () => (
  <Section id="contact" className="bg-neutral-50 px-4 md:px-0">
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12 md:mb-20">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">Suntem gata de <br /><span className="text-accent underline decoration-brand-accent/20 underline-offset-8 text-neutral-800">Conexiune.</span></h2>
        <p className="text-neutral-500 max-w-lg mx-auto">Filtrăm cererile pentru a menține un standard de livrare de tip Boutique. Completează chestionarul pentru a rezerva locul tău.</p>
      </div>
      <Form />
    </div>
  </Section>
);

const Footer = () => (
  <footer className="bg-white pt-20 pb-10 border-t border-brand-border px-6">
    <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-16 mb-20">
      <div className="md:col-span-2">
        <Logo className="mb-8" />
        <p className="text-neutral-500 max-w-sm mb-10 leading-relaxed text-sm md:text-base">
          Studio de creștere digitală pentru antreprenori care caută excelență. Nu facem doar site-uri, construim viitorul afacerii tale.
        </p>
        <div className="flex gap-4">
          <div className="w-10 h-10 border border-brand-border rounded-xl flex items-center justify-center hover:bg-brand-surface cursor-pointer transition-all"><Instagram className="w-4 h-4" /></div>
          <div className="w-10 h-10 border border-brand-border rounded-xl flex items-center justify-center hover:bg-brand-surface cursor-pointer transition-all"><Facebook className="w-4 h-4" /></div>
          <div className="w-10 h-10 border border-brand-border rounded-xl flex items-center justify-center hover:bg-brand-surface cursor-pointer transition-all"><Phone className="w-4 h-4" /></div>
        </div>
      </div>
      <div>
        <h4 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-8">Studio</h4>
        <ul className="space-y-4 text-sm font-bold">
          <li><a href="#" className="hover:text-brand-accent transition-colors">Proiecte</a></li>
          <li><a href="#servicii" className="hover:text-brand-accent transition-colors">Ecosistem</a></li>
          <li><a href="#contact" className="hover:text-brand-accent transition-colors">Manifest</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-8">Legalitate</h4>
        <ul className="space-y-4 text-sm font-bold">
          <li><a href="#" className="hover:text-brand-accent transition-colors">Politică GDPR</a></li>
          <li><a href="#" className="hover:text-brand-accent transition-colors">Termeni de Lucru</a></li>
          <li><a href="#" className="hover:text-brand-accent transition-colors">ANPC</a></li>
        </ul>
      </div>
    </div>
    <div className="max-w-6xl mx-auto border-t border-brand-border pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
      <p className="text-neutral-400 text-[10px] font-bold tracking-widest uppercase">© 2024 CONECT STUDIO. Built for Leaders.</p>
      <div className="flex gap-10 font-bold text-[10px] uppercase tracking-widest text-neutral-400">
        <span>Strategie</span>
        <span>Design</span>
        <span>Video</span>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-accent selection:text-brand-primary">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solutions />
        <Process />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
