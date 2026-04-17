import logo from '../../assets/logo.svg' 
import './header.css'

function header() {
    return(
        <>
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-around'}}>
            <div>
                <img src={logo} alt="" />
            </div>
            <div style={{display:'flex', justifyContent:'space-between', gap:20, alignItems:'center'}}>
                <a href="">About</a>
                <a href="">IT Services</a>
                <a href="">Portfolio</a>
                <button style={{width:144, height:50, color:'white', backgroundColor:'#E92129', borderRadius:12, border:'none'}}>Contact us</button>
            </div>
        </div>
        </>
    )
}

export default header