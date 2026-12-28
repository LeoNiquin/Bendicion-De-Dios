import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeftRight, CarFront, ChevronRight, MapPin,
  MessageCircle, Mountain, Phone, ShieldCheck, Sparkles, Users
} from "lucide-react";

const PHONE_NUMBER = "51925073007";

const destinations: Record<string, string[]> = {
  Huamachuco: ["Chagual", "Patas", "Retamas", "Tayabamba"],
  Chagual: ["Huamachuco"],
  Patas: ["Huamachuco", "Trujillo"],
  Retamas: ["Huamachuco", "Trujillo"],
  Tayabamba: ["Huamachuco"],
  Trujillo: ["Retamas", "Patas"]
};

const routeList = [
  ["Huamachuco", "Chagual"], ["Huamachuco", "Patas"],
  ["Huamachuco", "Retamas"], ["Huamachuco", "Tayabamba"],
  ["Chagual", "Huamachuco"], ["Patas", "Huamachuco"],
  ["Patas", "Trujillo"], ["Retamas", "Huamachuco"],
  ["Retamas", "Trujillo"], ["Tayabamba", "Huamachuco"],
  ["Trujillo", "Retamas"], ["Trujillo", "Patas"]
] as const;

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
            <div className="welcome-mountains"/>
            <div className="welcome-road"/>
            <div className="welcome-photo-caption">CADA CAMINO, UNA BENDICIÓN</div>
          </div>
          <div className="welcome-kicker"><Sparkles size={13}/> VIAJA CON TRANQUILIDAD</div>
          <h1>Tu camino,<br/><em>en buenas manos.</em></h1>
          <p>Conectamos destinos con un servicio cercano y confiable. Cuéntanos tu recorrido y coordinaremos contigo la disponibilidad del vehículo.</p>
          <div className="welcome-route"><MapPin size={17}/> Huamachuco · Chagual · Patas · Retamas · Tayabamba · Trujillo <ShieldCheck size={18}/></div>
          <button className="welcome-start" onClick={() => setStarted(true)}>SOLICITAR UN VIAJE <span>→</span></button>
          <span className="welcome-thanks">Camionetas y Toyota Fortuner · Atención por WhatsApp</span>
        </section>
        <footer>© BENDICIÓN DE DIOS · QUE DIOS ACOMPAÑE CADA CAMINO</footer>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark"><Mountain size={23}/></div>
        <div><strong>BENDICIÓN DE DIOS</strong><span>TRANSPORTE Y VIAJES</span></div>
        <a className="admin-button" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={15}/> Contactar</a>
      </header>

      <section className="hero">
        <span className="eyebrow"><Sparkles size={13}/> VIAJA CON CONFIANZA</span>
        <h1>Tu próximo destino,<br/><em>más cerca de ti.</em></h1>
        <p>Salidas diarias. Coordinamos contigo el vehículo disponible y los detalles de tu viaje.</p>
        <div className="hero-route"><MapPin size={16}/> Huamachuco <span className="route-line"/> Chagual · Patas · Retamas · Tayabamba · Trujillo</div>
      </section>

      <section className="booking-card bd-request-card" id="solicitar">
        <div className="section-heading">
          <div><span className="step">01</span><h2>Solicita tu viaje</h2></div>
          <span className="muted">Atención directa</span>
        </div>
        <p className="bd-intro">Indícanos de dónde sales, a dónde deseas llegar y cuántas personas viajarán. Confirmaremos la disponibilidad contigo.</p>
        <form onSubmit={submitRequest}>
          <div className="field-grid">
            <label>
              <span><MapPin size={14}/> Lugar de salida</span>
              <select value={origin} onChange={event => changeOrigin(event.target.value)}>
                {Object.keys(destinations).map(place => <option key={place} value={place}>{place}</option>)}
              </select>
            </label>
            <div className="swap"><ArrowLeftRight size={19}/></div>
            <label>
              <span><MapPin size={14}/> Destino</span>
              <select value={destination} onChange={event => {setDestination(event.target.value);setFeedback("");}}>
                {destinationOptions.map(place => <option key={place} value={place}>{place}</option>)}
              </select>
            </label>
          </div>
          <div className="bd-form-grid">
            <label>
              <span><Users size={14}/> Número de personas</span>
              <input type="number" min="1" step="1" inputMode="numeric" value={people} onChange={event => setPeople(event.target.value)} required/>
            </label>
            <label>
              <span><CarFront size={14}/> Vehículo preferido</span>
              <select value={vehicle} onChange={event => setVehicle(event.target.value as Vehicle)}>
                <option value="Camioneta">Camioneta</option>
                <option value="Toyota Fortuner">Toyota Fortuner</option>
              </select>
            </label>
          </div>
          <div className="bd-form-divider"><span>DATOS PARA CONTACTARTE</span></div>
          <label className="passenger-field">
            <span>Nombre completo</span>
            <input type="text" value={passenger} onChange={event => setPassenger(event.target.value)} placeholder="Escribe tu nombre y apellido" autoComplete="name" maxLength={100} required/>
          </label>
          <label className="passenger-field">
            <span><Phone size={14}/> Número de celular</span>
            <input type="tel" value={phone} onChange={event => setPhone(event.target.value)} placeholder="Tu número de contacto" autoComplete="tel" maxLength={20} required/>
          </label>
          <button className="continue-button bd-submit" type="submit" aria-label="Enviar solicitud de viaje por WhatsApp"><MessageCircle size={18}/> Enviar solicitud por WhatsApp <span>→</span></button>
          {feedback && <p className="booking-feedback" role="status">{feedback}</p>}
          <p className="terms">No se confirma automáticamente ningún vehículo. Nuestro equipo revisará la disponibilidad y se comunicará contigo.</p>
        </form>
      </section>

      <section className="booking-card bd-routes-card" id="rutas">
        <div className="section-heading"><div><span className="step">02</span><h2>Nuestras rutas</h2></div><span className="muted">Salidas diarias</span></div>
        <p className="bd-intro">Estos son los recorridos que atendemos. Escríbenos para coordinar tu viaje.</p>
        <div className="bd-route-grid">
          {routeList.map(([from, to]) => (
            <article className="bd-route-item" key={from + "-" + to}>
              <span><MapPin size={14}/>{from}</span>
              <ChevronRight size={16}/>
              <strong>{to}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="booking-card bd-fleet-card">
        <div className="section-heading"><div><span className="step">03</span><h2>Nuestra flota</h2></div><span className="muted">Comodidad en ruta</span></div>
        <div className="bd-fleet-grid">
          <article className="bd-fleet-item"><div><CarFront size={25}/></div><strong>Camionetas</strong><span>Para tus recorridos y traslados.</span></article>
          <article className="bd-fleet-item"><div><CarFront size={25}/></div><strong>Toyota Fortuner</strong><span>Viaja con comodidad y confianza.</span></article>
        </div>
      </section>

      <section className="driver-contact">
        <div className="bd-contact-icon"><ShieldCheck size={24}/></div>
        <strong>¿Listo para coordinar tu viaje?</strong>
        <p>Comunícate directamente con Bendición de Dios.</p>
        <a className="contact-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18}/> WhatsApp · +51 925 073 007</a>
        <a className="bd-call-link" href="tel:+51925073007"><Phone size={15}/> Llamar al número oficial</a>
      </section>

      <footer className="bd-main-footer"><strong>BENDICIÓN DE DIOS</strong><span>Que Dios acompañe cada camino.</span><small>Servicio de transporte y viajes</small></footer>
    </main>
  );
}