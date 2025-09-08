function App() {
    return (
        <div>
            <Excerpt
                title='React Awesome'
                body='I enjoy developing with React'
            />
            <Excerpt title='HTML rocks!' body='The real web is markup' />
            <Excerpt
                title='CSS rules them all'
                body="It's all about how it looks!"
            />
        </div>
    );
}

function Excerpt({ title, body }) {
    return (
        <div>
            <h1>{title}</h1>
            <p>{body}</p>
            <button onClick={console.log("Clicked!")}>Click me!</button>
        </div>
    );
}

export default App;
