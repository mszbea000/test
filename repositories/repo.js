const BaseRepo = require("./baseRepo");

class UserRepository extends BaseRepo {
  static dependencies=["usersModel"]
  constructor(usersModel) {
    super(usersModel.model)
    this.usersModel=usersModel.model
  }
}

module.exports = UserRepository;