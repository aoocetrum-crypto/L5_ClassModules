import { SubTask } from './SubTask.js';

const tasks = [
  new SubTask('Сверстать макет', 3, true, true),
  new SubTask('Написать тесты', 5, false, false),
];

tasks.forEach((task) => task.show());
