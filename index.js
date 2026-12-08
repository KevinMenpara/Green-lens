const express = require(`express`);
const mongoose = require(`mongoose`);
const bodyParser = require(`body-parser`);
const productRoute = require(`./routes/products`);

const app = express();

const port = process.env.PORT || 5000;

mongoose
  // Set MONGO_URI in the environment (see .env.example). Never commit it.
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => {
    console.log(err);
  });

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use(`/`, productRoute);

app.listen(port, () => {
  console.log(`app is listening to ${port}.....`);
});
