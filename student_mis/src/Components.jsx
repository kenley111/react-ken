import { createRoot } from 'react-dom/client'

function Car(props) {
  return (
    <>
    <h2>Hi, I am a Car!</h2>
    <h2>I am a {props.color} Car!</h2>


    </>

  );
}
function Garage() {
  return (
    <>
      <h1>Who lives in my Garage?</h1>
      <Car brand="Ford" />
      <Car brand="BMW"/>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Car />
);

export default Components