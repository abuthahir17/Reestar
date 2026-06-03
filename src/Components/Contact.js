function Contact(){
    return(
        <div class="Contact">
            <h2>Contact Us</h2>
            <table>
                <tr>
                    <td>Name: </td>
                    <td><input type="text" placeholder="Name" /></td>
                </tr>
                <tr>
                    <td>Age: </td>
                    <td><input type="number" placeholder="Age" /></td>
                </tr>
                <tr>
                    <td>Email: </td>
                    <td><input type="text" placeholder="Email" /></td>
                </tr>
            </table>
            <button class="send">Send</button>
        </div>
    )
}

export default Contact