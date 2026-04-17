import logo from '../../assets/frame7.svg'
import phone from '../../assets/phone.svg'
import fayl from '../../assets/fayl.svg'
import local from '../../assets/local.svg'

function final() {
    return (
        <div style={{ marginTop: 135 }}>
            <img style={{ zIndex: '2', position: 'absolute', bottom: 440 }} src={logo} alt="" />
            <div style={{ width: '100%', height: '528.1500244140625px', backgroundColor: '#000000', zIndex: '1', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-around', position: 'absolute', top: 200, left:100, gap: 200 }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <h3 style={{ color: 'white' }}><img src={phone} alt="" /> +92 300 1234567 </h3>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <a href='info@nixxsol.com' style={{ color: 'white' }}><img src={fayl} alt="" /> info@nixxsol.com</a>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', width: 435.51416015625 }}>
                            <p style={{ color: 'white' }}><img src={local} alt="" />Lorem ipsum dolor sit amet consectetur. Dui libero lectus pulvinar mattis a.</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', flexDirection: 'column', width: '641.5499877929688px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', width: 641.5499877929688 }}>
                            <a style={{ color: 'white' }} href=""><p>About</p></a>
                            <a style={{ color: 'white' }} href=""><p>Services</p></a>
                            <a style={{ color: 'white' }} href=""><p>Portfolio</p></a>
                            <a style={{ color: 'white' }} href=""><p>Contact us</p></a>
                        </div>
                        <h1 style={{ color: 'white', fontSize: '31.5px', textAlign: 'left', width: '100%' }}>Stay in Conection</h1>
                        <div style={{ position: 'relative', width: '641.5499877929688px' }}>
                            <input style={{ width: 640.5, height: 60.79999923706055, backgroundColor: '#272727', borderRadius: '5.25px', zIndex: 1 }} type="email" placeholder='  Email Address' />
                            <button style={{ width: 151, height: 44, backgroundColor: '#E92129', border: 'none', color: 'white', margin: 'auto', borderRadius: 4.2, zIndex: 5, position: 'absolute', right: 1, bottom: 15 }}>Contact Us</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default final