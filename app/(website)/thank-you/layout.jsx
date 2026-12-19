// Server component: client pages can't export metadata, so it lives here.
export const metadata = {
  title: "Thank You | We Will Connect With You Shortly",
  description: "Your enquiry has been received. Our team will contact you shortly.",
  // Keep this confirmation page out of search results
  robots: { index: false, follow: false },
};

export default function ThankYouLayout({ children }) {
  return children;
}