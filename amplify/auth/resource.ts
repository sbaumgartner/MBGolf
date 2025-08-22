import { defineAuth } from '@aws-amplify/backend';

export const auth = defineAuth({
  loginWith: {
    email: true,
  },
  groups: ['Admin', 'PlayGroupAdmin', 'Player'],
  userAttributes: {
    givenName: {
      required: false,
    },
    familyName: {
      required: false,
    },
    'custom:role': {
      dataType: 'String',
      mutable: true,
    },
    'custom:handicap': {
      dataType: 'Number',
      mutable: true,
    },
  },
});