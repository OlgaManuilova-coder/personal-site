// Routes expected in each build. Public: only approved content; preview adds draft and review items.
export const publicRoutes = ['', 'about/', 'frameworks/', 'frameworks/agentic-qa/', 'frameworks/agentic-sdlc/', 'frameworks/assured-autonomy/', 'resources/', 'work-with-me/'];
export const hiddenInPublic = ['academy/', 'insights/', 'privacy/', 'terms/', 'insights/assured-autonomy-launch/'];
export const widths = [320, 375, 390, 768, 1024, 1440, 1920];
export const base = (process.env.BASE_PATH ?? '/olga-manuilova').replace(/\/$/, '');
