'use client';

import { useState, FormEvent } from 'react';
import toast from 'react-hot-toast';

type ContactFormData = {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
};

const subjects = [
    { value: 'reclamation', label: 'Je souhaite poser une réclamation' },
    { value: 'service', label: 'Je souhaite commander un service supplémentaire' },
    { value: 'suite-info', label: 'Je souhaite en savoir plus sur une suite' },
    { value: 'technical', label: 'J&#39;ai un souci avec cette application' },
];

const Contact = () => {
    const [formData, setFormData] = useState<ContactFormData>({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error('Erreur lors de l\'envoi du message');
            }

            toast.success('Votre message a été envoyé avec succès !');
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
            });
        } catch (error) {
            console.error('Contact form error:', error);
            toast.error('Une erreur est survenue. Veuillez réessayer.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="font-montserrat font-bold text-4xl text-primary mb-6">
                        Contactez l'Hôtel Clair de Lune
                    </h1>
                    <p className="font-opensans text-lg text-forest max-w-2xl mx-auto">
                        Vous avez une question, une réclamation ou souhaitez commander un service supplémentaire ?
                        N'hésitez pas à nous contacter. Notre équipe vous répondra rapidement.
                    </p>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block font-opensans font-medium text-forest mb-2">
                                    Nom complet *
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-opensans"
                                    placeholder="Votre nom complet"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block font-opensans font-medium text-forest mb-2">
                                    Email *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-opensans"
                                    placeholder="votre.email@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="phone" className="block font-opensans font-medium text-forest mb-2">
                                Téléphone (optionnel)
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-opensans"
                                placeholder="01 23 45 67 89"
                            />
                        </div>

                        <div>
                            <label htmlFor="subject" className="block font-opensans font-medium text-forest mb-2">
                                Sujet *
                            </label>
                            <select
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-opensans bg-white"
                            >
                                <option value="">Sélectionnez un sujet</option>
                                {subjects.map((subject) => (
                                    <option key={subject.value} value={subject.value}>
                                        {subject.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label htmlFor="message" className="block font-opensans font-medium text-forest mb-2">
                                Message *
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleInputChange}
                                required
                                rows={6}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-opensans resize-vertical"
                                placeholder="Décrivez votre demande en détail..."
                            />
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-primary hover:bg-secondary text-white px-8 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                            </button>
                        </div>
                    </form>
                </div>

                <div className="mt-12 grid md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="font-montserrat font-bold text-xl text-forest mb-4">
                            Informations de contact
                        </h3>
                        <div className="space-y-3">
                            <p className="font-opensans text-forest">
                                <strong>Email:</strong> contact@hotelclairdelune.fr
                            </p>
                            <p className="font-opensans text-forest">
                                <strong>Téléphone:</strong> 01 23 45 67 89
                            </p>
                            <p className="font-opensans text-forest">
                                <strong>Adresse:</strong> Rue de la Lune, 75001 Paris, France
                            </p>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-montserrat font-bold text-xl text-forest mb-4">
                            Heures d'ouverture
                        </h3>
                        <div className="space-y-2 font-opensans text-forest">
                            <p>Lundi - Vendredi: 9h00 - 18h00</p>
                            <p>Samedi: 10h00 - 16h00</p>
                            <p>Dimanche: Fermé</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
