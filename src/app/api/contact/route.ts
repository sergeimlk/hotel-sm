import { NextResponse } from 'next/server';

import sanityClient from '@/libs/sanity';

// Validate environment variables
if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || !process.env.NEXT_PUBLIC_SANITY_DATASET) {
    console.error('Missing Sanity environment variables');
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, phone, subject, message } = body;

        // Basic validation
        if (!name?.trim() || !email?.trim() || !subject || !message?.trim()) {
            return NextResponse.json(
                { error: 'Tous les champs requis doivent être remplis' },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: 'Adresse email invalide' },
                { status: 400 }
            );
        }

        // Validate subject
        const validSubjects = ['reclamation', 'service', 'suite-info', 'technical'];
        if (!validSubjects.includes(subject)) {
            return NextResponse.json(
                { error: 'Sujet invalide' },
                { status: 400 }
            );
        }

        // Create contact message in Sanity
        const contactMessage = {
            _type: 'contact',
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: phone?.trim() || null,
            subject,
            message: message.trim(),
            isRead: false,
            isArchived: false,
            createdAt: new Date().toISOString(),
        };

        // Save to Sanity
        const result = await sanityClient.create(contactMessage);

        console.log('Contact message created:', { id: result._id, subject, email });

        return NextResponse.json(
            {
                success: true,
                message: 'Votre message a été envoyé avec succès !',
                data: { id: result._id }
            },
            { status: 201 }
        );

    } catch (error: unknown) {
        console.error('Contact form error:', error);
        const errorMessage = error instanceof Error ? error.message : 'Erreur interne du serveur';
        return NextResponse.json(
            { error: 'Une erreur est survenue. Veuillez réessayer.' },
            { status: 500 }
        );
    }
}

export async function GET() {
    // This could be used for admin functionality to retrieve messages
    // For now, just return a not allowed response
    return NextResponse.json(
        { error: 'Méthode non autorisée' },
        { status: 405 }
    );
}
