import React from 'react';
import './styles/Contact.scss'; 
import { ArrowBack, Send } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <div className="contact">
      <Link to='/'>
       <ArrowBack className='arrow'/>
      </Link>
      <div className="inputs">
        <h1>Contact Me</h1>
        <input type="text" placeholder='Name'/>
        <input type="text" placeholder='Email'/>
        <input type="text" placeholder='Message' className="message"/>
        <button className="send__btn">
          Send <Send className="send__icon" />
        </button>
      </div>
    </div>
  )
}
export default Contact;
