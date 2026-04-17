function book() {
    return (
        <div style={{ marginTop: 135 }}>
            <div style={{ width: '100%', height: 484, backgroundColor: '#191919', display:'flex', alignItems:'center', justifyContent:'space-around'}}>
                <div>
                    <h2 style={{color:'gray'}}>Testimonials______</h2>
                    <h1 style={{fontSize:80, color:'white', width:578}}>Book a meeting with us</h1>
                    <p style={{width:559, color:'gray', fontSize:'20px'}}>Mattis ornare tincidunt tempus mattis mi vel auctor ipsum venenatis. Tellus nunc scelerisque dictum sagittis euismod urna egestas quam. In ornare nisl leo odio magna.</p>
                </div>

                <div style={{display:'flex', flexDirection:'column'}}>
                    <input style={{ width: 477, height: 42, border: '1px white solid', background: 'transparent' }} type="text" placeholder="Name" />
                    <input style={{ width: 477, height: 42, border: '1px white solid', background: 'transparent' }} type="email" placeholder="Email" />
                    <input style={{ width: 477, height: 42, border: '1px white solid', background: 'transparent' }} type="number" placeholder="Phone (Optional)" />
                    <input style={{ width: 477, height: 110, border: '1px white solid', background: 'transparent' }} type="text" placeholder="Tall us about the project you are working on (Optional)" />
                    <button style={{ width: 113, height: 52, backgroundColor: '#E92129', border: 'none', color: 'white', margin:'auto'}}>Submit</button>
                </div>
            </div>
        </div>
    )
}

export default book