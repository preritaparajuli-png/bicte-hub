# BICTE Portal

An interactive, information-dense, and highly accessible portal for the **Bachelor of Information Communication Technology Education (BICTE)** program under Tribhuvan University, Nepal.

## Run Locally

**Prerequisites:** Node.js (v18+) and pnpm (v8+)

1. Clone or download this project.
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Set the `GEMINI_API_KEY` in `.env.local` to your Gemini API key (if needed).
4. Run the app:
   ```bash
   pnpm dev
   ```

## Scripts

- `pnpm dev`: Runs the development server
- `pnpm build`: Builds the application for production
- `pnpm preview`: Locally previews the production build
- `pnpm clean`: Cleans build outputs
- `pnpm lint`: Runs TypeScript type check
