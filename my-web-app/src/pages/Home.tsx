import { Link } from "react-router-dom";
function Home (){
    return (
        <main>
                <p>Hello, I am</p>
                <h1>Reymark Bataluna</h1>
                <h2>3rd Year BSIT Student</h2>

                <p>
                    I study programming. I love doing programming things, 
                    problem solving.
                </p>
                <Link to = "/projects">View My Recent Projects</Link>
        </main>
    );

}

export default Home;