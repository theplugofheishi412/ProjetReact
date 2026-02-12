import our_app from '../assets/our_app.png'
import googleplay from '../assets/googleplay.png'
import appstorebtn from '../assets/appstorebtn.png'
import './cards.css'

function Cards() {
    return (
        <div className="cards">
            <div className="cards-card">
            <div className="row">
                <div className="col-md-6">
                    <div className="text">
                        <div className="section_title">
                            <span className="section_title">
                                Téléchargez
                            </span>
                            <h2>
                                Notre application est disponible pour Android & iOS
                            </h2>
                            <p>
                                Ahla vous permet d’envoyer et de recevoir de l’argent, suivre vos dépenses et gérer vos finances au quotidien, en toute simplicité.
                            </p>
                        </div>
                        <div className="store_btn">
                            <a href="#" className="store_btn_android">
                                <img src={googleplay} alt="Android" />
                            </a>
                            <a href="#" className="store_btn_ios">
                                <img src={appstorebtn} alt="iOS" />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="image_container">
                    <div className="image">
                        <img src={our_app} alt="Application" />
                    </div>
                    </div>
                </div>
            </div>
            </div>
        </div>
    )
}
export default Cards