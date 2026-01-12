export default function Dialog({color, onClose, children}){
    return(

<>
<div style={{backgroundColor: color, padding: '20px', borderRadius: '5px'}}>
{children}
</div>
</>
    )
}