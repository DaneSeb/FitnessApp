import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'exercise',
  type: 'document',
  title: 'Exercise',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      title: 'Exercise Name',
      description: 'The title of the exercise.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
      title: 'Description',
      rows: 4,
      description: 'A short explanation of how the exercise is performed.',
    }),
    defineField({
      name: 'difficulty',
      type: 'string',
      title: 'Difficulty Level',
      description: 'The level of difficulty for the exercise.',
      options: {
        list: [
          { title: 'Beginner', value: 'beginner' },
          { title: 'Intermediate', value: 'intermediate' },
          { title: 'Advanced', value: 'advanced' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      type: 'image',
      title: 'Exercise Image',
      description: 'An image demonstrating the exercise.',
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
          description: 'Alternative text for screen readers and SEO.',
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'videoUrl',
      type: 'url',
      title: 'Video URL',
      description: 'A link to a video demonstration of the exercise.',
    }),
    defineField({
      name: 'isActive',
      type: 'boolean',
      title: 'Is Active',
      description: 'Indicates whether this exercise should be shown in the application.',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
        title: 'name',
        subtitle: 'difficulty',
        media: 'image'
    }
  }
})
