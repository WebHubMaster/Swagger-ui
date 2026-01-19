import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import { serve, setup } from 'swagger-ui-express'
import SwaggerConfig from './util/Swagger.Config'
const app = express()
app.listen(process.env.PORT || 8080, ()=>console.log(`Server is running on ${process.env.PORT}`))

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use('/api-docs', serve, setup(SwaggerConfig))