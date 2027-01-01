import { StrictMode } from 'react'

const Button = (props) => {
  return (
    <StrictMode>
    <div>
      <button>Add{props.value}</button>
    </div>
    </StrictMode>
  )
}

export default Button;
