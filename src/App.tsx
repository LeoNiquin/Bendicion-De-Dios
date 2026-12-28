import { useMemo, useState, type FormEvent } from "react";
import { ArrowLeftRight, CarFront, MapPin, MessageCircle, Mountain, Phone, Users, ShieldCheck, Sparkles } from "lucide-react";

const PHONE_NUMBER = "51925073007";

const destinations: Record<string, string[]> = {
  "Huamachuco": ["Chagual", "Patas", "Retamas", "Tayabamba"],
  "Chagual": ["Huamachuco"],
  "Patas": ["Huamachuco", "Trujillo"],
  "Retamas": ["Huamachuco", "Trujillo"],
  "Tayabamba": ["Huamachuco"],
  "Trujillo": ["Retamas", "Patas"]
};

type Vehicle = "Camioneta" | "Toyota Fortuner";

export default function App() {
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
    const next = destinations[value] || [];
    setDestination(next[0] || "");
    setFeedback("");
  }

  function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const count = Number(people);
    if (!passenger.trim() || !phone.trim() || !destination || !Number.isInteger(count) || count < 1) {
      setFeedback("Completa tus datos y revisa la cantidad de pasajeros.");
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
      "Por favor, confirmen la disponibilidad del vehículo. ¡Gracias!"
    ].join("\n");

    const url = "https://wa.me/" + PHONE_NUMBER + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener,noreferrer");
    setFeedback("Tu solicitud está lista para enviarse por WhatsApp. Bendición de Dios confirmará la disponibilidad.");
  }

  return (
    <main className="bd-app">
      <div className="bd-glow bd-glow-one" aria-hidden="true" />
      <div className="bd-glow bd-glow-two" aria-hidden="true" />

      <header className="bd-header">
        <div className="bd-brand">
          <div className="bd-brand-icon"><Mountain size={25} strokeWidth={2.2} /></div>
          <div>
            <strong>BENDICIÓN DE DIOS</strong>
            <span>TRANSPORTE Y VIAJES</span>
          </div>
        </div>
        <a className="bd-header-contact" href={"https://wa.me/" + PHONE_NUMBER} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp">
          <MessageCircle size={17} />
          <span>Contactar</span>
        </a>
      </header>

      <section className="bd-hero">
        <div className="bd-hero-copy">
          <span className="bd-eyebrow"><Sparkles size={14} /> VIAJA CON CONFIANZA</span>
          <h1>Tu camino,<br /><em>en buenas manos.</em></h1>
          <p>Cuéntanos a dónde necesitas viajar. Nosotros confirmaremos la disponibilidad del vehículo.</p>
          <div className="bd-daily-note"><span className="bd-pulse" /> Salidas diarias · Sin horario fijo</div>
        </div>
        <div className="bd-vehicle-art" aria-label="Vehículos de transporte">
          <div className="bd-sun" />
          <div className="bd-mountain bd-mountain-back" />
          <div className="bd-mountain bd-mountain-front" />
          <div className="bd-road" />
          <div className="bd-car"><CarFront size={112} strokeWidth={1.25} /></div>
          <div className="bd-art-label"><ShieldCheck size={15} /> VIAJA SEGURO</div>
        </div>
      </section>

      <section className="bd-route-strip" aria-label="Destinos disponibles">
        <span>RUTAS</span>
        <div>Huamachuco</div><i />
        <div>Chagual</div><i />
        <div>Patas</div><i />
        <div>Retamas</div><i />
        <div>Tayabamba</div><i />
        <div>Trujillo</div>
      </section>

      <section className="bd-booking-wrap">
        <div className="bd-section-heading">
          <div className="bd-section-icon"><MapPin size={21} /></div>
          <div>
            <span>EMPIEZA AQUÍ</span>
            <h2>Solicita tu viaje</h2>
          </div>
        </div>
        <p className="bd-intro">Indícanos tu recorrido y el vehículo que prefieres. Te responderemos para confirmar la disponibilidad.</p>

        <form className="bd-form" onSubmit={submitRequest}>
          <div className="bd-field-row">
            <label className="bd-field">
              <span><MapPin size={15} /> Lugar de salida</span>
              <select value={origin} onChange={event => changeOrigin(event.target.value)}>
                {Object.keys(destinations).map(place => <option key={place} value={place}>{place}</option>)}
              </select>
            </label>
            <div className="bd-swap-icon"><ArrowLeftRight size={19} /></div>
            <label className="bd-field">
              <span><MapPin size={15} /> Destino</span>
              <select value={destination} onChange={event => { setDestination(event.target.value); setFeedback(""); }}>
                {destinationOptions.map(place => <option key={place} value={place}>{place}</option>)}
              </select>
            </label>
          </div>

          <div className="bd-field-row bd-two-fields">
            <label className="bd-field">
              <span><Users size={15} /> Número de personas</span>
              <input type="number" min="1" step="1" inputMode="numeric" value={people} onChange={event => setPeople(event.target.value)} required />
            </label>
            <label className="bd-field">
              <span><CarFront size={15} /> Vehículo preferido</span>
              <select value={vehicle} onChange={event => setVehicle(event.target.value as Vehicle)}>
                <option value="Camioneta">Camioneta</option>
                <option value="Toyota Fortuner">Toyota Fortuner</option>
              </select>
            </label>
          </div>

          <div className="bd-form-divider"><span>DATOS DE CONTACTO</span></div>
          <label className="bd-field">
            <span>Nombre completo</span>
            <input type="text" value={passenger} onChange={event => setPassenger(event.target.value)} placeholder="Escribe tu nombre y apellido" autoComplete="name" maxLength={100} required />
          </label>
          <label className="bd-field">
            <span><Phone size={15} /> Número de celular</span>
            <input type="tel" value={phone} onChange={event => setPhone(event.target.value)} placeholder="Tu número para contactarte" autoComplete="tel" maxLength={20} required />
          </label>

          <button className="bd-submit" type="submit">
            <MessageCircle size={19} />
            Solicitar viaje por WhatsApp
            <span>→</span>
          </button>
          {feedback && <p className="bd-feedback" role="status">{feedback}</p>}
          <p className="bd-privacy">Tu solicitud será enviada directamente al número oficial de Bendición de Dios.</p>
        </form>
      </section>

      <section className="bd-contact-card">
        <div className="bd-contact-mark"><ShieldCheck size={24} /></div>
        <div>
          <strong>¿Necesitas coordinar tu viaje?</strong>
          <p>Comunícate directamente con nosotros.</p>
          <a href={"https://wa.me/" + PHONE_NUMBER} target="_blank" rel="noreferrer">+51 925 073 007</a>
        </div>
        <a className="bd-contact-button" href={"https://wa.me/" + PHONE_NUMBER} target="_blank" rel="noreferrer" aria-label="Abrir WhatsApp"><MessageCircle size={20} /></a>
      </section>

      <footer className="bd-footer">
        <strong>BENDICIÓN DE DIOS</strong>
        <span>Que Dios acompañe cada camino.</span>
      </footer>
    </main>
  );
}
