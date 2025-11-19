// src/models/booking.ts
export interface Booking {
  _id: string;
  hotelRoom: {
    _id: string;
    name: string;
    price: number;
    slug: {
      current: string;
    };
  };
  totalPrice: number;
  discount: number;
  numberOfDays: number;
  // Add other properties as needed
}