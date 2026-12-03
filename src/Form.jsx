import React, { useState } from "react";

function Form() {
    const [submitted, setSubmitted] = useState(false); // Track form submission

    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);

        formData.append("access_key", "05f79ee9-31b2-4abf-a4f4-8f549cc0dd1e");

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: json,
        }).then((res) => res.json());

        if (res.success) {
            console.log("Success", res);
            setSubmitted(true); // Show thank you message
        }
    };

    const inputClass =
        "w-full px-4 py-3 bg-zinc-950/60 border border-white/10 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500/60 transition";

    return (
        <div className="w-full">
            {submitted ? (
                // Thank You Message
                <div className="text-center p-8 bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl">
                    <h2 className="text-2xl font-semibold text-white">Thank you!</h2>
                    <p className="text-white/90 mt-2">
                        Your message has been received. I'll get back to you soon!
                    </p>
                </div>
            ) : (
                // Contact Form
                <form onSubmit={onSubmit} className="space-y-4">
                    <input
                        type="text"
                        name="name"
                        className={inputClass}
                        placeholder="Your Name"
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        className={inputClass}
                        placeholder="Your Email"
                        required
                    />
                    <textarea
                        name="message"
                        rows={5}
                        className={`${inputClass} resize-none`}
                        placeholder="Your Message"
                        required
                    ></textarea>
                    <button
                        type="submit"
                        className="w-full px-8 py-3.5 bg-gradient-to-r from-blue-500 to-green-500 rounded-full text-white font-semibold shadow-lg shadow-blue-500/20 hover:opacity-90 transition-opacity"
                    >
                        Send Message
                    </button>
                </form>
            )}
        </div>
    );
}

export default Form;
