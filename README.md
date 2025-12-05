# Bhashini Platform Demo

This project is a high-fidelity "Scrollytelling" web demonstration of the Bhashini AI Pipeline, showcasing the flow from image input to audio output using a production-ready UI.

## Features
- **Scrollytelling Interface**: Fluid animations guide the user through the pipeline steps.
- **Simulated AI Pipeline**: Visualizes Layout Analysis, OCR, Machine Translation, and Text-to-Speech.
- **Visual Code Execution**: Simulated terminal blocks show the "under-the-hood" Python code execution.
- **Modern UI**: Styled with Tailwind CSS, featuring glassmorphism and smooth transitions.

## Tech Stack
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18.17 or later

### Installation
1.  Clone the repository:
    ```bash
    git clone https://github.com/YOUR_USERNAME/website2.git
    cd website2
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running the App
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Customization Guide

### Editing Content
navigate to `app/page.js`. This Single-File Component contains:
- **UI Structure**: Modify `Section` components to change layout.
- **Text**: Edit headings and descriptions directly in the JSX.

### Modifying "AI" Logic
The application uses a simulated service layer `BhashiniService` in `app/page.js`.
To connect real APIs, replace the mock `setTimeout` functions with actual `fetch` calls to your backend:

```javascript
// In app/page.js
const BhashiniService = {
    performOCR: async (imageBlob) => {
         // Replace this mock with real API call
         const response = await fetch('YOUR_API_ENDPOINT', { ... });
         return await response.json();
    },
    // ... other services
};
```

### Changing Assets
- **Logo**: Replace `public/bhashini-logo.jpeg`.
- **Banner**: Replace `public/banner-bg.png`.

## License
[MIT](https://choosealicense.com/licenses/mit/)
