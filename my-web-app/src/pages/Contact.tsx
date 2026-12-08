
function Contact() {
    return (
        <main>
            <h1>Contact</h1>

            <p>Email: Reymark@ctu.edu.ph</p>
            <p>Github: Reymark-Ops</p>

            <form>
                <label>Name</label>
                <input type="text" placeholder="Enter your name" />

                <label>Email</label>
                <input type="email" placeholder="Enter your email" />

                <label>Message</label>
                <textarea rows={4} placeholder="Write your message"></textarea>

                <button type="button">Submit</button>
            </form>
        </main>
    );
}

export default Contact;
