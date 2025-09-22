export default function Button({mode, Icon}) {
 // Todo: Build this component!
 
 // !!! Important: 
 // Wrap the icon with a <span className="button-icon"> to achieve the target look
 // Also wrap the children prop with a <span>
    return (
    <button className={`${mode}-button`} >
        <span className= {Icon ? "button-icon" : ""}>{Icon}</span></ button>
    )
}
