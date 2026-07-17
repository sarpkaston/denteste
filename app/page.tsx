"use client";

import { useEffect, useState } from "react";

const WA = "https://wa.me/905416338366";

const copy = {
  EN: { nav:["About","Treatments","Smile Stories","Istanbul","Contact"], eyebrow:"International dental excellence · Istanbul", title:["Where Istanbul", "meets your", "new smile."], intro:"Bespoke dental care, considered around you — from your first message to your flight home.", cta:"Plan your smile", stats:["20,000+ patients","Established 2007","Şişli · Istanbul"], stories:["Smile Stories","Inside Denteste","Your Istanbul Journey","Meet the Doctors"], label:"Discover", section:"Dentistry, elevated.", sectionCopy:"Advanced clinical expertise meets the warmth and detail of a five-star experience.", treatments:["E-max Veneers","Zirconium Crowns","Dental Implants","Hollywood Smile"], journey:"A seamless journey", journeyCopy:"Personal consultation, treatment planning, hotel choices and private transfers — coordinated by one dedicated team.", book:"Request your private consultation", review:"Wonderful doctors. Amazing results." },
  TR: { nav:["Hakkımızda","Tedaviler","Gülüş Hikâyeleri","İstanbul","İletişim"], eyebrow:"Uluslararası diş hekimliği · İstanbul", title:["İstanbul'da", "yeni gülüşünüzle", "tanışın."], intro:"İlk mesajınızdan eve dönüşünüze kadar size özel tasarlanan seçkin diş tedavisi deneyimi.", cta:"Gülüşünü planla", stats:["20.000+ hasta","2007'den beri","Şişli · İstanbul"], stories:["Gülüş Hikâyeleri","Denteste'nin İçinde","İstanbul Yolculuğunuz","Hekimlerimiz"], label:"Keşfet", section:"Diş hekimliğinin seçkin hali.", sectionCopy:"İleri klinik uzmanlık, beş yıldızlı bir deneyimin sıcaklığı ve özeniyle buluşuyor.", treatments:["E-max Laminalar","Zirkonyum Kaplamalar","Dental İmplantlar","Hollywood Smile"], journey:"Kusursuz bir yolculuk", journeyCopy:"Kişisel görüşme, tedavi planı, otel seçenekleri ve özel transferler — tek bir ekip tarafından koordine edilir.", book:"Özel görüşme talep edin", review:"Harika doktorlar. Muhteşem sonuçlar." },
  AR: { nav:["من نحن","العلاجات","قصص الابتسامة","إسطنبول","اتصل بنا"], eyebrow:"تميز عالمي في طب الأسنان · إسطنبول", title:["حيث تلتقي إسطنبول", "بابتسامتك", "الجديدة."], intro:"رعاية أسنان مصممة خصيصاً لك، من رسالتك الأولى وحتى عودتك إلى المنزل.", cta:"خطط لابتسامتك", stats:["+6,000 مريض","6 أطباء خبراء","شيشلي · إسطنبول"], stories:["قصص الابتسامة","داخل دينتيستي","رحلتك في إسطنبول","تعرف على الأطباء"], label:"اكتشف", section:"طب أسنان بمستوى أرقى.", sectionCopy:"خبرة سريرية متقدمة مع دفء وعناية تجربة خمس نجوم.", treatments:["قشور إي ماكس","تيجان الزركونيوم","زراعة الأسنان","ابتسامة هوليوود"], journey:"رحلة سلسة", journeyCopy:"استشارة شخصية وخطة علاج وخيارات فندقية وتنقلات خاصة، ينسقها فريق واحد.", book:"اطلب استشارتك الخاصة", review:"أطباء رائعون. نتائج مذهلة." },
  RU: { nav:["О нас","Лечение","Истории улыбок","Стамбул","Контакты"], eyebrow:"Международная стоматология · Стамбул", title:["Стамбул встречает", "вашу новую", "улыбку."], intro:"Индивидуальная стоматологическая забота — от первого сообщения до возвращения домой.", cta:"Спланировать улыбку", stats:["6 000+ пациентов","6 опытных врачей","Шишли · Стамбул"], stories:["Истории улыбок","Внутри Denteste","Ваш Стамбул","Наши врачи"], label:"Узнать больше", section:"Стоматология на новом уровне.", sectionCopy:"Передовая клиническая экспертиза и внимание пятизвёздочного сервиса.", treatments:["Виниры E-max","Циркониевые коронки","Имплантация","Hollywood Smile"], journey:"Безупречное путешествие", journeyCopy:"Консультация, план лечения, выбор отеля и частный трансфер — всё координирует одна команда.", book:"Запросить личную консультацию", review:"Прекрасные врачи. Потрясающий результат." },
  IT: { nav:["Chi siamo","Trattamenti","Storie di sorrisi","Istanbul","Contatti"], eyebrow:"Eccellenza dentale internazionale · Istanbul", title:["Dove Istanbul", "incontra il tuo", "nuovo sorriso."], intro:"Cure dentali su misura, dal primo messaggio fino al tuo ritorno a casa.", cta:"Progetta il tuo sorriso", stats:["6.000+ pazienti","6 dentisti esperti","Şişli · Istanbul"], stories:["Storie di sorrisi","Dentro Denteste","Il tuo viaggio","I nostri medici"], label:"Scopri", section:"L'odontoiatria, elevata.", sectionCopy:"Competenza clinica avanzata e l'attenzione di un'esperienza a cinque stelle.", treatments:["Faccette E-max","Corone in zirconio","Impianti dentali","Hollywood Smile"], journey:"Un viaggio senza pensieri", journeyCopy:"Consulenza, piano di cura, hotel e transfer privati coordinati da un unico team.", book:"Richiedi una consulenza privata", review:"Medici meravigliosi. Risultati incredibili." },
  ES: { nav:["Nosotros","Tratamientos","Historias","Estambul","Contacto"], eyebrow:"Excelencia dental internacional · Estambul", title:["Donde Estambul", "conoce tu", "nueva sonrisa."], intro:"Atención dental a tu medida, desde el primer mensaje hasta tu regreso a casa.", cta:"Diseña tu sonrisa", stats:["6.000+ pacientes","6 dentistas expertos","Şişli · Estambul"], stories:["Historias de sonrisas","Dentro de Denteste","Tu viaje a Estambul","Nuestros doctores"], label:"Descubrir", section:"Odontología elevada.", sectionCopy:"Experiencia clínica avanzada con la calidez y el detalle de un servicio cinco estrellas.", treatments:["Carillas E-max","Coronas de zirconio","Implantes dentales","Hollywood Smile"], journey:"Un viaje perfecto", journeyCopy:"Consulta, plan de tratamiento, hoteles y traslados privados coordinados por un solo equipo.", book:"Solicita tu consulta privada", review:"Doctores maravillosos. Resultados increíbles." },
};

const storyImages = [
  "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=85",
];

export default function Home() {
  const [lang, setLang] = useState<keyof typeof copy>("EN");
  const [menu, setMenu] = useState(false);
  const [story, setStory] = useState(0);
  const [storyOpen, setStoryOpen] = useState<number | null>(null);
  const t = copy[lang];
  useEffect(() => { const id = setInterval(() => setStory(v => (v + 1) % 4), 4200); return () => clearInterval(id); }, []);
  return (
    <main dir={lang === "AR" ? "rtl" : "ltr"}>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Denteste Istanbul"><img src="/denteste-logo.png" alt="Denteste Clinique Dentaire" /></a>
        <nav className={menu ? "open" : ""}>{t.nav.map((n,i)=><a key={n} href={["#about","#treatments","#stories","#journey","#contact"][i]} onClick={()=>setMenu(false)}>{n}</a>)}</nav>
        <div className="actions">
          <label className="language"><span className="sr-only">Language</span><select value={lang} onChange={e=>setLang(e.target.value as keyof typeof copy)}><option value="TR">TR</option><option value="EN">EN</option><option value="AR">العربية</option><option value="RU">RU</option><option value="IT">IT</option><option value="ES">ES</option></select></label>
          <a className="outline small" href={WA} target="_blank">{t.cta}</a>
          <button className="menu" aria-label="Menu" onClick={()=>setMenu(!menu)}><i/><i/></button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="heroPhoto"/><div className="clinicPhoto"/>
        <div className="heroShade"/>
        <div className="heroCopy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title.map((line,i)=><span key={line} className={i===1 ? "gold" : ""}>{line}</span>)}</h1>
          <p className="intro">{t.intro}</p>
          <a className="outline" href={WA} target="_blank">{t.cta}<b>↗</b></a>
          <div className="stats">{t.stats.map((s,i)=><div key={s}><em>{["✦","◉","⌖"][i]}</em><span>{s}</span></div>)}</div>
        </div>
        <div className="scroll">SCROLL <span/></div>
      </section>

      <section className="storyRail" id="stories">
        {t.stories.map((name,i)=><button key={name} className={story===i?"active":""} onClick={()=>{setStory(i);setStoryOpen(i)}}><img src={storyImages[i]} alt=""/><span><small>0{i+1}</small>{name}</span><b>→</b></button>)}
      </section>

      {storyOpen !== null && <div className="storyModal" role="dialog" aria-modal="true" aria-label={t.stories[storyOpen]} onClick={()=>setStoryOpen(null)}><article onClick={e=>e.stopPropagation()}><button className="storyClose" onClick={()=>setStoryOpen(null)} aria-label="Close">×</button><div className="storyVisual" style={{backgroundImage:`url(${storyImages[storyOpen]})`}}><span>0{storyOpen+1}</span></div><div className="storyContent"><p className="eyebrow">DENTESTE STORIES</p><h2>{t.stories[storyOpen]}</h2><p>{[
        lang === "TR" ? "Her gülüşün arkasında kişisel bir hikâye var. Doğal ve size ait sonuçlar için her ayrıntıyı dinliyoruz." : "Every smile begins with a personal story. We listen closely and create natural results that feel unmistakably yours.",
        lang === "TR" ? "İleri teknoloji, deneyim ve sakin bir klinik atmosferi tedaviniz boyunca konforunuz etrafında buluşuyor." : "Advanced technology, experience and calm hospitality come together around your comfort.",
        lang === "TR" ? "Konaklama, özel transferler ve tedavi takvimi tek ekip tarafından koordine edilir." : "Hotel choices, private transfers and your treatment schedule are coordinated by one dedicated team.",
        lang === "TR" ? "Altı deneyimli diş hekimi, her vaka için estetik ve cerrahi uzmanlığı tek planda buluşturur." : "Six experienced dentists bring cosmetic and surgical expertise together in one personal treatment plan."
      ][storyOpen]}</p><a className="outline" href={WA} target="_blank">{t.cta}<b>↗</b></a></div></article></div>}

      <section className="manifesto" id="about">
        <p className="eyebrow">DENTESTE · SINCE 2007</p>
        <h2>{t.section}</h2><p>{t.sectionCopy}</p>
        <div className="signature">Clinical precision <i/> Turkish hospitality</div>
      </section>

      <section className="heritage">
        <div className="heritageYear"><span>EST.</span><strong>2007</strong><small>ISTANBUL</small></div>
        <div className="heritageCopy"><p className="eyebrow">OUR STORY</p><h2>{lang === "TR" ? "20.000'den fazla gülüşün deneyimi." : "Experience behind more than 20,000 smiles."}</h2><p>{lang === "TR" ? "Ekibimiz tüm hastalarımızı sıcak bir şekilde karşılar. Tedavi kalitemizle gurur duyuyor, ziyaretlerinizi mümkün olduğunca konforlu hale getiriyor ve modern diş sağlığı hizmetlerini sakin, bilgilendirici bir atmosferde sunuyoruz." : "Our team extends a warm welcome to every patient. We take pride in the quality of our treatments and provide the highest standards of modern dental care in a relaxed, informative atmosphere."}</p><p className="namik">Namık Kenar <span>Founder</span></p></div>
      </section>

      <section className="principles">
        <article><span>01</span><h3>{lang === "TR" ? "Uzmanlıklar" : "Specialties"}</h3><p>{lang === "TR" ? "İmplantoloji, estetik diş hekimliği, ortodonti ve çene cerrahisi alanlarında uzman hekimlerimizle diş hekimliğinin tüm branşlarında hizmet veriyoruz." : "We offer all specialties of dentistry with expertise in Implantology, Aesthetic Dentistry, Orthodontics and Maxillofacial Surgery."}</p><p>{lang === "TR" ? "En güncel teknolojiye sahip modern ekipmanlar, yüksek sterilizasyon standartları ve üretici sertifikalı tedavi garantileri kullanıyoruz." : "We use state-of-the-art equipment, high-level sterilisation procedures and manufacturer-certified treatment warranties."}</p></article>
        <article><span>02</span><h3>{lang === "TR" ? "Vizyon" : "Vision"}</h3><p>{lang === "TR" ? "Dünyanın dört bir yanından gelen hastalarımıza hizmet verirken önceliğimiz onların sağlığı, konforu ve mutluluğudur." : "While serving patients from all around the world, our priority is their health, comfort and happiness."}</p><p>{lang === "TR" ? "Transfer, konaklama ve İstanbul deneyiminizi koordine eder; ilk görüşmeden sonra her adımı açıkça anlatıp vakanıza uygun tedavi seçenekleri sunarız." : "We coordinate transfers, accommodation and your Istanbul experience, clearly explaining every step and treatment option after consultation."}</p></article>
        <article className="values"><span>03</span><h3>{lang === "TR" ? "Değerler" : "Values"}</h3><ul><li>{lang === "TR" ? "Sadakat" : "Loyalty"}</li><li>{lang === "TR" ? "Motivasyon" : "Motivation"}</li><li>{lang === "TR" ? "Nezaket" : "Kindness"}</li><li>{lang === "TR" ? "Şeffaflık" : "Transparency"}</li></ul></article>
      </section>

      <section className="doctors" id="doctors"><div className="doctorsIntro"><p className="eyebrow">THE PEOPLE BEHIND YOUR SMILE</p><h2>{lang === "TR" ? "Hekimlerimizle tanışın." : "Meet our doctors."}</h2><p>{lang === "TR" ? "Cerrahi uzmanlık ve estetik bakış, size özel tek bir tedavi planında buluşuyor." : "Surgical expertise and aesthetic vision come together in one personal treatment plan."}</p></div><div className="doctorGrid"><article className="doctorCard"><div className="doctorPortrait sinan"><img src="/denteste-doctors.png" alt="Dr. Sinan Çelepoğlu" /></div><div><small>ORAL SURGEON</small><h3>Dr. Sinan Çelepoğlu</h3><p>Medical Director · Surgeon</p></div></article><article className="doctorCard"><div className="doctorPortrait taha"><img src="/denteste-doctors.png" alt="Dr. Taha Göktaş" /></div><div><small>AESTHETIC DENTISTRY</small><h3>Dr. Taha Göktaş</h3><p>Hollywood Smile Designer</p></div></article></div></section>

      <section className="serviceSuite" id="treatments">
        <div className="serviceHeader"><p className="eyebrow">COMPLETE DENTAL CARE</p><h2>{lang === "TR" ? "Her ihtiyaca özel uzmanlık." : "Everything your smile needs."}</h2><p>{lang === "TR" ? "Koruyucu bakımdan ileri estetik ve cerrahi tedavilere kadar tüm süreci aynı çatı altında, sakin ve profesyonel bir klinik deneyimiyle sunuyoruz." : "From preventive care to advanced cosmetic and surgical treatments, Denteste brings every stage of your care together in one calm, professional clinic experience."}</p></div>
        <div className="serviceCategories">
          <article><span>01</span><h3>{lang === "TR" ? "Genel Diş Hekimliği" : "General Dentistry"}</h3><p>{lang === "TR" ? "Denteste; rutin kontrollerden kapsamlı tedavilere kadar geniş bir genel diş hekimliği hizmeti sunar. Hekimlerimiz tüm uygulamaları profesyonel, sıcak ve rahatlatıcı bir ortamda gerçekleştirir." : "Denteste is proud to offer a wide range of general dental services and procedures. Our dentists provide every treatment in a professional, welcoming environment designed to make dental care feel calm and comfortable."}</p><ul><li>Bleaching</li><li>Orthodontics</li><li>Root Canal Treatment</li><li>Periodontology</li><li>Fillings</li><li>Sinus Lifting</li><li>Inlays — Onlays</li></ul><a href={WA} target="_blank">{lang === "TR" ? "Bilgi alın" : "Read more"} ↗</a></article>
          <article><span>02</span><h3>{lang === "TR" ? "Estetik Diş Hekimliği" : "Cosmetic Dentistry"}</h3><p>{lang === "TR" ? "Estetik diş hekimliği ekibimiz, doğal görünen ve yüzünüze uyum sağlayan sonuçlar için ileri teknikleri kişiye özel planlarla birleştirir. Sürekli eğitim ve klinik mükemmellik yaklaşımımızın merkezindedir." : "Our cosmetic dentistry team combines advanced techniques with personal planning to create natural-looking results that complement your face. Continuing education and clinical excellence remain central to every smile design."}</p><ul><li>Hollywood Smile</li><li>E-max Crowns</li><li>Zirconium Crowns</li><li>Laminate Veneers</li><li>Metal-Fused Ceramic Crowns</li><li>Clear Aligners</li></ul><a href={WA} target="_blank">{lang === "TR" ? "Bilgi alın" : "Read more"} ↗</a></article>
          <article><span>03</span><h3>{lang === "TR" ? "Cerrahi Diş Hekimliği" : "Surgical Dentistry"}</h3><p>{lang === "TR" ? "Kaygı yaşayan hastalar için sedasyon seçenekleri dahil olmak üzere, her hastanın klinik ihtiyacına göre planlanan cerrahi çözümler sunuyoruz. Hekimlerimiz güncel tıbbi gelişmeleri ve modern güvenlik standartlarını yakından takip eder." : "Denteste offers surgical and sedation dentistry options for patients who experience dental anxiety. Our doctors stay current with medical advances to provide safe, considered options for each patient’s specific clinical needs."}</p><ul><li>Dental Implants</li><li>Oral Surgery</li><li>Bone Grafting</li><li>Sinus Lifting</li><li>Sedation Dentistry</li><li>Maxillofacial Surgery</li></ul><a href={WA} target="_blank">{lang === "TR" ? "Bilgi alın" : "Read more"} ↗</a></article>
        </div>
        <div className="serviceProof"><article><strong>6</strong><h4>{lang === "TR" ? "Deneyimli Diş Hekimi" : "Experienced Dentists"}</h4><p>{lang === "TR" ? "Deneyimli hekim ve sağlık ekibi." : "An experienced clinical and healthcare team."}</p></article><article><strong>100%</strong><h4>{lang === "TR" ? "Tedavi Güvencesi" : "Treatment Assurance"}</h4><p>{lang === "TR" ? "Yüksek kalite standartları ve uygun tedavilerde garanti sertifikası." : "High quality standards and warranty certificates for eligible treatments."}</p></article><article><strong>24/7</strong><h4>{lang === "TR" ? "Modern Klinik Desteği" : "Modern Clinical Support"}</h4><p>{lang === "TR" ? "Güncel teknoloji, modern ekipman ve ulaşılabilir hasta desteği." : "Current technology, modern equipment and accessible patient support."}</p></article></div>
        <div className="serviceFaq"><div><p className="eyebrow">FREQUENTLY ASKED</p><h3>{lang === "TR" ? "Merak ettikleriniz." : "Questions, answered."}</h3></div><div><details><summary>What exactly are veneers?</summary><p>Veneers are thin, custom-made ceramic layers bonded to the front surface of teeth to improve shape, shade, alignment and proportion.</p></details><details><summary>How long do Lumineers and veneers last?</summary><p>Longevity depends on the material, oral hygiene and bite. With appropriate planning and care, ceramic veneers can serve patients for many years.</p></details><details><summary>I have a gap between my front teeth. What are my options?</summary><p>Depending on the size of the gap and your bite, options may include bonding, veneers, crowns or orthodontic treatment.</p></details><details><summary>What can be done about old silver fillings?</summary><p>Old amalgam fillings can be assessed and, where clinically appropriate, replaced with tooth-coloured composite or ceramic restorations.</p></details><details><summary>Should I whiten before bonding or veneers?</summary><p>Whitening is often planned first because restorative materials do not whiten later. Your dentist will sequence treatment according to your final shade goal.</p></details></div></div>
      </section>

      <section className="treatments">
        <div className="treatmentImage"><span>01 — 04</span></div>
        <div className="treatmentList"><p className="eyebrow">SIGNATURE TREATMENTS</p>{t.treatments.map((x,i)=><a href={WA} target="_blank" key={x}><small>0{i+1}</small><span>{x}</span><b>↗</b></a>)}</div>
      </section>

      <section className="journey" id="journey">
        <div><p className="eyebrow">DENTAL TRAVEL · REFINED</p><h2>{t.journey}</h2><p>{t.journeyCopy}</p><a className="outline" href={WA} target="_blank">{t.cta}<b>↗</b></a></div>
        <div className="journeyCards"><article><span>01</span><h3>Consultation</h3></article><article><span>02</span><h3>Treatment</h3></article><article><span>03</span><h3>Istanbul</h3></article></div>
      </section>

      <section className="quote"><div className="stars">★★★★★</div><blockquote>“{t.review}”</blockquote><p>— Google Review · Verified patient</p></section>

      <section className="location" id="location"><div><p className="eyebrow">IN THE HEART OF ISTANBUL</p><h2>{lang === "TR" ? "Bizi kolayca bulun." : "Easy to reach. Hard to forget."}</h2><div className="contactLines"><a href={WA} target="_blank"><small>WHATSAPP</small>+90 541 633 83 66</a><a href="mailto:info@denteste.com"><small>EMAIL</small>info@denteste.com</a><a href="https://maps.google.com/?q=Halaskargazi+Cad.+No:165+Kat:3+Sisli+Istanbul" target="_blank"><small>ADDRESS</small>Halaskargazi Cad. No:165 Kat:3<br/>Şişli, İstanbul</a></div></div><iframe title="Denteste location" loading="lazy" src="https://www.google.com/maps?q=Halaskargazi%20Cad.%20No:165%20Kat:3%20Sisli%20Istanbul&output=embed" /></section>

      <a className="floatingWhatsapp" href={WA} target="_blank" aria-label="WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11 20L3 29l6-2a13 13 0 1 0 7-24Zm0 23a10 10 0 0 1-5-1.4l-.4-.2-3.6 1.2 1.2-3.5-.3-.5A10 10 0 1 1 16 26Zm5.6-7.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-1.8-.9-3-1.7-4.2-3.7-.3-.5.3-.5.9-1.6.1-.2 0-.5-.1-.7l-.9-2.2c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.5c.2.2 2.4 3.7 5.9 5.2 2.2 1 3.1 1 4.2.8.7-.1 1.8-.8 2-1.5.3-.7.3-1.3.2-1.5-.2-.3-.4-.4-.7-.6Z"/></svg><span>WhatsApp</span></a>

      <footer id="contact"><p className="eyebrow">YOUR NEW SMILE STARTS HERE</p><h2>{t.book}</h2><a className="goldButton" href={WA} target="_blank">WHATSAPP · +90 541 633 83 66 <b>↗</b></a><div className="footerBottom"><span>DENTESTE © 2026</span><span>Halaskargazi Cad. No:165 Kat:3 · Şişli, İstanbul</span><a href="mailto:info@denteste.com">info@denteste.com</a></div></footer>
    </main>
  );
}
