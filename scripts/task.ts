import { spawn } from 'node:child_process';

interface Task {
  name: string;
  command: string;
  args?: string[];
}

function elapsedTime(startTime: [number, number]): string {
  const precision = 0;
  const elapsed = process.hrtime(startTime)[1] / 1000000;
  const secondCount = process.hrtime(startTime)[0];
  const millisecondCount = elapsed.toFixed(precision);

  if (secondCount > 0) {
    return `${secondCount}s`;
  }

  return `${millisecondCount}ms`;
}

export function exec(task: Task): Promise<number> {
  return new Promise((resolve, reject) => {
    const startTime = process.hrtime();
    const spawnedTask = spawn(task.command, task.args ?? [], { shell: true });

    spawnedTask.stderr.on('data', (data) => {
      console.log(`${data}`);
    });

    spawnedTask.on('error', (error) => {
      console.error(`❌  Command '${task.name}' failed with error: ${error.message}`);
      reject(error);
    });

    spawnedTask.on('exit', (code) => {
      if (code !== 0) {
        console.error(`❌  Command '${task.name}' failed with code: ${code}`);
        reject(new Error(`Exit code: ${code}`));
      } else {
        console.log(`✅  ${task.name} task has finished running in ${elapsedTime(startTime)}.`);
        resolve(code ?? 0);
      }
    });
  });
}

export function newTask(name: string, command: string, args?: string[]): Task {
  return { name, command, args };
}
