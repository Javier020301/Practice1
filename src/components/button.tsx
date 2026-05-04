// Reusable button component that accepts onClick handler and text
function Button(props:any) {
    // Extract onClick handler and text from props
    const {onClick, text} = props;
    return (
        <button onClick={onClick}>{text}</button>
    );
}

export default Button;