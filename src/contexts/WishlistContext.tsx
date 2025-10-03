import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  image: string;
  artisan: string;
  state: string;
  categoryName: string;
  rating: number;
  addedAt: string;
}

interface WishlistState {
  items: WishlistItem[];
  itemCount: number;
}

type WishlistAction =
  | { type: 'ADD_TO_WISHLIST'; payload: WishlistItem }
  | { type: 'REMOVE_FROM_WISHLIST'; payload: string }
  | { type: 'CLEAR_WISHLIST' };

interface WishlistContextType extends WishlistState {
  addToWishlist: (item: Omit<WishlistItem, 'addedAt'>) => void;
  removeFromWishlist: (id: string) => void;
  clearWishlist: () => void;
  isInWishlist: (id: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

const wishlistReducer = (state: WishlistState, action: WishlistAction): WishlistState => {
  switch (action.type) {
    case 'ADD_TO_WISHLIST': {
      const isAlreadyInWishlist = state.items.some(item => item.id === action.payload.id);
      
      if (isAlreadyInWishlist) {
        return state;
      }
      
      const updatedItems = [...state.items, action.payload];
      
      return {
        items: updatedItems,
        itemCount: updatedItems.length
      };
    }
    
    case 'REMOVE_FROM_WISHLIST': {
      const updatedItems = state.items.filter(item => item.id !== action.payload);
      
      return {
        items: updatedItems,
        itemCount: updatedItems.length
      };
    }
    
    case 'CLEAR_WISHLIST':
      return {
        items: [],
        itemCount: 0
      };
    
    default:
      return state;
  }
};

export const WishlistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(wishlistReducer, {
    items: [],
    itemCount: 0
  });

  const addToWishlist = (item: Omit<WishlistItem, 'addedAt'>) => {
    const wishlistItem: WishlistItem = {
      ...item,
      addedAt: new Date().toISOString()
    };
    dispatch({ type: 'ADD_TO_WISHLIST', payload: wishlistItem });
  };

  const removeFromWishlist = (id: string) => {
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: id });
  };

  const clearWishlist = () => {
    dispatch({ type: 'CLEAR_WISHLIST' });
  };

  const isInWishlist = (id: string) => {
    return state.items.some(item => item.id === id);
  };

  return (
    <WishlistContext.Provider
      value={{
        ...state,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
        isInWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};