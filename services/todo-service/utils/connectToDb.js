const { default: mongoose } = require("mongoose");

function connectToDb() {
  const MONGOURI =
    "mongodb+srv://mohamed:ljJd92Dia8Si7RfL@cluster0.heetub1.mongodb.net/";
  mongoose
    .connect(MONGOURI, { dbName: "todo-service" })
    .then(() => console.log("connecte to db"))
    .catch((e) => {
      console.log(e.message);
      process.exit(1);
    });
}

module.exports=connectToDb
