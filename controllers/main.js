class UserController {
  static dependencies = ["userService"];

  constructor(userService) {
    this.userService = userService;
  }

  getUsers(req, res) {
    res.json(this.userService.getUsers());
  }

  createUser(req, res) {
    const user = this.userService.addUser(req.body);
    res.json(user);
  }
}

module.exports = UserController;