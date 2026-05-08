import type {Product} from "../types/product";
import type {Icategoria} from "../types/categoria"

//lista de categorias
export const CATEGORIES:Icategoria[]=[
    {id:1,name:"Pizzas"},
    {id:2,name:"Hamburguesas"},
    {id:3, name:"Bebidas"},
    {id:4, name:"Postres"}
];

//lista de productos:
export const PRODUCTS:Product[]=[
{id:1,name:"Pizza Napolitana",price:1000,image: "/images/pizza.jpg",categoryId:1},
{id:2,name:"Pizza Muzzarella",price:1000,image:"/images/pizza.jpg",categoryId:1},
{id:3,name:"Hamburguesa Classic",price:1500,image:"/images/hamburguesa.jpg",categoryId:2},
{id:4,name:"Hamburguesa Oklahoma",price:1500,image:"/images/hamburguesa.jpg",categoryId:2},
{id:5,name:"Sprite 500ml",price:500,image:"/images/gaseosa.jpg",categoryId:3},
{id:6,name:"Fanta 500ml",price:500,image:"/images/gaseosa.jpg",categoryId:3},
{id:7,name:"Helado Frutilla",price:500,image:"/images/postre.jpg",categoryId:4},
{id:8,name:"Helado Limon",price:500,image:"/images/postre.jpg",categoryId:4},
];

//exporta funcion que devuelve categories
export const getCategories= ():Icategoria[] => {
    return CATEGORIES;
}

// exportar funcion que devuelte products
export const getProducts = (): Product[] => {
  return PRODUCTS;
};

