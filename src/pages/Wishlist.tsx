import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Heart,
  ShoppingCart,
  Trash2,
  ArrowLeft,
  Star,
  MapPin,
  Clock,
  IndianRupee
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useWishlist } from "@/contexts/WishlistContext";
import { useCart } from "@/contexts/CartContext";

const Wishlist = () => {
  const navigate = useNavigate();
  const { items, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart, isInCart } = useCart();

  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      priceLabel: item.priceLabel,
      image: item.image,
      artisan: item.artisan,
      state: item.state
    });
  };

  const handleMoveToCart = (item: any) => {
    handleAddToCart(item);
    removeFromWishlist(item.id);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-50 to-amber-50">
        <Navigation />
        
        <main className="pt-24 flex-grow">
          <div className="container mx-auto px-4 md:px-8">
            <div className="max-w-2xl mx-auto text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-rose-100 rounded-full flex items-center justify-center">
                <Heart className="w-12 h-12 text-rose-400" />
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Wishlist is Empty</h1>
              <p className="text-gray-600 mb-8">
                Save your favorite handcrafted treasures here and they'll be waiting for you when you're ready to purchase.
              </p>
              
              <div className="space-y-4">
                <Button
                  onClick={() => navigate('/marketplace')}
                  className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-8 py-3"
                >
                  Discover Crafts
                </Button>
                
                <div className="text-sm text-gray-500">
                  <p>💝 Items in your wishlist are saved across devices</p>
                  <p>🔔 Get notified when wishlist items go on sale</p>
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

          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  My Wishlist ({items.length} {items.length === 1 ? 'item' : 'items'})
                </h1>
                <p className="text-gray-600">
                  Your saved collection of beautiful handcrafted treasures
                </p>
              </div>
              
              {items.length > 0 && (
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="text-orange-600 border-orange-200 hover:bg-orange-50"
                    onClick={() => {
                      items.forEach(item => handleAddToCart(item));
                      clearWishlist();
                    }}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add All to Cart
                  </Button>
                  <Button
                    variant="outline"
                    onClick={clearWishlist}
                    className="text-red-600 border-red-200 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear All
                  </Button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {items.map((item) => (
                <div key={item.id} className="border border-rose-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all bg-white">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <Button
                      variant="ghost"
                      onClick={() => removeFromWishlist(item.id)}
                      className="absolute top-3 right-3 rounded-full bg-white/90 hover:bg-white text-rose-500 h-8 w-8 p-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">{item.artisan}</p>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-yellow-600">
                        <Star className="w-4 h-4 fill-current" />
                        {item.rating.toFixed(1)}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="inline-flex items-center gap-1 text-orange-600 font-semibold">
                        <IndianRupee className="w-4 h-4" />
                        {item.priceLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-gray-500">
                        <MapPin className="w-4 h-4" />
                        {item.state}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="text-xs text-gray-600">
                        {item.categoryName}
                      </Badge>
                      <Badge variant="outline" className="text-xs text-rose-600">
                        Saved {new Date(item.addedAt).toLocaleDateString()}
                      </Badge>
                    </div>

                    <div className="flex gap-2">
                      {isInCart(item.id) ? (
                        <Button
                          variant="outline"
                          className="flex-1 border-green-200 text-green-600 bg-green-50"
                          disabled
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          In Cart
                        </Button>
                      ) : (
                        <Button
                          onClick={() => handleAddToCart(item)}
                          className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600"
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Add to Cart
                        </Button>
                      )}
                      
                      <Button
                        variant="outline"
                        onClick={() => handleMoveToCart(item)}
                        className="border-orange-200 text-orange-600 hover:bg-orange-50"
                      >
                        Move to Cart
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Wishlist;