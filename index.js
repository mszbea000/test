const express = require("express");
const Container = require("./loader/index");

const UserRepository = require("./repositories/repo");
const UserService = require("./services/user");
const UserController = require("./controllers/main");

const userRoutes = require("./routes/index");

const app = express();
app.use(express.json());

// ساخت container
const container = new Container();

class UsersModel {
  model = null;
  constructor() {
    this.model = [{ id: 1, name: "Ali" }, { id: 2, name: "Reza" }]
  }
}
// register
container.register("usersModel",UsersModel)
container.register("userRepository", UserRepository);
container.register("userService", UserService);
container.register("userController", UserController);

// routes
app.use("/users", userRoutes(container));

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});