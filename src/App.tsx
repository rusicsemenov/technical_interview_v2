import { useState } from 'react';
import { SlBasket } from 'react-icons/sl';
import { Users } from './components/Users';
import { Cars } from './components/Cars';
import { ColorSchemeSwitcher } from './components/ColorSchemeSwitcher';

function App() {
    const [c, setC] = useState(0);

    const addNumber = () => {
        /**
         * This is a simulation of working with the backend
         * our backend can get a response from 0 - 2s
         * the response will contain only success status
         */
        setTimeout(() => setC(c + 1), Math.random() * 2000);
    };

    return (
        <div className="App">
            <header>
                <h1>
                    You should find all issues in the project it hase more then <strong>30</strong>{' '}
                    issues
                </h1>
                <div className="header--controls">
                    <div className="basket--wrapper">
                        <SlBasket />
                        <span className="basket">{c}</span>
                    </div>
                    <ColorSchemeSwitcher />
                </div>
            </header>
            <section>
                <h2>Part 1</h2>
                <h4>Basket</h4>
                <blockquote>
                    This is a simple basket. When you click the "Add value" button, a request is
                    sent to the server, and after a while the value should be added to the basket.
                    But there are some problems here. You need to find and fix them all.
                </blockquote>
                <button onClick={addNumber}>Add value</button>
                <button onClick={() => setC(c - 1)}>Remove value</button>
            </section>
            <hr />
            <Users />
            <hr />
            <Cars />
            <footer>Items in the basket: {c}</footer>
        </div>
    );
}

export default App;
