import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const stateUTInfo = [
  { name: "Andhra Pradesh", capital: "Amaravati" },
  { name: "Arunachal Pradesh", capital: "Itanagar" },
  { name: "Assam", capital: "Dispur" },
  { name: "Bihar", capital: "Patna" },
  { name: "Chhattisgarh", capital: "Raipur" },
  { name: "Goa", capital: "Panaji" },
  { name: "Gujarat", capital: "Gandhinagar" },
  { name: "Haryana", capital: "Chandigarh" },
  { name: "Himachal Pradesh", capital: "Shimla" },
  { name: "Jharkhand", capital: "Ranchi" },
  { name: "Karnataka", capital: "Bangalore" },
  { name: "Kerala", capital: "Thiruvananthapuram" },
  { name: "Madhya Pradesh", capital: "Bhopal" },
  { name: "Maharashtra", capital: "Mumbai" },
  { name: "Manipur", capital: "Imphal" },
  { name: "Meghalaya", capital: "Shillong" },
  { name: "Mizoram", capital: "Aizawl" },
  { name: "Nagaland", capital: "Kohima" },
  { name: "Odisha", capital: "Bhubaneshwar" },
  { name: "Punjab", capital: "Chandigarh" },
  { name: "Rajasthan", capital: "Jaipur" },
  { name: "Sikkim", capital: "Gangtok" },
  { name: "Tamil Nadu", capital: "Chennai" },
  { name: "Telangana", capital: "Hyderabad" },
  { name: "Tripura", capital: "Agartala" },
  { name: "Uttar Pradesh", capital: "Lucknow" },
  { name: "Uttarakhand", capital: "Dehradun" },
  { name: "West Bengal", capital: "Kolkata" },
  // Union Territories:
  { name: "Andaman and Nicobar Islands", capital: "Port Blair" },
  { name: "Chandigarh", capital: "Chandigarh" },
  { name: "Dadra and Nagar Haveli and Daman and Diu", capital: "Daman" },
  { name: "Delhi (NCT)", capital: "Delhi" },
  { name: "Jammu and Kashmir", capital: "Srinagar/Jammu" },
  { name: "Ladakh", capital: "Leh" },
  { name: "Lakshadweep", capital: "Kavaratti" },
  { name: "Puducherry", capital: "Puducherry" },
];

const States = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-24 section-padding">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Interactive India Map</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Explore 28 states and 8 union territories of India.
          </p>
          <div className="rounded-2xl p-8 max-w-5xl mx-auto mb-10 bg-cream text-gray-800 shadow-lg shadow-yellow-300/40">
            <p className="text-lg mb-4 text-blue-900 font-semibold">
              Click or tap on a state or union territory for more information (Coming Soon).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {stateUTInfo.map((item) => (
                <div
                  key={item.name}
                  className="bg-white rounded-lg shadow-sm p-4 text-left hover:bg-muted transition"
                >
                  <h2 className="text-xl font-semibold">{item.name}</h2>
                  <p className="text-sm text-gray-700">Capital: {item.capital}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Updated Map Section */}
          <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-lg">
            <iframe
              title="Interactive India Map"
              src="https://www.google.com/maps/d/embed?mid=1iCxH-Ce8UyZBqUT7bw5NgBSiLdanvEk&ehbc=2E312F" 
              width="100%"
              height="480"
              className="border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default States;
