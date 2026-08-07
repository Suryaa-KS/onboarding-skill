# Contributing

- Run `npm run lint` and `npm test` before opening a PR — CI blocks merges on
  either failing.
- The `Task` model's `assignee` field is a required `ObjectId` reference to
  `User`. Do not make it optional without also updating `tasks.service.js`,
  which assumes every task has an assignee.
- `JWT_SECRET` must be identical across all running instances in an environment
  (including docker-compose) — mismatched secrets will silently invalidate every
  existing token rather than throwing an obvious error.
- There is no database migration tool set up yet. Schema changes to existing
  collections must be applied manually against any shared environment.
