import ProductApiDoc from "../swagger/product.swagger"

const SwaggerConfig = {
    openapi: '3.0.0',
    info:{
        title: "Swagger Offical API",
        description: "All the private and public api list here !",
        version: '1.0.0',
        contact:{
            name:"Kundan Kumar",
            email: "kundankumar27700@gmail.com"
        }
    },
    servers:[
        {url: process.env.SERVER}
    ],
    paths:{
        ...ProductApiDoc
    }
}

export default SwaggerConfig