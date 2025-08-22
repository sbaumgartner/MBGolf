import { defineStorage } from '@aws-amplify/backend';

export const storage = defineStorage({
  name: 'mbgolfersStorage',
  access: (allow) => ({
    'course-images/*': [
      allow.authenticated.to(['read']),
      allow.groups(['Admin', 'PlayGroupAdmin']).to(['read', 'write', 'delete']),
    ],
    'user-avatars/*': [
      allow.authenticated.to(['read']),
      allow.entity('identity').to(['read', 'write', 'delete']),
    ],
  }),
});