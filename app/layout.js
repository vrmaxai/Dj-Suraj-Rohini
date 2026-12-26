/* =====================================================================
   ROOT LAYOUT — DJ Suraj Rohini (Sector 24, Rohini, North West Delhi)
   Wedding & Baraat DJ · Pickup DJ · High-Bass Sound · Event Lighting
   ===================================================================== */

export const metadata = {
  title: "DJ Suraj Rohini | AI Review Generator",
  description:
    "Share your experience with DJ Suraj Rohini at House No. B-115, B-116, near Shiv Mandir, JJ Colony, Sector 24, Rohini, Delhi 110085 — wedding & baraat DJ, Pickup DJ setup, high-bass live sound, wedding & event lighting, special effects, projector screens, birthday/private parties, corporate & touring DJ and school/kids events.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: "#f8f1ea",
        }}
      >
        {children}
      </body>
    </html>
  );
}
