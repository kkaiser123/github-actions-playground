// Starts the Spring Boot backend with the Maven wrapper matching the OS.
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const mvnw = process.platform === 'win32' ? '.\\mvnw.cmd' : './mvnw'

spawn(`${mvnw} -B spring-boot:run`, {
  cwd: fileURLToPath(new URL('../backend', import.meta.url)),
  shell: true,
  stdio: 'inherit',
}).on('exit', (code) => process.exit(code ?? 1))
