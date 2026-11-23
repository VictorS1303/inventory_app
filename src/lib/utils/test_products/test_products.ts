import type { ProductWithStock } from '@/types/database/products'

export const testProducts: ProductWithStock[] = [
    {
        id: '1',
        product_category_id: '1',
        product_item_image: '/images/john_doe.jpg',
        product_item_name: 'Veal',
        slug: 'veal',
        product_type: 'Meats',
        product_category: 'meats',

        stock: {
            opening_stock: 140,
            current_stock: 100,
            minimum_stock: 20,
            product_purchase_price: 15,
            product_sales_price: 30,
            amount_sold: 8,
            earnings: 120,
        }
    },
    {
        id: '2',
        product_category_id: '1',
        product_item_image: '/images/john_doe.jpg',
        product_item_name: 'Chicken',
        slug: 'chicken',
        product_type: 'Meats',
        product_category: 'meats',

        stock: {
            opening_stock: 60,
            current_stock: 50,
            minimum_stock: 10,
            product_purchase_price: 15,
            product_sales_price: 30,
            amount_sold: 8,
            earnings: 120,
        }
    },
    {
        id: '3',
        product_category_id: '2',
        product_item_image: '/images/john_doe.jpg',
        product_item_name: 'Milk',
        slug: 'milk',
        product_type: 'Dairy',
        product_category: 'dairy',

        stock: {
            opening_stock: 40,
            current_stock: 30,
            minimum_stock: 10,
            product_purchase_price: 15,
            product_sales_price: 25,
            amount_sold: 8,
            earnings: 120,
        }
    },
]