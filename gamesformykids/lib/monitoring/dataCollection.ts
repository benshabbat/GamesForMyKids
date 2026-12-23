/**
 * What Sentry may collect about a visitor: next to nothing, since most of them are children.
 * From version 11 the SDK's own default is the opposite — IP address, cookies, request bodies
 * and the variables of every stack frame — so each of these is switched off by name.
 */
export const SENTRY_DATA_COLLECTION = {
  userInfo: false,
  cookies: false,
  // The browser's name and version, to reproduce an error.
  httpHeaders: { request: { allow: ['user-agent'] }, response: false },
  httpBodies: [],
  urlQueryParams: false,
  graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false },
  mcp: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
  stackFrameVariables: false,
};
