import { defineType, defineField, defineArrayMember } from 'sanity'

export default defineType({
  name: 'workout',
  type: 'document',
  title: 'Workout',
  fields: [
    defineField({
      name: 'userId',
      type: 'string',
      title: 'User ID',
      description: 'The Clerk user ID of the person who performed this workout.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date',
      type: 'datetime',
      title: 'Workout Date',
      description: 'The date and time the workout was performed.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'duration',
      type: 'number',
      title: 'Duration (seconds)',
      description: 'Total duration of the workout in seconds.',
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'exercises',
      type: 'array',
      title: 'Exercises',
      description: 'Exercises included in this workout with sets.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'workoutExercise',
          title: 'Workout Exercise',
          fields: [
            defineField({
              name: 'exercise',
              type: 'reference',
              to: [{ type: 'exercise' }],
              title: 'Exercise',
              description: 'The exercise that was performed.',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'sets',
              type: 'array',
              title: 'Sets',
              description: 'Sets performed for this exercise.',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'set',
                  title: 'Sets',
                  fields: [
                    defineField({
                      name: 'reps',
                      type: 'number',
                      title: 'Reps',
                      description: 'Number of repetitions performed.',
                      validation: (Rule) => Rule.min(1),
                    }),
                    defineField({
                      name: 'weight',
                      type: 'number',
                      title: 'Weight',
                      description: 'Weight used for the set (optional).',
                    }),
                    defineField({
                      name: 'weightUnit',
                      type: 'string',
                      title: 'Weight Unit',
                      description: 'Unit of measurement for the weight.',
                      options: {
                        list: [
                          { title: 'Kilograms', value: 'kg' },
                          { title: 'Pounds', value: 'lbs' },
                        ],
                        layout: 'radio',
                      },
                      hidden: ({ parent }) => !parent?.weight,
                    }),
                  ],
                  preview: {
                    select: {
                      title: 'reps',
                      weight: 'weight',
                      unit: 'weightUnit',
                    },
                    prepare({ title, weight, unit }) {
                      let label = title ? `${title} reps` : ''
                      if (weight) label += ` • ${weight}${unit ? ` ${unit}` : ''}`
                      return {
                        title: label || 'Set',
                      }
                    },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: {
              title: 'exercise.name',
              media: 'exercise.image',
              sets: 'sets',
            },
            prepare({ title, media, sets }) {
              const setsCount = sets?.length ? `${sets.length} set(s)` : 'No sets'
              return {
                title: title || 'Unnamed exercise',
                subtitle: setsCount,
                media,
              }
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'date',
      subtitle: 'duration',
      media: 'exercises.0.exercise.image',
    },
    prepare({ title, subtitle, media }) {
      const formattedDate = title ? new Date(title).toLocaleDateString() : 'No date'
      const durationMins = subtitle ? `${Math.round(subtitle / 60)} min` : 'No duration'
      return {
        title: `Workout on ${formattedDate}`,
        subtitle: durationMins,
        media,
      }
    },
  },
})
