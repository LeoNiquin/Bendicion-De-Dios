import React, { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeftRight, CarFront, MapPin,
  MessageCircle, Mountain, Phone, ShieldCheck, Sparkles, Users
} from "lucide-react";
import "./national-quote.css";

const PHONE_NUMBER = "51925073007";

const destinations: Record<string, string[]> = {
  Huamachuco: ["Chagual", "Patas", "Retamas", "Tayabamba"],
  Chagual: ["Huamachuco"],
  Patas: ["Huamachuco", "Trujillo"],
  Retamas: ["Huamachuco", "Trujillo"],
  Tayabamba: ["Huamachuco"],
  Trujillo: ["Retamas", "Patas"]
};


type Vehicle = "Camioneta" | "Toyota Fortuner";

export default function App() {
  const [started, setStarted] = useState(false);
  const [scriptureIndex, setScriptureIndex] = useState(0);
  const welcomeVerses = [
    { text: "Jehová guardará tu salida y tu entrada", reference: "SALMO 121:8" },
    { text: "El Señor es mi pastor; nada me faltará", reference: "SALMO 23:1" },
    { text: "Fíate de Jehová de todo tu corazón", reference: "PROVERBIOS 3:5" },
    { text: "No temas, porque yo estoy contigo", reference: "ISAÍAS 41:10" },
    { text: "Encomienda a Jehová tu camino", reference: "SALMO 37:5" },
    { text: "El camino de Dios es perfecto", reference: "SALMO 18:30" }
  ];
  const currentVerse = welcomeVerses[scriptureIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setScriptureIndex(index => (index + 1) % welcomeVerses.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const palettes = ["electrico", "esmeralda", "violeta", "cacao", "naranja", "rojo"];
    const selected = palettes[Math.floor(Math.random() * palettes.length)];
    document.body.setAttribute("data-palette", selected);
    return () => document.body.removeAttribute("data-palette");
  }, []);
  const [origin, setOrigin] = useState("Huamachuco");
  const [destination, setDestination] = useState("Chagual");
  const [people, setPeople] = useState("1");
  const [vehicle, setVehicle] = useState<Vehicle>("Camioneta");
  const [passenger, setPassenger] = useState("");
  const [phone, setPhone] = useState("");
  const [feedback, setFeedback] = useState("");
  const [activeStep, setActiveStep] = useState(1);
  const [requestType, setRequestType] = useState<"routes" | "national">("routes");
  const [nationalOrigin, setNationalOrigin] = useState("");
  const [nationalDestination, setNationalDestination] = useState("");
  const [nationalPeople, setNationalPeople] = useState("1");
  const [nationalVehicle, setNationalVehicle] = useState<Vehicle>("Camioneta");
  const [nationalPassenger, setNationalPassenger] = useState("");
  const [nationalPhone, setNationalPhone] = useState("");
  const [nationalFeedback, setNationalFeedback] = useState("");

  const destinationOptions = useMemo(() => destinations[origin] || [], [origin]);

  function changeOrigin(value: string) {
    setOrigin(value);
    setDestination((destinations[value] || [])[0] || "");
    setFeedback("");
  }

  function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const count = Number(people);
    if (!passenger.trim() || !phone.trim() || !destination || !Number.isInteger(count) || count < 1) {
      setFeedback("Completa tus datos y revisa la cantidad de personas.");
      return;
    }
    const message = [
      "¡Hola! Quiero solicitar un viaje con Bendición de Dios.",
      "",
      "Origen: " + origin,
      "Destino: " + destination,
      "Cantidad de personas: " + count,
      "Vehículo preferido: " + vehicle,
      "Nombre: " + passenger.trim(),
      "Celular: " + phone.trim(),
      "",
      "Por favor, confirmen la disponibilidad del vehículo. ¡Muchas gracias!"
    ].join("\n");
    const url = "https://wa.me/" + PHONE_NUMBER + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener,noreferrer");
    setFeedback("Tu solicitud está preparada. Bendición de Dios confirmará la disponibilidad por WhatsApp.");
  }

  function submitNationalQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const count = Number(nationalPeople);
    if (!nationalOrigin.trim() || !nationalDestination.trim() || !nationalPassenger.trim() || !nationalPhone.trim() || !Number.isInteger(count) || count < 1) {
      setNationalFeedback("Completa todos los datos y revisa la cantidad de personas.");
      return;
    }
    const message = [
      "¡Hola! Quiero cotizar una carrera nacional con Bendición de Dios.",
      "",
      "Lugar de salida: " + nationalOrigin.trim(),
      "Destino: " + nationalDestination.trim(),
      "Cantidad de personas: " + count,
      "Vehículo preferido: " + nationalVehicle,
      "Nombre: " + nationalPassenger.trim(),
      "Celular: " + nationalPhone.trim(),
      "",
      "Deseo coordinar por WhatsApp la disponibilidad y el precio de la carrera."
    ].join("\\n");
    window.open("https://wa.me/" + PHONE_NUMBER + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    setNationalFeedback("Tu solicitud de cotización está preparada. El conductor coordinará contigo por WhatsApp el precio y los detalles.");
  }

  const whatsappUrl = "https://wa.me/" + PHONE_NUMBER;

  if (!started) {
    return (
      <main className="welcome-screen web-passenger-welcome">
        <div className="welcome-top">
          <div className="welcome-logo"><Mountain size={25}/></div>
          <div><strong>BENDICIÓN DE DIOS</strong><br/><span>TRANSPORTE Y VIAJES</span></div>
          <small>SERVICIO DE CONFIANZA</small>
        </div>
        <section className="welcome-content">
          <div className="welcome-scripture" key={scriptureIndex} aria-live="polite">
            <span className="scripture-ornament">✦</span>
            <p>“{currentVerse.text}”</p>
            <strong>{currentVerse.reference}</strong>
            <span className="scripture-subtitle">QUE DIOS ACOMPAÑE CADA CAMINO</span>
          </div>
          <div className="welcome-photo">
            <img src="https://raw.githubusercontent.com/LeoNiquin/Bendicion-De-Dios/main/IMG-20261228-WA0013.jpg" alt="Toyota negra de Bendición de Dios" />
            <div className="welcome-photo-caption">CADA CAMINO, UNA BENDICIÓN</div>
          </div>
          <div className="welcome-kicker"><ShieldCheck size={17}/> VIAJA CON TRANQUILIDAD</div>
          <h1>Tu camino,<br/><em>en buenas manos.</em></h1>
          <p>Viaja seguro y tranquilo. Elige tu destino, solicita tu viaje y nosotros coordinaremos contigo.</p>
          <div className="welcome-route"><MapPin size={17}/> Huamachuco · Chagual · Patas · Retamas · Tayabamba · Trujillo <ShieldCheck size={18}/></div>
          <button className="welcome-start" onClick={() => setStarted(true)}>SOLICITAR UN VIAJE <span>→</span></button>
          <span className="welcome-thanks">Camionetas y Toyota Fortuner · Atención por WhatsApp</span>
        </section>
        <footer>© BENDICIÓN DE DIOS · QUE DIOS ACOMPAÑE CADA CAMINO</footer>
      </main>
    );
  }

  return (
    <main className="bd-app">
      <div className="bd-glow bd-glow-one"/>
      <div className="bd-glow bd-glow-two"/>
      <header className="bd-header">
        <a className="bd-brand" href="#inicio" aria-label="Bendición de Dios, inicio">
          <div className="bd-brand-icon"><Mountain size={25}/></div>
          <div><strong>BENDICIÓN DE DIOS</strong><span>TRANSPORTE Y VIAJES</span></div>
        </a>
        <a className="bd-header-contact" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Contactar</a>
      </header>

      <section className="bd-hero" id="inicio">
        <div className="bd-hero-copy">
          <span className="bd-eyebrow"><ShieldCheck size={16}/> VIAJA CON TRANQUILIDAD</span>
          <h1>Tu camino,<br/><em>en buenas manos.</em></h1>
          <p>Viaja seguro y tranquilo. Elige tu destino, solicita tu viaje y nosotros coordinaremos contigo.</p>
          <div className="bd-daily-note"><span className="bd-pulse"/> Salidas diarias · Coordinación directa</div>
        </div>
        <div className="bd-vehicle-art bd-vehicle-photo" aria-label="Toyota de Bendición de Dios">
          <img src="https://raw.githubusercontent.com/LeoNiquin/Bendicion-De-Dios/main/IMG-20261228-WA0013.jpg" alt="Toyota negra de Bendición de Dios" />
          <div className="bd-art-label"><ShieldCheck size={13}/> CAMIONETAS · TOYOTA FORTUNER</div>
        </div>
      </section>

      <section className="bd-scripture-banner" aria-live="polite" aria-atomic="true">
        <span className="bd-scripture-star" aria-hidden="true">✦</span>
        <div>
          <p>“{currentVerse.text}”</p>
          <strong>{currentVerse.reference}</strong>
        </div>
        <span className="bd-scripture-caption">QUE DIOS ACOMPAÑE CADA CAMINO</span>
      </section>

      <nav className="bd-route-strip" aria-label="Destinos disponibles">
        <span>DESTINOS QUE CONECTAMOS</span>
        {["Huamachuco","Chagual","Patas","Retamas","Tayabamba","Trujillo"].map((place,index)=><React.Fragment key={place}>{index>0&&<i/>}<div>{place}</div></React.Fragment>)}
      </nav>

      <section className="bd-trip-choice" aria-label="Tipo de servicio">
        <div className="bd-trip-choice-heading"><span>ELIGE TU SERVICIO</span><h2>¿Qué viaje necesitas?</h2></div>
        <div className="bd-trip-choice-options">
          <button type="button" className={requestType === "routes" ? "bd-trip-option active" : "bd-trip-option"} onClick={() => {setRequestType("routes");setNationalFeedback("");}}>
            <MapPin size={21}/><span><strong>Rutas habituales</strong><small>Huamachuco y destinos conectados</small></span>
          </button>
          <button type="button" className={requestType === "national" ? "bd-trip-option active" : "bd-trip-option"} onClick={() => {setRequestType("national");setNationalFeedback("");}}>
            <CarFront size={22}/><span><strong>Cotizar carrera nacional</strong><small>Viajes a cualquier lugar del Perú</small></span>
          </button>
        </div>
      </section>

      {requestType === "national" && <section className="bd-booking-wrap bd-national-quote" id="cotizar">
        <div className="bd-section-heading">
          <div className="bd-section-icon"><CarFront size={22}/></div>
          <div><span>VIAJES A NIVEL NACIONAL</span><h2>Cotiza tu carrera</h2></div>
        </div>
        <p className="bd-intro">Escribe cualquier lugar de salida y destino del Perú. Envía tu solicitud y coordina directamente con el conductor por WhatsApp.</p>
        <form className="bd-form" onSubmit={submitNationalQuote}>
          <div className="bd-form-section">
            <div className="bd-form-section-title"><span className="bd-form-step">01</span><div><strong>¿A dónde deseas viajar?</strong><small>Puedes indicar cualquier ciudad, distrito o localidad del Perú.</small></div></div>
            <label className="bd-field"><span><MapPin size={14}/> Lugar de salida</span><input value={nationalOrigin} onChange={event=>setNationalOrigin(event.target.value)} placeholder="Ej. Huamachuco, La Libertad" maxLength={120} required/></label>
            <label className="bd-field"><span><MapPin size={14}/> Destino</span><input value={nationalDestination} onChange={event=>setNationalDestination(event.target.value)} placeholder="Ej. Lima, Perú" maxLength={120} required/></label>
          </div>
          <div className="bd-form-section">
            <div className="bd-form-section-title"><span className="bd-form-step">02</span><div><strong>Detalles de la carrera</strong><small>Indica cuántas personas viajarán y tu vehículo preferido.</small></div></div>
            <div className="bd-field-row bd-two-fields">
              <label className="bd-field"><span><Users size={14}/> Número de personas</span><input type="number" min="1" step="1" inputMode="numeric" value={nationalPeople} onChange={event=>setNationalPeople(event.target.value)} required/></label>
              <label className="bd-field"><span><CarFront size={14}/> Vehículo preferido</span><select value={nationalVehicle} onChange={event=>setNationalVehicle(event.target.value as Vehicle)}><option value="Camioneta">Camioneta</option><option value="Toyota Fortuner">Toyota Fortuner</option></select></label>
            </div>
            <p className="bd-national-note">El precio no es automático ni está fijado en la página. El conductor y tú acordarán el costo y los detalles directamente por WhatsApp.</p>
          </div>
          <div className="bd-form-section">
            <div className="bd-form-section-title"><span className="bd-form-step">03</span><div><strong>Tus datos</strong><small>Para que el conductor pueda comunicarse contigo.</small></div></div>
            <label className="bd-field"><span>Nombre completo</span><input value={nationalPassenger} onChange={event=>setNationalPassenger(event.target.value)} placeholder="Escribe tu nombre y apellido" autoComplete="name" maxLength={100} required/></label>
            <label className="bd-field"><span><Phone size={14}/> Número de celular</span><input type="tel" value={nationalPhone} onChange={event=>setNationalPhone(event.target.value)} placeholder="Tu número de contacto" autoComplete="tel" maxLength={20} required/></label>
          </div>
          <button className="bd-submit bd-national-submit" type="submit"><MessageCircle size={18}/> Enviar para cotizar por WhatsApp <span>→</span></button>
          {nationalFeedback&&<p className="bd-feedback" role="status">{nationalFeedback}</p>}
          <p className="bd-privacy">Enviar esta solicitud no confirma una reserva. La disponibilidad y el precio se coordinarán directamente con el conductor.</p>
        </form>
      </section>}

      {requestType === "routes" && <section className="bd-booking-wrap" id="solicitar">
        <div className="bd-section-heading">
          <div className="bd-section-icon"><MapPin size={22}/></div>
          <div><span>COORDINA TU RECORRIDO</span><h2>Solicita tu viaje</h2></div>
        </div>
        <p className="bd-intro">Completa estos datos. Tu solicitud se enviará por WhatsApp y nuestro equipo confirmará la disponibilidad contigo.</p>
        <form className="bd-form bd-reservation-form" onSubmit={submitRequest}>
          <nav className="bd-step-nav" aria-label="Pasos de solicitud">
            {[1,2,3].map((step)=><button key={step} type="button" className={activeStep===step?"active":""} aria-current={activeStep===step?"step":undefined} onClick={()=>{setActiveStep(step);setFeedback("");}}>
              <span>{step===1?<MapPin size={16}/>:step===2?<Users size={16}/>:<Phone size={16}/>}</span>
              <b>{step===1?"Recorrido":step===2?"Detalles":"Tus datos"}</b>
            </button>)}
          </nav>
          {activeStep===1&&<section className="bd-form-section">
            <div className="bd-form-section-title"><span className="bd-form-step">01</span><div><strong>Tu recorrido</strong><small>Indica desde dónde sales y a dónde vas.</small></div></div>
            <div className="bd-field-row">
              <label className="bd-field"><span><MapPin size={14}/> Lugar de salida</span><select value={origin} onChange={event=>changeOrigin(event.target.value)}>{Object.keys(destinations).map(place=><option key={place} value={place}>{place}</option>)}</select></label>
              <button className="bd-swap-icon" type="button" aria-label="Intercambiar salida y llegada" title="Intercambiar salida y llegada" onClick={()=>{const nextOrigin=destination;const nextDestination=origin;setOrigin(nextOrigin);setDestination(nextDestination);setFeedback("");}}><ArrowLeftRight size={20}/></button>
              <label className="bd-field"><span><MapPin size={14}/> Lugar de llegada</span><select value={destination} onChange={event=>{setDestination(event.target.value);setFeedback("");}}>{destinationOptions.map(place=><option key={place} value={place}>{place}</option>)}</select></label>
            </div>
          </section>}
          {activeStep===2&&<section className="bd-form-section">
            <div className="bd-form-section-title"><span className="bd-form-step">02</span><div><strong>Detalles del viaje</strong><small>Cuántas personas viajan y qué vehículo prefieres.</small></div></div>
            <div className="bd-field-row bd-two-fields">
              <label className="bd-field"><span><Users size={14}/> Número de personas</span><input type="number" min="1" step="1" inputMode="numeric" value={people} onChange={event=>setPeople(event.target.value)} required/></label>
              <label className="bd-field"><span><CarFront size={14}/> Vehículo preferido</span><select value={vehicle} onChange={event=>setVehicle(event.target.value as Vehicle)}><option value="Camioneta">Camioneta</option><option value="Toyota Fortuner">Toyota Fortuner</option></select></label>
            </div>
            <p className="bd-vehicle-note">El vehículo que elijas es de preferencia. Nuestro equipo confirmará la disponibilidad contigo por WhatsApp.</p>
          </section>}
          {activeStep===3&&<section className="bd-form-section">
            <div className="bd-form-section-title"><span className="bd-form-step">03</span><div><strong>Tus datos</strong><small>Así podremos comunicarnos contigo.</small></div></div>
            <label className="bd-field"><span>Nombre completo</span><input type="text" value={passenger} onChange={event=>setPassenger(event.target.value)} placeholder="Escribe tu nombre y apellido" autoComplete="name" maxLength={100} required/></label>
            <label className="bd-field"><span><Phone size={14}/> Número de celular</span><input type="tel" value={phone} onChange={event=>setPhone(event.target.value)} placeholder="Tu número de contacto" autoComplete="tel" maxLength={20} required/></label>
          </section>}
          <div className="bd-step-actions">
            {activeStep>1&&<button className="bd-step-back" type="button" onClick={()=>{setActiveStep(step=>step-1);setFeedback("");}}>← Anterior</button>}
            {activeStep<3
              ? <button className="bd-step-next" type="button" onClick={()=>{setActiveStep(step=>step+1);setFeedback("");}}>Continuar <span>→</span></button>
              : <button className="bd-submit" type="submit"><MessageCircle size={18}/> Enviar solicitud por WhatsApp <span>→</span></button>}
          </div>
          {feedback&&<p className="bd-feedback" role="status">{feedback}</p>}
          <p className="bd-privacy">Tu solicitud no confirma automáticamente un vehículo. Te contactaremos para verificar disponibilidad y coordinar los detalles.</p>
        </form>
      </section>}

      <section className="bd-contact-card">
        <div className="bd-contact-mark"><ShieldCheck size={22}/></div>
        <div><strong>Estamos listos para ayudarte</strong><p>Coordina tus rutas habituales o cotiza una carrera a cualquier destino del Perú directamente con Bendición de Dios por WhatsApp.</p><a href={whatsappUrl} target="_blank" rel="noreferrer">+51 925 073 007</a></div>
        <a className="bd-contact-button" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Abrir WhatsApp"><MessageCircle size={20}/></a>
      </section>

      <footer className="bd-footer"><strong>BENDICIÓN DE DIOS</strong><span>Que Dios acompañe cada camino.</span><span>Servicio de transporte y viajes</span></footer>
    </main>
  );
}