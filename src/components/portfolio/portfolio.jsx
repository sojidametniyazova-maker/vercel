import frame from '../../assets/frame3.svg'
import frame2 from '../../assets/frame4.svg'
import frame3 from '../../assets/frame5.svg'

function portfolio() {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 100 }}>
                <div>
                    <h1 style={{ fontSize: '80px' }}>Portfolio</h1>
                    <p style={{ fontSize: '18.51px', color: '#1C1C1C', width: '443.51953125px' }}>Lorem ipsum dolor sit amet consectetur. Nunc viverra faucibus praesent elementum commodo.</p>
                    <button style={{ width: 186, height: 52, borderRadius: 12, backgroundColor: '#E92129', border: 'none', color: 'white' }}>More Portfolio</button>
                </div>

                <div>
                    <img src={frame} alt="" />
                </div>
            </div>

            <div style={{ width: '100%', height: 173, backgroundColor: '#000000', alignItems: 'center', marginTop: 200 }}>
                <img style={{ width: 'auto', display: 'block', margin: 'auto' }} src={frame2} alt="" />
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 248 }}>
                <div>
                    <h1 style={{ fontSize: '80px' }}>Testimonials</h1>
                    <p style={{ fontSize: '18.51px', color: '#1C1C1C', width: '443.51953125px' }}>Lorem ipsum dolor sit amet consectetur. Nunc viverra faucibus praesent elementum commodo.</p>
                    <button style={{ width: 186, height: 52, borderRadius: 12, backgroundColor: '#E92129', border: 'none', color: 'white' }}>Explore more</button>
                </div>

                <div>
                    <img src={frame3} alt="" />
                </div>
            </div>
        </div>
    )
}

export default portfolio