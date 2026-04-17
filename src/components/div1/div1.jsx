import frame from '../../assets/Frame.svg'
import frame2 from '../../assets/frame2.svg'

function div1() {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', marginTop: 80 }}>
                <div>
                    <h1 style={{
                        background: 'linear-gradient(120.79deg, #242424 3.25%, #E92129 75.17%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: '80px', width: '478.65625px'
                    }}
                    >
                        Bridging the gap between ideas and reality
                    </h1>
                </div>
                <div>
                    <img src={frame} alt="" />
                </div>
            </div >

            <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', marginTop: 80 }}>
                <div>
                    <h1 style={{fontSize:80, textAlign:'left', width:400}}>About Company</h1>
                </div>
                <div>
                    <h2 style={{fontSize:32, width:697, textAlign:'left'}}>Lorem ipsum dolor sit amet consectetur. Vestibulum nascetur vitae sapien</h2>
                    <p style={{width:697, textAlign:'left', fontSize:20, color:'gray'}}>Mattis ornare tincidunt tempus mattis mi vel auctor ipsum venenatis. Tellus nunc scelerisque dictum sagittis euismod urna egestas quam. In ornare nisl leo odio magna.</p>
                    <div>
                        <img src={frame2} alt="" />
                    </div>
                </div>
            </div >
        </div>
    )

}

export default div1