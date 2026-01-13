export default ({ env }) => ({
  host: '0.0.0.0',
  port: 1337,
  url: 'http://192.168.0.200:1337',

  app: {
    keys: env.array('APP_KEYS'),
  },

  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});
