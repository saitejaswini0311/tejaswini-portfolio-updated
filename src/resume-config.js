/**
 * RESUME UPDATES
 * Default: the bundled /resume.pdf, which changes only when you replace it and redeploy.
 * To keep the portfolio resume automatically current WITHOUT redeploying, set
 * RESUME_URL to a stable PUBLIC HTTPS URL whose PDF contents you can replace.
 * For example, a publicly shared PDF URL hosted at a fixed address you control.
 * Updating the PDF at that same address then updates View/Download Resume.
 * Note: changing the PDF does NOT automatically rewrite the visible portfolio
 * sections (Projects, Skills, Experience). Edit src/data.js for those.
 */
export const RESUME_URL = '/resume.pdf';
