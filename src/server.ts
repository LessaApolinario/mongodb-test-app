import express from "express"
import { env } from "./core/utils/env"
import { loadRoutes } from "./ui/routes"

const app = express()

app.use(express.json())
app.use("/api", loadRoutes())

app.listen(env.PORT, () => {
  console.log(`Server is running on port ${env.PORT}`)
})
