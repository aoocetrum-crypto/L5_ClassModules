import { Task } from './Task.js';

export class SubTask extends Task {
  #hasDeadline;

  constructor(title = 'Подзадача', priority = 1, isCompleted = false, hasDeadline = true) {
    super(title, priority, isCompleted);
    this.#hasDeadline = hasDeadline;
  }

  get hasDeadline() {
    return this.#hasDeadline;
  }

  set hasDeadline(value) {
    this.#hasDeadline = Boolean(value);
  }

  show() {
    super.show();
    console.log(`Есть дедлайн: ${this.#hasDeadline}`);
  }

  static clone(instance) {
    return new SubTask(
      instance.title,
      instance.priority,
      instance.isCompleted,
      instance.hasDeadline
    );
  }
}
