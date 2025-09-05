require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { createHandler } = require("graphql-http/lib/use/express");
const schema = require("./schema");
const apiRoutes = require("./routes/index");
const resolvers = require("./controllers/graphqlResolvers"); 

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api", apiRoutes); 

app.use("/graphql", createHandler({
    schema,
    rootValue: resolvers,
    graphiql: true
}));


app.listen(PORT, () => {
  console.log(`Serverul rulează pe http://localhost:${PORT}`);
});
