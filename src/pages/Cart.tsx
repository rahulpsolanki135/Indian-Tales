import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  CreditCard,
  Truck,
  Shield,
  Heart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";

const Cart = () => {
  const navigate = useNavigate();
  const { items, total, itemCount, removeFromCart, updateQuantity, clearCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();
  const [isProcessing, setIsProcessing] = useState(false);

  const shipping = total > 5000 ? 0 : 200;
  const tax = Math.round(total * 0.18); // 18% GST
  const finalTotal = total + shipping + tax;

  const handleMoveToWishlist = (item: any) => {
    addToWishlist({
      id: item.id,
      name: item.name,
      price: item.price,
      priceLabel: item.priceLabel,
      image: item.image,
      artisan: item.artisan,
      state: item.state,
      categoryName: item.categoryName || "Handcrafted",
      rating: 4.8
    });
    removeFromCart(item.id);
  };

  const handleCheckout = () => {
    setIsProcessing(true);
    // Simulate processing time
    setTimeout(() => {
      setIsProcessing(false);
      navigate('/checkout');
    }, 1500);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-50 to-amber-50">
        <Navigation />
        
        <main className="pt-24 flex-grow">
          <div className="container mx-auto px-4 md:px-8">
            <div className="max-w-2xl mx-auto text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-12 h-12 text-gray-400" />
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
              <p className="text-gray-600 mb-8">
                Looks like you haven't added any beautiful handcrafted items to your cart yet.
              </p>
              
              <div className="space-y-4">
                <Button
                  onClick={() => navigate('/marketplace')}
                  className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-8 py-3"
                >
                  Continue Shopping
                </Button>
                
                <div className="text-sm text-gray-500">
                  <p>✨ Free shipping on orders above ₹5,000</p>
                  <p>🎁 First-time buyers get 10% off</p>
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
              onClick={() => navigate('/marketplace')}
              className="text-orange-600 hover:bg-orange-100"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Button>
          </div>

          <div className="grid lg:grid-cols-[2fr_1fr] gap-8">
            {/* Cart Items */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Shopping Cart ({itemCount} {itemCount === 1 ? 'item' : 'items'})
                </h1>
                <Button
                  variant="outline"
                  onClick={clearCart}
                  className="text-red-600 border-red-200 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear All
                </Button>
              </div>

              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-grow">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                            <p className="text-sm text-gray-600">{item.artisan} • {item.state}</p>
                          </div>
                          <Button
                            variant="ghost"
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-600 hover:bg-red-50 h-8 w-8 p-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center border border-gray-200 rounded-lg">
                              <Button
                                variant="ghost"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="h-8 w-8 p-0 text-orange-600 hover:bg-orange-50"
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <span className="px-3 py-1 text-sm font-semibold text-gray-900 min-w-[3rem] text-center">
                                {item.quantity}
                              </span>
                              <Button
                                variant="ghost"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="h-8 w-8 p-0 text-orange-600 hover:bg-orange-50"
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                            
                            {!isInWishlist(item.id) && (
                              <Button
                                variant="outline"
                                onClick={() => handleMoveToWishlist(item)}
                                className="text-rose-600 border-rose-200 hover:bg-rose-50 h-8 px-3 text-sm"
                              >
                                <Heart className="w-3 h-3 mr-1" />
                                Move to Wishlist
                              </Button>
                            )}
                          </div>
                          
                          <div className="text-right">
                            <p className="text-lg font-bold text-gray-900">{item.priceLabel}</p>
                            {item.quantity > 1 && (
                              <p className="text-sm text-gray-500">
                                ₹{item.price} each
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl h-fit">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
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

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <Shield className="w-4 h-4" />
                  <span>Secure checkout guaranteed</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-blue-600">
                  <Truck className="w-4 h-4" />
                  <span>{shipping === 0 ? 'Free shipping included' : 'Fast delivery available'}</span>
                </div>
              </div>

              <Button
                onClick={handleCheckout}
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white py-3 text-lg font-semibold"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                {isProcessing ? 'Processing...' : 'Proceed to Checkout'}
              </Button>
              
              <div className="text-center mt-4">
                <p className="text-xs text-gray-500">
                  By proceeding, you agree to our Terms & Conditions
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Cart;