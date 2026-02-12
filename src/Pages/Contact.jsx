import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Button from '../components/Button.jsx'
import './contact.css'
import Email from '../assets/email.png'
import Smartphone from '../assets/smartphone.png'

{{/*
    TODO: continer a fairre la mise en place du site pour la page contact
    */}}
function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        country: '',
        phone: '',
        website: '',
        message: '',
        marketing: false,
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // TODO: brancher ici votre logique d’envoi (API, email, etc.)
        console.log('Formulaire envoyé :', formData)
    }

    return (
        <div>
            <Navbar />
            <section className="contact_section">
                <div className="container">
                    <span className="badge">
                        ContactezNous
                    </span>
                    <h2>Une question?
                        <span>
                            Discutons-en
                        </span>
                    </h2>
                    <p>
                        Vous avez besoin d’aide, d’informations ou souhaitez en savoir plus sur nos services ?
                        <br />

                        Notre équipe est là pour vous accompagner. N’hésitez pas à nous contacter, nous vous répondrons dans les
                        plus brefs délais.
                    </p>
                </div>
                <ul>
                    <li>
                       <span className="icon">
                        <img src="" alt="email" />
                       </span>
                       <span className="label">Email</span>
                       <a href="mailto:contact@ahla-finance.com">contact@ahla-finance.com</a>
                    </li>
                    <li>
                        <a href="#">
                            <img src="" alt="smartphone" />
                            +235 61 75 07 07
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <img src="" alt="localisation" />
                            Ouvrir Google Maps
                        </a>
                    </li>
                </ul>
            </section>

            {/** le formulaire de contact */}
            <section className="contact_form">
                <span className="badge">
                    Ecrivez-nous
                </span>
                <h3>Laissez-nous un message</h3>
                <p>
                    Remplissez le formulaire ci-dessous, notre équipe vous répondra dans les plus brefs délais.
                </p>
                <form onSubmit={handleSubmit}>
                    <div className="form_grid">
                        <div className="form_group">
                            <input
                                type="text"
                                name="name"
                                placeholder="Nom *"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form_group">
                            <input
                                type="email"
                                name="email"
                                placeholder="Email *"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form_group">
                            <input
                                type="text"
                                name="company"
                                placeholder="Nom de l'entreprise"
                                value={formData.company}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form_group">
                            <select
                                name="country"
                                id="pays"
                                value={formData.country}
                                onChange={handleChange}
                            >

                                <option value="">Pays</option>
                                <option value="benin">Bénin</option>
                                <option value="burkina-faso">Burkina Faso</option>
                                <option value="cape-verde">Cap-Vert</option>
                                <option value="ivory-coast">Côte d'Ivoire</option>
                                <option value="gambia">Gambie</option>
                                <option value="ghana">Ghana</option>
                                <option value="guinea">Guinée</option>
                                <option value="guinea-bissau">Guinée-Bissau</option>
                                <option value="liberia">Libéria</option>
                                <option value="mali">Mali</option>
                                <option value="mauritania">Mauritanie</option>
                                <option value="niger">Niger</option>
                                <option value="nigeria">Nigéria</option>
                                <option value="senegal">Sénégal</option>
                                <option value="sierra-leone">Sierra Leone</option>
                                <option value="togo">Togo</option>
                                <option value="angola">Angola</option>
                                <option value="cameroon">Cameroun</option>
                                <option value="central-african-republic">République centrafricaine</option>
                                <option value="chad">Tchad</option>
                                <option value="congo">Congo</option>
                                <option value="congo-brazzaville">Congo-Brazzaville</option>
                                <option value="equatorial-guinea">Guinée équatoriale</option>
                                <option value="gabon">Gabon</option>
                                <option value="sao-tome-principe">Sao Tomé-et-Principe</option>
                            </select>

                        </div>
                        <div className="form_group">
                            <input
                                type="text"
                                name="phone"
                                id="phone"
                                placeholder="Téléphone"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form_group">
                            <input
                                type="text"
                                name="website"
                                id="website"
                                placeholder="Site web"
                                value={formData.website}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form_group textarea_group">
                        <textarea
                            name="message"
                            id="msg"
                            placeholder="Votre message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={5}
                        />
                    </div>

                    <div className='section_check'>
                        <label className="check_label">
                            <input
                                type="checkbox"
                                name="marketing"
                                checked={formData.marketing}
                                onChange={handleChange}
                            />
                            <span className="check_custom" />
                            J’accepte de recevoir des emails, newsletters et messages promotionnels.
                        </label>
                    </div>
                    <Button>Envoyer</Button>
                </form>
            </section>

            {/* Mise en place de la maps */}
            <section className="map_section">
                <div className="map_container">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d567.4165988111675!2d-17.473488741915382!3d14.756208423157728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec11353494cdc1f%3A0x25b2ed279969a998!2sITEA%20(IT%20Expert%20Africa)!5e1!3m2!1sfr!2ssn!4v1770911977739!5m2!1sfr!2ssn"
                        loading="lazy"
                        allowFullScreen=""
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Localisation Ahla Finance"
                    ></iframe>
                </div>
            </section>

            {/** le footer 
             * <
            */}
            <Footer />
        </div>




    )
}
export default Contact