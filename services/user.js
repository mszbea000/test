class UserService {
  static dependencies = ["userRepository"];

  constructor(userRepository) {
    this.userRepo = userRepository;
  }

  getUsers() {
    return this.userRepo.findAll();
  }

  addUser(data) {
    return this.userRepo.create({
      id: Date.now(),
      ...data
    });
  }
}

module.exports = UserService;