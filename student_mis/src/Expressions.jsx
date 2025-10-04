import { createRoot } from 'react-dom/client'

function Car() {
    const myobj = {
        name: "Fiat",
        model: "500",
        color: "white"
    };
    const hp = 218 * 1.36;
    kw * 1.36;
    return  (
        <>
        <h1>My car</h1>
        <p>It has {218 * 1.36} horsepower</p>
        <p>It has {hp} horsepower</p>
        <p>It has {kwtoph(218)} horsepower</p>
        <h1>My car is a {myobj.color} {myobj.name} {myobj.model}</h1>
        </>
    );
}

createRoot(document.getElementById('root')).render(
<Car />
);

export default Expressions

