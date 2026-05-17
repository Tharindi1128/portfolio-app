import React from "react";
import './styles/Main.scss';
import { Whatsapp, Facebook, Instagram, LinkedIn, WhatsApp } from "@mui/icons-material";
import Tharindi from './Assets/profilephoto.jpeg';

const Main =() => {
    return(
      <div className='main'>
        <div className="main__container">
           
           <div className="main__content">
              <div className="main__text">
                <p className="main__greeting">Hello Everyone !</p>
                <h1 className="main__name">I AM THARINDI</h1>
                <p className="main__role">Front-end Developer &amp; Designer</p>

                <div className="icons">
                  <WhatsApp className="icon"/>
                  <Instagram className="icon"/>
                  <Facebook className="icon"/>
                  <LinkedIn className="icon"/>
                </div>

                <div className="buttons">
                  <button>See Me</button>
                  <button>Hire Me</button>
                </div>

              </div>

            </div>

            <div className="main__img">
              <img src={Tharindi} alt="Tharindi"/>
            </div>
       
        </div>

      </div>
    )
}
export default Main;