export interface Product {
    id:number;
    name:string;
    price:number;
    image:string;
    categoryId:number;
}

export interface CartItem{
    product:Product;
    quantity:number;
}