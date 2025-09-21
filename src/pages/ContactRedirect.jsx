import { useEffect } from "react";

export default function ContactRedirect() {
  useEffect(() => {
    // Redirect to WhatsApp link
    window.location.href = "https://api.whatsapp.com/send/?phone=9942133655&text=Hi+Sir%2C+I+want+to+learn+new+concepts+from+you.+May+I+know+what+courses+you+offer%3F&type=phone_number&app_absent=0";
  }, []);

  return (
    <div className="flex items-center justify-center h-screen">
      <p className="text-xl font-semibold text-gray-700">
        Redirecting you to WhatsApp...
      </p>
    </div>
  );
}
