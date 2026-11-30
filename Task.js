export class Task {
  #title;
  #priority;
  #isCompleted;

  constructor(title = 'Без названия', priority = 1, isCompleted = false) {
    this.#title = title;
    this.#priority = priority;
    this.#isCompleted = isCompleted;
  }

  get title() {
    return this.#title;
  }

  set title(value) {
    this.#title = String(value);
  }

  get priority() {
    return this.#priority;
  }

  set priority(value) {
    this.#priority = Number(value);
  }

  get isCompleted() {
    return this.#isCompleted;
  }

  set isCompleted(value) {
    this.#isCompleted = Boolean(value);
  }

  #markAsUrgent() {
    this.#priority = 10;
  }

  show() {
    console.log('--- Задача ---');
    console.log(`Название: ${this.#title}`);
    console.log(`Приоритет: ${this.#priority}`);
    console.log(`Выполнена: ${this.#isCompleted}`);
  }

  delete() {
    Object.keys(this).forEach((key) => delete this[key]);
    Object.setPrototypeOf(this, null);
  }

  copy() {
    return this;
  }

  static clone(instance) {
    return new Task(instance.title, instance.priority, instance.isCompleted);
  }
}

