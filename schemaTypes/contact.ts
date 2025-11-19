import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'contact',
    title: 'Messages de Contact',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Nom complet',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'email',
            title: 'Email',
            type: 'string',
            validation: (Rule) => Rule.required().email(),
        }),
        defineField({
            name: 'phone',
            title: 'Téléphone',
            type: 'string',
        }),
        defineField({
            name: 'subject',
            title: 'Sujet',
            type: 'string',
            options: {
                list: [
                    { title: 'Réclamation', value: 'reclamation' },
                    { title: 'Service supplémentaire', value: 'service' },
                    { title: 'Information suite', value: 'suite-info' },
                    { title: 'Problème technique', value: 'technical' },
                ],
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'message',
            title: 'Message',
            type: 'text',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'isRead',
            title: 'Lu',
            type: 'boolean',
            initialValue: false,
        }),
        defineField({
            name: 'isArchived',
            title: 'Archivé',
            type: 'boolean',
            initialValue: false,
        }),
        defineField({
            name: 'createdAt',
            title: 'Créé le',
            type: 'datetime',
            initialValue: () => new Date().toISOString(),
        }),
    ],
    preview: {
        select: {
            title: 'subject',
            subtitle: 'name',
            email: 'email',
        },
        prepare(selection: any) {
            const { title, subtitle, email } = selection;
            const subtitles: string[] = [];

            if (subtitle) subtitles.push(`De: ${subtitle}`);
            if (email) subtitles.push(`Email: ${email}`);

            return {
                title: getSubjectLabel(title),
                subtitle: subtitles.join(' | '),
            };
        },
    },
});

function getSubjectLabel(value: string): string {
    const labels: { [key: string]: string } = {
        reclamation: '📞 Réclamation',
        service: '🛎️ Service supplémentaire',
        'suite-info': '🏨 Information suite',
        technical: '💻 Problème technique',
    };
    return labels[value] || value;
}
