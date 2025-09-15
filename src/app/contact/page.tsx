"use client";

import { useState } from 'react';
import { Mail, MapPin, Github, Send, Clock } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

   const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        });

        if (response.ok) {
            setSubmitStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setSubmitStatus(''), 5000);
        } else {
            setSubmitStatus('error');
        }
    } catch {
        // Error handling - set error status regardless of specific error type
        setSubmitStatus('error');
    } finally {
        setIsSubmitting(false);
    }
};

    const contactMethods = [
        {
            id: 1,
            name: "Email",
            description: "Drop me a line anytime",
            value: "ahmadfaiz500@gmail.com",
            link: "mailto:ahmadfaiz500@gmail.com",
            icon: Mail,
            color: "from-blue-500 to-blue-600"
        },
        {
            id: 2,
            name: "Location",
            description: "Based in India, available globally",
            value: "Bengaluru, Karnataka",
            link: "#",
            icon: MapPin,
            color: "from-purple-500 to-purple-600"
        },
        {
            id: 3,
            name: "GitHub",
            description: "Check out my code",
            value: "",
            link: "https://github.com/FaisalAhmeddd/",
            icon: Github,
            color: "from-gray-700 to-gray-800"
        },
        {
            id: 4,
            name: "Availability",
            description: "Usually respond within 24 hours",
            value: "Mon - Fri, 9 AM - 6 PM IST",
            link: "#",
            icon: Clock,
            color: "from-green-500 to-green-600"
        }
    ];

    return (
        <>
            <div className="bg-white text-black">
                <div className="main-container py-28">
                    <h2 className="text-6xl lg:text-[8vw] font-heading font-bold leading-[1] tracking-tight text-center">Contact</h2>
                    
                    {/* Contact Methods Grid */}
                    <div className="grid md:grid-cols-2 gap-8 mt-16">
                        {contactMethods.map((contact) => (
                            <a
                                href={contact.link}
                                key={contact.id}
                                className="overflow-hidden flex flex-col group"
                                target={contact.name === "GitHub" ? "_blank" : "_self"}
                                rel={contact.name === "GitHub" ? "noopener noreferrer" : ""}
                            >
                               <div className="overflow-hidden group rounded-2xl h-64 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative">
                                 <div className={`w-24 h-24 bg-gradient-to-r ${contact.color} rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                                   <contact.icon className="w-12 h-12 text-white" />
                                 </div>
                                 <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300"></div>
                               </div>
                               <div className="mt-4">
                                   <span className="uppercase leading-[1.4] lg:text-2xl font-heading block">{contact.name}</span>
                                   <p className="text-gray-600 mt-1">{contact.description}</p>
                                   <p className="text-sm mt-2 font-mono text-gray-800">{contact.value}</p>
                               </div>
                            </a>
                        ))}
                    </div>
                    
                    {/* Contact Form Section */}
                    <div className="mt-20 max-w-2xl mx-auto">
                        <h3 className="text-3xl lg:text-4xl font-heading font-bold text-center mb-8">Send a Message</h3>
                        
                        {/* Status Messages */}
                        {submitStatus === 'success' && (
                            <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <div className="ml-3">
                                        <h3 className="text-sm font-medium text-green-800">Message sent successfully!</h3>
                                        <p className="text-sm text-green-700 mt-1">
                                            Thank you for reaching out. I&apos;ll get back to you within 24 hours.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                        
                        {submitStatus === 'error' && (
                            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <div className="ml-3">
                                        <h3 className="text-sm font-medium text-red-800">Something went wrong</h3>
                                        <p className="text-sm text-red-700 mt-1">
                                            Please try again or contact me directly at ahmadfaiz500@gmail.com
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <input 
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Your Name" 
                                        required
                                        disabled={isSubmitting}
                                        className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-black transition-colors disabled:opacity-50"
                                    />
                                </div>
                                <div>
                                    <input 
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Your Email" 
                                        required
                                        disabled={isSubmitting}
                                        className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-black transition-colors disabled:opacity-50"
                                    />
                                </div>
                            </div>
                            <div>
                                <input 
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Subject" 
                                    required
                                    disabled={isSubmitting}
                                    className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-black transition-colors disabled:opacity-50"
                                />
                            </div>
                            <div>
                                <textarea 
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Your Message" 
                                    rows={6}
                                    required
                                    disabled={isSubmitting}
                                    className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-black transition-colors resize-none disabled:opacity-50"
                                ></textarea>
                            </div>
                            <div className="text-center">
                                <button 
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="bg-black text-white px-8 py-4 rounded-lg font-heading uppercase tracking-wide hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            Send Message
                                            <Send className="w-5 h-5" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                    
                    {/* Additional Info */}
                    <div className="mt-16 text-center max-w-2xl mx-auto">
                        <p className="text-gray-600 text-lg">
                            I&apos;m always excited to work on new projects and collaborate with amazing people. 
                            Whether you have a specific project in mind or just want to say hello, feel free to reach out!
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}