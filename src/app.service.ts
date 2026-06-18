import { Injectable } from '@nestjs/common';

// Premium look ke liye interface define kar dete hain
export interface MenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string; // Image URL property
}

export interface Order {
  id: number;
  items: MenuItem[];
  total: number;
  createdAt: Date;
}

@Injectable()
export class AppService {
  // Added high-quality premium food images and descriptions
  private menu: MenuItem[] = [
    { 
      id: 1, 
      name: 'Veg Burger', 
      price: 99,
      description: 'Crispy veg patty topped with fresh lettuce, crunchy onions, and premium mayo.',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop'
    },
    { 
      id: 2, 
      name: 'Chicken Burger', 
      price: 149,
      description: 'Juicy grilled chicken breast layered with melted cheese, gherkins, and smoked bbq sauce.',
      image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?q=80&w=600&auto=format&fit=crop'
    },
    { 
      id: 3, 
      name: 'Pizza Margherita', 
      price: 199,
      description: 'Classic Italian delight with 100% real mozzarella cheese, fresh basil, and tangy tomato sauce.',
      image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=600&auto=format&fit=crop'
    },
    { 
      id: 4, 
      name: 'French Fries', 
      price: 79,
      description: 'Golden, perfectly salted crispy fries served hot with peri-peri sprinkle options.',
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop'
    },
  ];

  private orders: Order[] = [];

  // GET MENU
  getMenu(): MenuItem[] {
    return this.menu;
  }

  // PLACE ORDER
  placeOrder(items: MenuItem[], total: number) {
    const order: Order = {
      id: Date.now(),
      items,
      total,
      createdAt: new Date(),
    };

    this.orders.push(order);

    return {
      message: 'Order placed successfully 🚀',
      order,
    };
  }

  // GET ORDERS
  getOrders(): Order[] {
    return this.orders;
  }
}