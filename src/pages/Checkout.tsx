import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  CreditCard,
  ArrowLeft,
  Shield,
  Truck,
  CheckCircle,
  MapPin,
  Phone,
  Mail,
  User,
  IndianRupee,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/contexts/CartContext";

interface BillingDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes: string;
}

interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  icon: string;
}

const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "card",
    name: "Credit/Debit Card",
    description: "Visa, Mastercard, RuPay",
    icon: "💳"
  },
  {
    id: "upi",
    name: "UPI Payment",
    description: "GPay, PhonePe, Paytm",
    icon: "📱"
  },
  {
    id: "netbanking",
    name: "Net Banking",
    description: "All major banks supported",
    icon: "🏦"
  },
  {
    id: "cod",
    name: "Cash on Delivery",
    description: "Pay when you receive",
    icon: "💸"
  }
];

const Checkout = () => {
  const navigate = useNavigate();
  const { items, total, itemCount, clearCart } = useCart();
  
  const [billingDetails, setBillingDetails] = useState<BillingDetails>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    notes: ""
  });
  
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [errors, setErrors] = useState<Partial<BillingDetails>>({});

  const shipping = total > 5000 ? 0 : 200;
  const tax = Math.round(total * 0.18); // 18% GST
  const finalTotal = total + shipping + tax;

  const handleInputChange = (field: keyof BillingDetails) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setBillingDetails(prev => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<BillingDetails> = {};

    if (!billingDetails.firstName.trim()) newErrors.firstName = "First name is required";
    if (!billingDetails.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!billingDetails.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billingDetails.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!billingDetails.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(billingDetails.phone.replace(/\s+/g, ''))) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }
    if (!billingDetails.address.trim()) newErrors.address = "Address is required";
    if (!billingDetails.city.trim()) newErrors.city = "City is required";
    if (!billingDetails.state.trim()) newErrors.state = "State is required";
    if (!billingDetails.pincode.trim()) {
      newErrors.pincode = "Pincode is required";
    } else if (!/^\d{6}$/.test(billingDetails.pincode)) {
      newErrors.pincode = "Please enter a valid 6-digit pincode";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setOrderComplete(true);
      clearCart();
    }, 3000);
  };

  if (items.length === 0 && !orderComplete) {
    navigate('/cart');
    return null;
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 to-emerald-50">
        <Navigation />
        
        <main className="pt-24 flex-grow">
          <div className="container mx-auto px-4 md:px-8">
            <div className="max-w-2xl mx-auto text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Placed Successfully!</h1>
              <p className="text-gray-600 mb-8">
                Thank you for your purchase! Your order has been received and is being prepared by our artisans.
              </p>
              
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-8 text-left">
                <h3 className="font-semibold text-gray-900 mb-4">Order Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Order Total:</span>
                    <span className="font-semibold">₹{finalTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment Method:</span>
                    <span>{PAYMENT_METHODS.find(p => p.id === selectedPayment)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estimated Delivery:</span>
                    <span>7-14 business days</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <Button
                  onClick={() => navigate('/marketplace')}
                  className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-8 py-3 mr-4"
                >
                  Continue Shopping
                </Button>
                
                <div className="text-sm text-gray-500">
                  <p>📧 Order confirmation sent to {billingDetails.email}</p>
                  <p>📦 Track your order status in My Orders</p>
                </div>
              </div>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-50 to-amber-50">
      <Navigation />
      
      <main className="pt-24 flex-grow">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center gap-4 mb-8">
            <Button
              variant="ghost"
              onClick={() => navigate('/cart')}
              className="text-orange-600 hover:bg-orange-100"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Cart
            </Button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-[2fr_1fr] gap-8">
              {/* Billing Details */}
              <div className="space-y-8">
                {/* Contact Information */}
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl">
                  <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <User className="w-5 h-5 text-orange-600" />
                    Contact Information
                  </h2>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        value={billingDetails.firstName}
                        onChange={handleInputChange("firstName")}
                        className="mt-1"
                        placeholder="Enter first name"
                      />
                      {errors.firstName && <p className="text-sm text-red-600 mt-1">{errors.firstName}</p>}
                    </div>
                    
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={billingDetails.lastName}
                        onChange={handleInputChange("lastName")}
                        className="mt-1"
                        placeholder="Enter last name"
                      />
                      {errors.lastName && <p className="text-sm text-red-600 mt-1">{errors.lastName}</p>}
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={billingDetails.email}
                        onChange={handleInputChange("email")}
                        className="mt-1"
                        placeholder="name@example.com"
                      />
                      {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email}</p>}
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        value={billingDetails.phone}
                        onChange={handleInputChange("phone")}
                        className="mt-1"
                        placeholder="10-digit mobile number"
                      />
                      {errors.phone && <p className="text-sm text-red-600 mt-1">{errors.phone}</p>}
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl">
                  <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-orange-600" />
                    Shipping Address
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="address">Street Address *</Label>
                      <Textarea
                        id="address"
                        value={billingDetails.address}
                        onChange={handleInputChange("address")}
                        className="mt-1"
                        placeholder="House no., Building, Street, Area"
                        rows={3}
                      />
                      {errors.address && <p className="text-sm text-red-600 mt-1">{errors.address}</p>}
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          value={billingDetails.city}
                          onChange={handleInputChange("city")}
                          className="mt-1"
                          placeholder="City"
                        />
                        {errors.city && <p className="text-sm text-red-600 mt-1">{errors.city}</p>}
                      </div>
                      
                      <div>
                        <Label htmlFor="state">State *</Label>
                        <Input
                          id="state"
                          value={billingDetails.state}
                          onChange={handleInputChange("state")}
                          className="mt-1"
                          placeholder="State"
                        />
                        {errors.state && <p className="text-sm text-red-600 mt-1">{errors.state}</p>}
                      </div>
                      
                      <div>
                        <Label htmlFor="pincode">Pincode *</Label>
                        <Input
                          id="pincode"
                          value={billingDetails.pincode}
                          onChange={handleInputChange("pincode")}
                          className="mt-1"
                          placeholder="6-digit pincode"
                        />
                        {errors.pincode && <p className="text-sm text-red-600 mt-1">{errors.pincode}</p>}
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="notes">Delivery Notes (Optional)</Label>
                      <Textarea
                        id="notes"
                        value={billingDetails.notes}
                        onChange={handleInputChange("notes")}
                        className="mt-1"
                        placeholder="Any special delivery instructions..."
                        rows={2}
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl">
                  <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-orange-600" />
                    Payment Method
                  </h2>
                  
                  <RadioGroup value={selectedPayment} onValueChange={setSelectedPayment}>
                    <div className="space-y-3">
                      {PAYMENT_METHODS.map((method) => (
                        <div key={method.id} className="flex items-center space-x-3 border border-gray-200 rounded-lg p-4 hover:bg-orange-50 transition-colors">
                          <RadioGroupItem value={method.id} id={method.id} />
                          <div className="flex items-center gap-3 flex-grow">
                            <span className="text-2xl">{method.icon}</span>
                            <div>
                              <Label htmlFor={method.id} className="font-medium cursor-pointer">
                                {method.name}
                              </Label>
                              <p className="text-sm text-gray-600">{method.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl h-fit">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                
                {/* Order Items */}
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3 py-3 border-b border-gray-100 last:border-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-grow">
                        <h4 className="font-medium text-gray-900 text-sm">{item.name}</h4>
                        <p className="text-xs text-gray-600">{item.artisan}</p>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-gray-500">Qty: {item.quantity}</span>
                          <span className="text-sm font-semibold">{item.priceLabel}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal ({itemCount} items)</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (GST 18%)</span>
                    <span>₹{tax.toLocaleString()}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>₹{finalTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* Security Features */}
                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex items-center gap-2 text-green-600">
                    <Shield className="w-4 h-4" />
                    <span>256-bit SSL encryption</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-blue-600">
                    <Truck className="w-4 h-4" />
                    <span>7-14 days delivery</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-orange-600">
                    <Clock className="w-4 h-4" />
                    <span>Handcrafted to order</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white py-3 text-lg font-semibold"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Processing Payment...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5 mr-2" />
                      Place Order - ₹{finalTotal.toLocaleString()}
                    </>
                  )}
                </Button>
                
                <p className="text-xs text-gray-500 text-center mt-4">
                  By placing this order, you agree to our Terms & Conditions and Privacy Policy
                </p>
              </div>
            </div>
          </form>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Checkout;