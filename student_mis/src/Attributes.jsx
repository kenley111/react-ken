import { checkRoot, createRoot } from 'react-dom/client'

function Car() {
    const myfunc = () => {
    alert('Hello World');
  };
  const mystyles = {
    color: "red",
    fontSize: "20px",
    backgroundColor: "lightyellow",
  };
    const x = "myclass";
    return (
        <>
        <h1 className="myclass">Hello World</h1>
        <h1 className={x}>Hello World</h1>
        <button onClick={myfunc}>Click me</button>
        <button onClick={myfunc} disabled={true}>Click me</button>
        <button onClick={myfunc} disabled={flase}>Click me</button>
        <h1 style={mystyles}>My car</h1>
        </>
        
    );
}

createRoot(document.getElementById('root')).render(
    <Car />
);

export default Attributes

