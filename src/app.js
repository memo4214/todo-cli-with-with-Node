import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { register, login, getCurrentUser } from "./auth.js";

yargs(hideBin(process.argv))
  .command({
    command: "register",
    describe: "Register a new user",
    builder: {
      username: { demandOption: true, type: "string" },
      password: { demandOption: true, type: "string" }
    },
    handler(argv) {
      register(argv.username, argv.password);
    }
  })
  .command({
    command: "login",
    describe: "Login to the system",
    builder: {
      username: { demandOption: true, type: "string" },
      password: { demandOption: true, type: "string" }
    },
    handler(argv) {
      login(argv.username, argv.password);
    }
  })
  .command({
    command: "add",
    describe: "Add a new todo",
    builder: {
      task: { demandOption: true, type: "string" }
    },
    handler(argv) {
      const user = getCurrentUser();
      if (!user) {
        console.log("⚠️ You must login first!");
        return;
      }
      console.log(`📝 Task '${argv.task}' added for ${user}`);
    }
  })
  .parse();