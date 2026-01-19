import { prependListener } from "process"

const ProductApiDoc = {
    '/product':{
        get: {
            summary: "Fetch all product list",
            parameters:[
                {
                    in: "query",
                    name: "page",
                    schema: {
                        default: 1,
                        type: "integer"
                    }
                },
                {
                    in: "query",
                    name: "limit",
                    schema:{
                        default: 10,
                        type: "integer"
                    }
                }
            ],
            responses: {
                200: {
                    description: "Success",
                    content:{
                        "application/json": {
                            schema: {
                                type: 'array',
                                items:{
                                    type: "object",
                                    properties: {
                                        _id: { type: "string" },
                                        title: { type: "string" },
                                        price: { type: "number" },
                                        discount: { type: "number" }
                                    }
                                }
                            }
                        }
                    }
                },
                500: {
                    description: "Error",
                    content:{
                        "application/json":{
                            schema:{
                                type: "object",
                                properties: {
                                    message: { type: "string", example: "Failed to fetch product details" }
                                }
                            }
                        }
                    }
                }
            }
        },
        post: {
            summary: "Add a new product",
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            properties: {
                                title: { type: "string" },
                                price: { type: "number" },
                                discount: { type: "number" }
                            }
                        }
                    }
                }
            },
            responses: {
                200: {
                    description: "Success",
                    content:{
                        "application/json":{
                            schema: {
                                type: "object",
                                properties: {
                                    _id: { type: "string" },
                                    title: { type: "string" },
                                    price: { type: "number" },
                                    discount: { type: "number" }
                                }
                            }
                        }
                    }
                },
                500: {
                    description: "Error",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    message: { type: "string", example: "Failed to add product" }
                                }
                            }
                        }
                    }
                }
            }
        },
    },
    "/product/{id}": {
        put: {
            summary: "Update your product details using id",
            parameters: [
                {
                    in: "path",
                    name: "id",
                    schema: {
                        type: "string",
                    }
                }
            ],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            properties: {
                                title: { type: "string" },
                                price: { type: "number" },
                                discount: { type: "number" }
                            }
                        }
                    }
                }
            },
            responses:{
                200: {
                    description: "Success",
                    content:{
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    _id: { type: "string" },
                                    title: { type: "string" },
                                    price: { type: "number" },
                                    discount: { type: "number" }
                                }
                            }
                        }
                    }
                },
                404: {
                    description: "Not Found",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    message: { type: "string", example: "Product Not Found" }
                                }
                            }
                        }
                    }
                },
                500: {
                    description: "Error",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    message: { type: "string", example: "Failed to update product details" }
                                }
                            }
                        }
                    }
                }
            }
        },
        delete: {
            summary: "Delete Product usign id",
            parameters:[
                {
                    in: "path",
                    name: "id",
                    schema: {
                        type: "string"
                    }
                }
            ],
            responses: {
                200: {
                    description: "Success",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    _id: { type: "string" },
                                    title: { type: "string" },
                                    price: { type: "number" },
                                    discount: { type: "number" }
                                }
                            }
                        }
                    }
                },
                404: {
                    description: "Not Found",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    messgae: { type: "string", example: "Product not found"}
                                }
                            }
                        }
                    }
                },
                500: {
                    description: "Error",
                    content: {
                        "application/json": {
                            schema:{
                                type: "object",
                                properties: {
                                    message: { type: "string", example:"Failed to delete product"} 
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

export default ProductApiDoc