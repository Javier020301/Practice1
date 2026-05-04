// Input component that handles text input with controlled value
function InputValue(props:any) {
    // Extract value and onChange handler from props
    const {value, onChange} = props;
  return (
    <>
        <div>
        {/* Controlled input that updates value on change */}
        <input 
            type="text" 
            value={value} 
            onChange={(e) => onChange(e.target.value)}
        />
        </div>
    </>
  );
}

export default InputValue;