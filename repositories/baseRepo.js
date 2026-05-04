class BaseRepo {
  constructor(model) {
    this.model = model
  }

  findAll() {
    return this.model;
  }

  create(user) {
    this.model.push(user);
    return user;
  }
}

module.exports = BaseRepo;