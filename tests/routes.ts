// Routes. The preview build holds every template and is where layout, journeys and accessibility are tested.
// The public build holds only approved content; while nothing is approved it is a neutral holding page.
export const base = (process.env.BASE_PATH ?? '/olga-manuilova').replace(/\/$/, '');
export const previewRoutes = [
  '', 'about/', 'career/', 'career/freedom/', 'career/virto/', 'career/arkadium/', 'career/ocrv/', 'career/ifc-honest-word/',
  'career/deutsche-bank/', 'career/ruru/', 'career/grape-city/', 'career/lime-trading/', 'ai-native-banking/',
  'frameworks/', 'frameworks/agentic-qa/', 'frameworks/agentic-sdlc/', 'frameworks/assured-autonomy/',
  'my-journey/', 'books/', 'insights/', 'insights/assured-autonomy-launch/', 'insights/agentic-sdlc-in-two-minutes/',
  'resources/', 'academy/', 'work-with-me/', 'privacy/', 'terms/',
];
export const keyRoutes = ['', 'about/', 'career/', 'career/freedom/', 'ai-native-banking/', 'frameworks/assured-autonomy/', 'my-journey/', 'books/', 'work-with-me/'];
export const widths = [320, 375, 390, 768, 1024, 1440, 1920];
