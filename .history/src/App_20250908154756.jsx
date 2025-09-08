function App() {
    let count = 0;
    let handleClick = () => {
        count++;
    };
    return (
        <div>
            <h1>React is awesome!</h1>
            <Excerpt />
            <Excerpt />
            <Excerpt />
            <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Dolorum, aspernatur exercitationem recusandae rem possimus id
                maiores eius ipsum, porro beatae, tempora optio? Delectus facere
                excepturi tempore earum unde aliquam molestiae?
            </p>
            <button onClick={handleClick}>Click me!</button>
            <h2>Clicked: {count} times!</h2>
        </div>
    );
}

function Excerpt() {
    return <div>Excerpt</div>;
}

export default App;
