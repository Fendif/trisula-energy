import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, 
  Activity, 
  ShieldCheck, 
  TrendingDown, 
  Zap, 
  Factory, 
  Hotel, 
  Flame, 
  Droplets, 
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Calculator,
  Clock,
  Search,
  Settings,
  LineChart,
  Phone,
  MessageCircle,
  Mail,
  MapPin
} from 'lucide-react';


// --- ANIMATION VARIANTS ---
// Kurva Easing Premium (Lebih responsif, ringan, dan super mulus ala Cerapot)
const smoothEase = [0.16, 1, 0.3, 1]; 

const fadeUp = {
  hidden: { opacity: 0, y: 30 }, // Jarak diperpendek dari 60 ke 30 agar tidak jitter di HP
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: smoothEase } }
};

const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: smoothEase } }
};

const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: smoothEase } }
};

const scaleUp = {
  hidden: { opacity: 0.01, scale: 0.95, y: 15 }, // Efek zoom dibuat sangat subtle (halus)
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, ease: smoothEase } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 } // Jeda dipercepat agar flow lebih nyambung
  }
};

// --- HELPER COMPONENTS ---
const GlowBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {/* Menggunakan Radial Gradient CSS murni (Super ringan untuk performa Mobile GPU) */}
    <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] opacity-40" style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, rgba(6,182,212,0) 70%)' }} />
    <div className="absolute bottom-[-20%] right-[-10%] w-[80%] h-[80%] opacity-30" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.15) 0%, rgba(37,99,235,0) 70%)' }} />
  </div>
);

const SectionHeading = ({ title, subtitle, align = 'center' }) => (
  <div className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'} overflow-hidden p-2`}>
    <motion.h2 
      initial={{ opacity: 0, y: -40 }} // Muncul dari atas ke bawah
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }} // Menunggu jari bergulir
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="text-3xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 tracking-tight"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 40 }} // Muncul dari bawah ke atas
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const GlassCard = ({ children, className = "" }) => (
  <div className={`bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:bg-white/[0.05] transition-colors duration-500 relative overflow-hidden group ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative z-10">{children}</div>
  </div>
);


// --- SECTIONS ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#061321]/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 sm:gap-3 cursor-pointer overflow-hidden pr-4" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src="logo TES.png" alt="Trisula Energy Sriwijaya" className="h-8 sm:h-10 w-auto shrink-0 hover:scale-105 transition-transform duration-300" />
          <span className="text-white font-bold tracking-wide text-xs sm:text-sm md:text-base hover:text-cyan-400 transition-colors duration-300 truncate">
            PT. Trisula Energy Sriwijaya
          </span>
        </div>
        <button onClick={() => document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' })} className="shrink-0 p-1 sm:p-0 sm:px-6 sm:py-2.5 rounded-full bg-transparent sm:bg-white/10 text-white hover:scale-110 sm:hover:scale-100 sm:hover:bg-white/20 transition-all border border-transparent sm:border-white/20 text-sm font-medium sm:backdrop-blur-sm flex items-center justify-center gap-2">
          <span className="hidden sm:block">Konsultasi</span>
          <img src="konsultasi.webp" alt="Konsultasi" className="w-8 h-8 sm:hidden object-contain brightness-0 invert drop-shadow-md" />
          <ChevronRight size={16} className="hidden sm:block" />
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <GlowBackground />
      <motion.div style={{ y, opacity }} className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          
          {/* 1. Kapsul (Muncul dari Atas ke Bawah) */}
          <motion.div 
            initial={{ opacity: 0, y: -50 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-8"
          >
            <Zap size={16} /> Solusi Energi Industri Masa Depan
          </motion.div>
          
          {/* 2. Judul (Zoom efek membesar dari tengah) */}
          <motion.h1 
            initial={{ opacity: 0, scale: 0.85 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold text-white mb-8 leading-[1.1] tracking-tight"
          >
            Revolusi Energi Industri <br className="hidden md:block"/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400">Lebih Cerdas & Terukur</span>
          </motion.h1>
          
          {/* 3. Subjudul (Muncul dari Bawah ke Atas) */}
          <motion.p 
            initial={{ opacity: 0, y: 50 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Turunkan biaya operasional gas hingga 30% dengan solusi Compressed Natural Gas (CNG) yang lebih stabil, dapat dipantau, dan berkelanjutan untuk bisnis Anda.
          </motion.p>
          
          {/* Grup Tombol */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 overflow-hidden p-4">
            {/* 4. Tombol Kiri (Dari Kiri ke Kanan) */}
            <motion.button 
              initial={{ opacity: 0, x: -60 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
              onClick={() => document.getElementById('kalkulator')?.scrollIntoView({ behavior: 'smooth' })} 
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all flex items-center justify-center gap-2"
            >
              Hitung Penghematan
            </motion.button>
            
            {/* 5. Tombol Kanan (Dari Kanan ke Kiri) */}
            <motion.button 
              initial={{ opacity: 0, x: 60 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
              onClick={() => document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' })} 
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              Jadwalkan Survey
            </motion.button>
          </div>
        </div>
      </motion.div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#061321] to-transparent z-10" />
    </section>
  );
};


const ProblemSection = () => {
  const problems = [
    { icon: <TrendingDown size={24} />, title: "Biaya Sulit Terkontrol", desc: "Harga fluktuatif dan pemakaian LPG yang terus meningkat tanpa bisa dimonitor secara real-time." },
    { icon: <AlertTriangle size={24} />, title: "Risiko Keterlambatan", desc: "Ketergantungan pada pengiriman tabung fisik sering menyebabkan downtime produksi." },
    { icon: <Settings size={24} />, title: "Tekanan Tidak Stabil", desc: "Sistem konvensional seringkali gagal menjaga tekanan gas yang konsisten untuk mesin industri." }
  ];

  return (
    <section className="py-12 md:py-24 relative z-20 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* 6 & 7. Section Heading langsung memanggil animasinya secara independen */}
        <SectionHeading 
          title="Biaya LPG Terasa Membebani?"
          subtitle="Untuk bisnis yang mengandalkan stabilitas proses produksi harian, ketidakpastian energi bukan sekadar masalah operasional—melainkan kerugian finansial."
        />
        
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6 mt-10 md:mt-16">
          {problems.map((prob, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 50 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: i * 0.15 }}
            >
              <GlassCard className="h-full border-red-500/10 hover:border-red-500/30 hover:-translate-y-2 transition-transform duration-500">
                <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-400 mb-6">
                  {prob.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{prob.title}</h3>
                <p className="text-slate-400">{prob.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BenefitsSection = () => {
  const benefits = [
    { icon: <Activity size={28} />, title: "Efisiensi 30%", desc: "Beralih ke CNG terbukti menurunkan pengeluaran bahan bakar hingga 30% dibandingkan sistem LPG konvensional." },
    { icon: <ShieldCheck size={28} />, title: "Supply Stabil", desc: "Sistem terintegrasi yang menjamin ketersediaan gas tanpa perlu khawatir keterlambatan pengiriman fisik." },
    { icon: <LineChart size={28} />, title: "Monitoring Akurat", desc: "Pantau penggunaan gas secara real-time. Tidak ada lagi tagihan yang tidak dapat dijelaskan." },
    { icon: <Settings size={28} />, title: "Tekanan Terkontrol", desc: "Dilengkapi Pressure Regulating Station (PRS) untuk memastikan tekanan selalu optimal untuk mesin Anda." }
  ];

  return (
    <section className="py-12 md:py-24 relative z-20 bg-white/[0.01] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-[#D4AF37] font-medium tracking-wider text-sm uppercase mb-4">Transformasi Energi</div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Standar Baru untuk <br/><span className="text-cyan-400">Efisiensi Industri</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              PT Trisula Energy Sriwijaya menghadirkan ekosistem energi komprehensif. Kami tidak hanya menyuplai gas, tetapi memastikan operasional Anda berjalan lebih pintar dan berkelanjutan.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6 mt-10 md:mt-12">
              {benefits.slice(0,2).map((item, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="text-cyan-400 mt-1 group-hover:scale-125 transition-transform duration-300">{item.icon}</div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <div className="grid gap-5 md:gap-6 mt-6 lg:mt-0">
             {benefits.slice(2,4).map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: i * 0.15 }}
                >
                  <GlassCard className="hover:scale-[1.02] transition-transform duration-500">
                    <div className="flex items-start gap-5">
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="text-white text-lg font-semibold mb-2">{item.title}</h4>
                        <p className="text-slate-400">{item.desc}</p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
              
              <motion.div 
                initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="relative h-48 rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-r from-blue-900/40 to-[#061321] flex items-center justify-center p-6 group cursor-pointer hover:shadow-[0_0_40px_rgba(6,182,212,0.2)] transition-shadow duration-500"
              >
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgMjAuNWMxMy41IDAgMTMuNS0xMy41IDI3LTEzLjVTNDAuNSAyMC41IDU0IDIwLjUiIHN0cm9rZT0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIi8+Cjwvc3ZnPg==')] opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div className="relative z-10 text-center">
                  <div className="text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-500 flex items-center justify-center gap-1">
                    30<span className="text-cyan-400">%</span>
                  </div>
                  <div className="text-sm text-slate-400 font-medium group-hover:text-cyan-300 transition-colors">Potensi Penghematan Maksimal</div>
                </div>
              </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const IndustriesSection = () => {
  const industries = [
    { icon: <Flame size={32} />, name: "Restoran & Dapur Sentral", desc: "Aktivitas produksi harian konstan." },
    { icon: <Factory size={32} />, name: "Manufaktur", desc: "Energi stabil, turunkan biaya ops." },
    { icon: <Hotel size={32} />, name: "Hotel & Hospitality", desc: "Kitchen, laundry, & boiler konsumsi tinggi." },
    { icon: <Activity size={32} />, name: "Rumah Sakit", desc: "Operasional 24 jam butuh kontinuitas." },
    { icon: <Droplets size={32} />, name: "Laundry Industrial", desc: "Kebutuhan panas terus-menerus." },
    { icon: <Zap size={32} />, name: "Industri Makanan", desc: "Pengolahan kerupuk, roti, frozen food." }
  ];

  return (
    <section className="py-12 md:py-24 relative z-20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, margin: "0px 0px -10% 0px" }} 
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionHeading 
            title="Solusi Lintas Industri"
            subtitle="Dirancang untuk mendukung berbagai skala operasional yang menuntut keandalan tinggi."
          />
        </motion.div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mt-10 md:mt-16">
          {industries.map((ind, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, scale: 0.9, y: 40 }} 
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.1 }}
            >
              <GlassCard className="h-full flex flex-col items-center text-center group hover:-translate-y-3 transition-transform duration-500">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1E293B] to-[#0F172A] border border-white/5 flex items-center justify-center text-[#D4AF37] mb-6 shadow-lg group-hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] group-hover:scale-110 transition-all duration-500">
                  {ind.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">{ind.name}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{ind.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CalculatorSection = () => {
  const [lpgUsage, setLpgUsage] = useState(1000); // KG
  const lpgPricePerKg = 22000; 
  const currentCost = lpgUsage * lpgPricePerKg;
  
  // Perhitungan presisi CNG
  const cngPricePerSm3 = 16000;
  const cngUsage = lpgUsage * 1.21; // Konversi: 1 KG LPG = 1.21 Sm3 CNG
  const cngCost = cngUsage * cngPricePerSm3;
  const savings = currentCost - cngCost;

  const formatIDR = (num) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);
  };

  return (
    <section id="kalkulator" className="py-12 md:py-24 relative z-20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -20% 0px" }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto"
        >
          <GlassCard className="p-8 md:p-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]" />
            
            <div className="grid lg:grid-cols-5 gap-12 items-center relative z-10">
              <div className="lg:col-span-2 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-sm font-medium">
                  <Calculator size={14} /> Simulasi Interaktif
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white">Hitung Potensi Penghematan</h2>
                <p className="text-slate-400 text-sm">Sesuaikan slider dengan rata-rata penggunaan LPG bulanan bisnis Anda untuk melihat proyeksi efisiensi dengan CNG.</p>
                
                <div className="pt-6">
                  <label className="flex justify-between text-white text-sm font-medium mb-4">
                    <span>Penggunaan LPG (KG/Bulan)</span>
                    <span className="text-cyan-400 font-bold text-lg">{lpgUsage.toLocaleString()} KG</span>
                  </label>
                  <input 
                    type="range" 
                    min="100" 
                    max="10000" 
                    step="100" 
                    value={lpgUsage} 
                    onChange={(e) => setLpgUsage(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-2">
                    <span>100 KG</span>
                    <span>10,000+ KG</span>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
                <div className="bg-[#0F172A]/80 border border-white/5 rounded-2xl p-6">
                  <div className="text-slate-400 text-sm mb-2">Estimasi Biaya LPG Saat Ini</div>
                  <div className="text-2xl font-semibold text-white">{formatIDR(currentCost)}</div>
                  <div className="text-xs text-slate-500 mt-2">Asumsi harga: Rp 22.000/kg</div>
                </div>
                
                <div className="bg-gradient-to-br from-cyan-900/40 to-blue-900/40 border border-cyan-500/30 rounded-2xl p-6 shadow-[0_0_20px_rgba(6,182,212,0.1)]">
                  <div className="text-cyan-200 text-sm mb-2 flex items-center gap-2">Estimasi Biaya CNG <CheckCircle2 size={14} className="text-cyan-400"/></div>
                  <div className="text-2xl font-bold text-white">{formatIDR(cngCost)}</div>
                  <div className="text-xs text-cyan-400/60 mt-2">Asumsi: Rp 16.000/Sm³ (1kg LPG = 1,21m³)</div>
                </div>
                
                <div className="sm:col-span-2 bg-gradient-to-r from-[#D4AF37]/20 to-transparent border border-[#D4AF37]/30 rounded-2xl p-6 sm:p-8 flex items-center justify-between">
                  <div>
                    <div className="text-[#D4AF37] text-sm font-medium mb-1">Total Penghematan per Bulan</div>
                    <div className="text-3xl md:text-4xl font-bold text-white tracking-tight">{formatIDR(savings)}</div>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center hidden sm:flex">
                    <TrendingDown size={32} className="text-[#D4AF37]"/>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const steps = [
    { icon: <Search size={20} />, title: "Survey Lokasi", desc: "Peninjauan fasilitas dan infrastruktur eksisting tanpa biaya." },
    { icon: <LineChart size={20} />, title: "Analisis Energi", desc: "Perhitungan matematis kebutuhan dan proyeksi efisiensi." },
    { icon: <Settings size={20} />, title: "Simulasi Sistem", desc: "Pemetaan alur distribusi gas dan penempatan PRS." },
    { icon: <CheckCircle2 size={20} />, title: "Instalasi & Monitoring", desc: "Pemasangan standar industri tinggi dan pemantauan berkelanjutan." }
  ];

  return (
    <section className="py-12 md:py-24 relative z-20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, margin: "0px 0px -10% 0px" }} 
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionHeading 
            title="Proses Implementasi Mulus"
            subtitle="Kami menangani end-to-end, memastikan transisi energi bisnis Anda berjalan tanpa mengganggu operasional harian."
          />
        </motion.div>
        
        <div className="relative mt-10 md:mt-16 max-w-4xl mx-auto">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent hidden md:block -translate-y-1/2" />
          
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: i * 0.15 }}
                className="relative"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-full bg-[#061321] border-2 border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6 relative z-10 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                    {step.icon}
                  </div>
                  <h4 className="text-white font-semibold mb-2">{step.title}</h4>
                  <p className="text-slate-400 text-sm">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  const [formData, setFormData] = useState({ perusahaan: '', jenis: '', kota: '', wa: '', lpg: '' });

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const phoneNumber = "6285233294617"; 
    
    const text = `Halo Tim Trisula Energy,%0A%0ASaya ingin konsultasi mengenai implementasi CNG.%0A%0A*Data Perusahaan:*%0A- Nama: ${formData.perusahaan}%0A- Jenis Usaha: ${formData.jenis}%0A- Kota: ${formData.kota}%0A- WhatsApp: ${formData.wa}%0A- Pemakaian LPG: ${formData.lpg} KG/Bulan%0A%0AMohon informasi lebih lanjut.`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
  };

  return (
    // Jarak dipersempit dengan mengurangi padding atas (pt) dan menambahkan margin negatif (-mt)
    <section id="kontak" className="pt-4 md:pt-8 pb-24 relative z-20 overflow-hidden -mt-8 md:-mt-16">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#020813]" />
      <div className="container mx-auto px-6 relative z-10">
        <GlassCard className="max-w-6xl mx-auto border-cyan-500/20 bg-gradient-to-br from-white/[0.03] to-cyan-900/10 !p-0">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-16 flex flex-col justify-center overflow-hidden">
              <motion.h2 
                initial={{ opacity: 0, x: 60 }} // Bergerak dari Kanan ke Kiri
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }} // Menunggu jempol menggulir
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight"
              >
                Mulai Transformasi <br/><span className="text-cyan-400">Energi Anda Hari Ini</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, x: 60 }} // Mengikuti dari Kanan ke Kiri
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                className="text-slate-400 text-lg mb-8"
              >
                Konsultasikan kebutuhan energi gas di bisnis Anda secara GRATIS. Tanpa komitmen di tahap awal. Tim ahli kami siap membantu mengevaluasi kelayakan implementasi.
              </motion.p>
              
              <ul className="space-y-4 mb-10">
                {['Survey lokasi gratis', 'Analisis data transparan', 'Proposal teknis & komersial'].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: 60 }} // List juga meluncur dari Kanan secara bergantian
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 + (i * 0.1) }}
                    className="flex items-center gap-3 text-slate-300"
                  >
                    <CheckCircle2 size={18} className="text-[#D4AF37]" /> {item}
                  </motion.li>
                ))}
              </ul>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }} // Form-nya perlahan membesar dari bawah agar kontras dengan teks yang dari kanan
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="bg-[#020813]/60 p-8 lg:p-16 border-t lg:border-t-0 lg:border-l border-white/5 backdrop-blur-xl"
            >
              <form className="space-y-5" onSubmit={handleWhatsApp}>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium uppercase tracking-wider">Nama Perusahaan</label>
                    <input required value={formData.perusahaan} onChange={(e) => setFormData({...formData, perusahaan: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all" placeholder="PT Contoh Maju" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium uppercase tracking-wider">Jenis Usaha</label>
                    <input required value={formData.jenis} onChange={(e) => setFormData({...formData, jenis: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all" placeholder="Manufaktur/Restoran" />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium uppercase tracking-wider">Kota</label>
                    <input required value={formData.kota} onChange={(e) => setFormData({...formData, kota: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all" placeholder="Jakarta" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium uppercase tracking-wider">WhatsApp</label>
                    <input required value={formData.wa} onChange={(e) => setFormData({...formData, wa: e.target.value})} type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all" placeholder="+62 8xx..." />
                  </div>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-medium uppercase tracking-wider">Rata-rata Pemakaian LPG (Bulan)</label>
                  <div className="relative">
                    <input required value={formData.lpg} onChange={(e) => setFormData({...formData, lpg: e.target.value})} type="number" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all" placeholder="Misal: 2500" />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm">KG</span>
                  </div>
                </div>
                
                <button type="submit" className="w-full py-4 mt-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#020813] font-bold text-lg transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] flex items-center justify-center gap-2">
                  Jadwalkan Survey Gratis <ArrowRight size={20} />
                </button>
                <p className="text-center text-xs text-slate-500 mt-4">Tim kami akan merespon dalam waktu maksimal 24 jam kerja.</p>
              </form>
            </motion.div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-[#020813] border-t border-white/5 pt-16 pb-8 relative z-20">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 text-center md:text-left">
        
        {/* Kolom 1: Logo & Deskripsi */}
        <div className="lg:col-span-2 flex flex-col items-center md:items-start">
           <img src="logo TES.png" alt="Trisula Energy Sriwijaya Logo" className="h-20 md:h-24 w-auto mb-4 opacity-90 mx-auto md:mx-0" />
           <h4 className="text-white font-bold text-lg mb-4 tracking-wide">
             PT. Trisula Energy Sriwijaya <span className="text-cyan-500">|</span> CNG Gas
           </h4>
           <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
             Solusi Energi Untuk Operasional yang Lebih Stabil, Terukur, dan Berkelanjutan bagi industri modern.
           </p>
        </div>

        {/* Kolom 2: Layanan */}
        <div className="flex flex-col items-center md:items-start">
          <div className="w-fit text-left"> 
            <h5 className="text-white font-semibold mb-5 text-left">Layanan</h5>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li>
                <a href="#" className="flex items-center justify-start gap-2.5 hover:text-cyan-400 transition-colors group">
                  <ChevronRight size={16} className="text-cyan-500 shrink-0 group-hover:translate-x-1 transition-transform" /> Implementasi CNG
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center justify-start gap-2.5 hover:text-cyan-400 transition-colors group">
                  <ChevronRight size={16} className="text-cyan-500 shrink-0 group-hover:translate-x-1 transition-transform" /> Pressure Regulating Station
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center justify-start gap-2.5 hover:text-cyan-400 transition-colors group">
                  <ChevronRight size={16} className="text-cyan-500 shrink-0 group-hover:translate-x-1 transition-transform" /> Konsultasi Energi
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center justify-start gap-2.5 hover:text-cyan-400 transition-colors group">
                  <ChevronRight size={16} className="text-cyan-500 shrink-0 group-hover:translate-x-1 transition-transform" /> Maintenance
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Kolom 3: Kontak */}
        <div className="flex flex-col items-center md:items-start">
          <div className="w-fit text-left"> 
            <h5 className="text-white font-semibold mb-5 text-left">Kontak</h5>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-center justify-start gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0"><Phone size={14} className="text-cyan-500" /></div> 
                +62 (Hubungi via Form)
              </li>
              <li className="flex items-center justify-start gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0"><Mail size={14} className="text-cyan-500" /></div> 
                Info@trisulaenergy.com
              </li>
              <li className="flex items-center justify-start gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0"><MapPin size={14} className="text-cyan-500" /></div> 
                Jakarta, Indonesia
              </li>
            </ul>
          </div>
        </div>

      </div>

      {/* Bagian Bawah Copyright */}
      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <p className="text-slate-500 text-sm">© {new Date().getFullYear()} PT Trisula Energy Sriwijaya. All rights reserved.</p>
        <div className="flex justify-center md:justify-start gap-4 text-sm text-slate-500">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);


const FloatingWhatsApp = () => {
  const phoneNumber = "6285233294617"; // Ganti dengan nomor WA Anda
  const text = "Halo Tim Trisula Energy, saya ingin konsultasi lebih lanjut mengenai solusi CNG.";
  
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1, y: [0, -10, 0] }}
      transition={{ 
        scale: { type: "spring", stiffness: 260, damping: 20, delay: 1 },
        opacity: { delay: 1 },
        y: { repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1.5 } 
      }}
      className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100]"
    >
      <a
        href={`https://wa.me/${phoneNumber}?text=${text}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-center relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#0a192f]/60 backdrop-blur-xl border border-white/10 hover:border-[#25D366]/50 hover:bg-[#25D366]/20 transition-all duration-500 shadow-[0_8px_32px_rgba(0,0,0,0.5)] hover:shadow-[0_8px_32px_rgba(37,211,102,0.4)]"
      >
        {/* Efek Glow Tipis di Belakang Ikon */}
        <div className="absolute inset-0 bg-[#25D366]/10 rounded-full blur-xl group-hover:bg-[#25D366]/30 transition-colors duration-500 animate-pulse"></div>

        {/* Ikon WhatsApp Asli */}
        <div className="relative z-10 text-[#25D366] group-hover:text-white transition-colors duration-300 group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="w-8 h-8 md:w-9 md:h-9 fill-current" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.012c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
          </svg>
        </div>

        {/* Tooltip Hover Premium */}
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-4 py-2.5 bg-[#061321]/90 backdrop-blur-xl border border-white/10 text-slate-200 text-sm font-medium rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none whitespace-nowrap shadow-2xl flex items-center gap-2 translate-x-4 group-hover:translate-x-0 hidden sm:flex">
          <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse"></span>
          Konsultasi Cepat
        </div>
      </a>
    </motion.div>
  );
};

export default function App() {
  return (
    <div className="bg-[#061321] min-h-screen text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-100 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <BenefitsSection />
        <IndustriesSection />
        <CalculatorSection />
        <ProcessSection />
        <CTASection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      
      {/* Global CSS for custom scrollbar to enhance the premium feel */}
      <style dangerouslySetInnerHTML={{__html: `
        ::-webkit-scrollbar {
          width: 10px;
        }
        ::-webkit-scrollbar-track {
          background: #020813; 
        }
        ::-webkit-scrollbar-thumb {
          background: #1e293b; 
          border-radius: 5px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #334155; 
        }
        html {
          scroll-behavior: smooth;
        }
      `}} />
    </div>
  );
}