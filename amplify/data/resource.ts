import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

const schema = a.schema({
  PlayGroup: a
    .model({
      name: a.string().required(),
      description: a.string(),
      adminId: a.string().required(),
      isActive: a.boolean().default(true),
    })
    .authorization((allow) => [
      allow.authenticated(),
    ]),

  Course: a
    .model({
      name: a.string().required(),
      location: a.string().required(),
      par: a.integer().required(),
      yardage: a.integer(),
      rating: a.float(),
      slope: a.integer(),
      playGroupId: a.string().required(),
    })
    .authorization((allow) => [
      allow.authenticated(),
    ]),

  Event: a
    .model({
      name: a.string().required(),
      description: a.string(),
      eventDate: a.datetime().required(),
      courseId: a.string().required(),
      playGroupId: a.string().required(),
      maxParticipants: a.integer().required(),
      registrationDeadline: a.datetime().required(),
      createdById: a.string().required(),
      status: a.enum(['Open', 'Closed', 'Completed', 'Cancelled']),
    })
    .authorization((allow) => [
      allow.authenticated(),
    ]),

  EventRegistration: a
    .model({
      eventId: a.string().required(),
      userId: a.string().required(),
      registrationDate: a.datetime().required(),
      status: a.enum(['Registered', 'Waitlisted', 'Cancelled']),
      score: a.integer(),
      scoreSubmittedAt: a.datetime(),
    })
    .authorization((allow) => [
      allow.authenticated(),
    ]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});