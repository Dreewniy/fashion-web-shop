import './footer.css'
import delivery from '../assets/icons/delivery.png'
import payment from '../assets/icons/payment.png'
import verified from '../assets/icons/verified.png'
import iconReturn from '../assets/icons/iconReturn.png'


function Footer(){
    return(
        <>
        <section className="all_footer">
    <div className="all-items">

        <div className="footer-item">
            <img src={delivery} alt="delivery" />
            <h3>FAST DELIVERY</h3>
            <p>Quick & safe delivery</p>
        </div>

        <div className="footer-item">
            <img src={payment} alt="payment" />
            <h3>EASY RETURNS</h3>
            <p>Within 15 days</p>
        </div>

        <div className="footer-item">
            <img src={verified} alt="verified" />
            <h3>QUALITY ASSURED</h3>
            <p>Best fashion, best quality</p>
        </div>

        <div className="footer-item">
            <img src={iconReturn} alt="return" />
            <h3>SECURE 100%</h3>
            <p>Secure checkout</p>
        </div>

    </div>
</section>
        </>
    )
}

export default Footer;