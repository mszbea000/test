class Container {
  constructor() {
    this.dependencies = new Map();
    this.singletons = new Map();
  }

  register(name, ClassRef, options = { singleton: true }) {
    this.dependencies.set(name, { ClassRef, options });
  }

  get(name) {
    const dep = this.dependencies.get(name);
    if (!dep) throw new Error(`${name} not found`);
    if (typeof dep === "function" && dep.prototype){
      if (dep.options.singleton) {
        if (!this.singletons.has(name)) {
          const instance = this.resolve(dep.ClassRef);
          this.singletons.set(name, instance);
        }
        return this.singletons.get(name);
      }
    }

    return this.resolve(dep.ClassRef);
  }

  resolve(ClassRef) {
    const deps = ClassRef?.dependencies || [];

    const injections = deps.map(depName => this.get(depName));

    return new ClassRef(...injections);
  }
}

module.exports = Container;