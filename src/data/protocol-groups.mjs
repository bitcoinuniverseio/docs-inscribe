/** How the "What works today" page sorts the workspaces. Shared by the page and its text version. */
export const GROUPS = {
  on: (w) => w.production === 'core' || (w.production === 'enabled' && !w.gated),
  switched: (w) => w.production === 'enabled' && w.gated,
  unfinished: (w) => w.production === 'incomplete',
  viewOnly: (w) => w.production === 'not-implemented',
}
