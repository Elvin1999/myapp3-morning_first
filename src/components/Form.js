import React, { useState } from 'react'

export default function Form() {

    const [message, setMessage] = useState("Hello");
    const [to, setTo] = useState("John");

    const handleSubmit = (e) => {
        e.preventDefault();

        setTimeout(() => {
            alert(`Message ${message}   to ${to}`);
        }, 2000);
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <h1>Current message {message}</h1>
                <h1>Message to {to}</h1>

                <section>
                    <label>
                        To :
                        <select value={to}
                            onChange={(e) => {
                                const value = e.target.value;
                                setTo(value);
                            }}
                        >
                            <option value="Fidan">Fidan</option>
                            <option value="Yusuf">Yusuf</option>
                            <option value="Nergiz">Nergiz</option>
                        </select>
                    </label>
                </section>

                <section>
                    <textarea

                        placeholder='Enter message'
                        value={message}
                        onChange={(e) => {
                            const value = e.target.value;
                            setMessage(value);
                        }}
                    >

                    </textarea>
                </section>

                <section>
                    <button type='submit'>Submit</button>
                </section>
            </form>
        </div>
    )
}
