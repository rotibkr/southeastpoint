/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {

        // Link //
        extlinkGold: '#FFF8DE',
        
        extlinkGreen: '#4CAF4F',
        extlinkGreenHover: '#178F1B',

        // Navigation //
        extNavigationlogoTitle: '#E7C13C',
        extNavigationButtonInquiry: '#4CAF4F',
        extNavigationButtonInquiryHover: '#178F1B',
        extNavigationLinkColor: '#E7C13C',

        // Sub Footer //
        extSubFooterTitleLink: '#E7C13C',
      },
    },
  },
  plugins: [require('@tailwindcss/line-clamp')],
}
